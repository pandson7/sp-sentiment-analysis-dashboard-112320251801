import React, { useState } from 'react';

interface FeedbackFormProps {
  onSubmit: (feedbackText: string) => Promise<void>;
  loading: boolean;
}

const FeedbackForm: React.FC<FeedbackFormProps> = ({ onSubmit, loading }) => {
  const [feedbackText, setFeedbackText] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!feedbackText.trim()) {
      setValidationError('Feedback text is required');
      return;
    }

    if (feedbackText.trim().length < 10) {
      setValidationError('Feedback text must be at least 10 characters long');
      return;
    }

    await onSubmit(feedbackText.trim());
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setFeedbackText(e.target.value);
    if (validationError) {
      setValidationError(null);
    }
  };

  return (
    <div className="feedback-form">
      <h2>Submit Customer Feedback</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="feedbackText">Customer Feedback:</label>
          <textarea
            id="feedbackText"
            value={feedbackText}
            onChange={handleTextChange}
            placeholder="Enter customer feedback here (minimum 10 characters)..."
            rows={4}
            disabled={loading}
            className={validationError ? 'error' : ''}
          />
          <div className="character-count">
            {feedbackText.length} characters
          </div>
          {validationError && (
            <div className="validation-error">{validationError}</div>
          )}
        </div>
        <button 
          type="submit" 
          disabled={loading || feedbackText.trim().length < 10}
          className="submit-button"
        >
          {loading ? 'Analyzing...' : 'Analyze Sentiment'}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;
