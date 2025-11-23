import React, { useState, useEffect } from 'react';
import './App.css';
import FeedbackForm from './components/FeedbackForm';
import SentimentResult from './components/SentimentResult';
import HistoryList from './components/HistoryList';
import Analytics from './components/Analytics';

const API_BASE_URL = 'https://8wwvhd7wl5.execute-api.us-east-1.amazonaws.com/prod';

export interface SentimentAnalysis {
  feedbackId: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  confidenceScore: number;
  timestamp: string;
  feedbackText?: string;
}

export interface HistoryItem extends SentimentAnalysis {
  feedbackText: string;
}

export interface AnalyticsData {
  totalEntries: number;
  sentimentDistribution: {
    positive: number;
    negative: number;
    neutral: number;
  };
  averageConfidence: number;
}

function App() {
  const [currentResult, setCurrentResult] = useState<SentimentAnalysis | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [activeTab, setActiveTab] = useState<'analyze' | 'history' | 'analytics'>('analyze');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyzeSentiment = async (feedbackText: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ feedbackText }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Analysis service temporarily unavailable - please try again');
      }

      const result = await response.json();
      setCurrentResult(result);
      
      // Refresh history and analytics after successful analysis
      await Promise.all([fetchHistory(), fetchAnalytics()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection error - please check your internet connection');
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async (): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/history`);
      if (response.ok) {
        const data = await response.json();
        setHistory(data.items || []);
      }
    } catch (err) {
      console.error('Failed to fetch history:', err);
    }
  };

  const fetchAnalytics = async (): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics`);
      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchAnalytics();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Sentiment Analysis Dashboard</h1>
        <p>Analyze customer feedback sentiment using AWS Bedrock Claude 4</p>
      </header>

      <nav className="tab-navigation">
        <button 
          className={activeTab === 'analyze' ? 'active' : ''}
          onClick={() => setActiveTab('analyze')}
        >
          Analyze Feedback
        </button>
        <button 
          className={activeTab === 'history' ? 'active' : ''}
          onClick={() => setActiveTab('history')}
        >
          History ({history.length})
        </button>
        <button 
          className={activeTab === 'analytics' ? 'active' : ''}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
      </nav>

      <main className="main-content">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        )}

        {activeTab === 'analyze' && (
          <div className="analyze-section">
            <FeedbackForm onSubmit={analyzeSentiment} loading={loading} />
            {currentResult && <SentimentResult result={currentResult} />}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="history-section">
            <HistoryList history={history} onRefresh={fetchHistory} />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="analytics-section">
            <Analytics data={analytics} onRefresh={fetchAnalytics} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
