import React from 'react';
import { SentimentAnalysis } from '../App';

interface SentimentResultProps {
  result: SentimentAnalysis;
}

const SentimentResult: React.FC<SentimentResultProps> = ({ result }) => {
  const getSentimentColor = (sentiment: string): string => {
    switch (sentiment) {
      case 'positive': return '#4CAF50';
      case 'negative': return '#F44336';
      case 'neutral': return '#FF9800';
      default: return '#757575';
    }
  };

  const getSentimentIcon = (sentiment: string): string => {
    switch (sentiment) {
      case 'positive': return '😊';
      case 'negative': return '😞';
      case 'neutral': return '😐';
      default: return '❓';
    }
  };

  return (
    <div className="sentiment-result">
      <h3>Analysis Result</h3>
      <div className="result-card">
        <div className="sentiment-display">
          <div 
            className="sentiment-badge"
            style={{ backgroundColor: getSentimentColor(result.sentiment) }}
          >
            <span className="sentiment-icon">{getSentimentIcon(result.sentiment)}</span>
            <span className="sentiment-text">{result.sentiment.toUpperCase()}</span>
          </div>
          <div className="confidence-score">
            <span className="confidence-label">Confidence:</span>
            <span className="confidence-value">{result.confidenceScore}%</span>
          </div>
        </div>
        
        <div className="result-metadata">
          <div className="metadata-item">
            <strong>Analysis ID:</strong> {result.feedbackId}
          </div>
          <div className="metadata-item">
            <strong>Timestamp:</strong> {new Date(result.timestamp).toLocaleString()}
          </div>
        </div>

        <div className="confidence-bar">
          <div className="confidence-bar-label">Confidence Level</div>
          <div className="confidence-bar-container">
            <div 
              className="confidence-bar-fill"
              style={{ 
                width: `${result.confidenceScore}%`,
                backgroundColor: getSentimentColor(result.sentiment)
              }}
            />
          </div>
          <div className="confidence-bar-text">{result.confidenceScore}%</div>
        </div>
      </div>
    </div>
  );
};

export default SentimentResult;
