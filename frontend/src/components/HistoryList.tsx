import React from 'react';
import { HistoryItem } from '../App';

interface HistoryListProps {
  history: HistoryItem[];
  onRefresh: () => Promise<void>;
}

const HistoryList: React.FC<HistoryListProps> = ({ history, onRefresh }) => {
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

  const truncateText = (text: string, maxLength: number = 100): string => {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="history-list">
      <div className="history-header">
        <h2>Feedback History</h2>
        <button onClick={onRefresh} className="refresh-button">
          Refresh
        </button>
      </div>

      {history.length === 0 ? (
        <div className="empty-state">
          <p>No feedback analyzed yet. Submit your first feedback to see it here!</p>
        </div>
      ) : (
        <div className="history-items">
          {history.map((item) => (
            <div key={item.feedbackId} className="history-item">
              <div className="history-item-header">
                <div 
                  className="sentiment-badge small"
                  style={{ backgroundColor: getSentimentColor(item.sentiment) }}
                >
                  <span className="sentiment-icon">{getSentimentIcon(item.sentiment)}</span>
                  <span className="sentiment-text">{item.sentiment}</span>
                </div>
                <div className="confidence-score small">
                  {item.confidenceScore}%
                </div>
                <div className="timestamp">
                  {new Date(item.timestamp).toLocaleDateString()} {new Date(item.timestamp).toLocaleTimeString()}
                </div>
              </div>
              
              <div className="feedback-text">
                <strong>Feedback:</strong> {truncateText(item.feedbackText)}
              </div>
              
              <div className="item-id">
                ID: {item.feedbackId}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryList;
