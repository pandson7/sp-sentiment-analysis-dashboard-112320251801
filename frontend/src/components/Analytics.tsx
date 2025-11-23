import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut, Bar } from 'react-chartjs-2';
import { AnalyticsData } from '../App';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

interface AnalyticsProps {
  data: AnalyticsData | null;
  onRefresh: () => Promise<void>;
}

const Analytics: React.FC<AnalyticsProps> = ({ data, onRefresh }) => {
  if (!data || data.totalEntries === 0) {
    return (
      <div className="analytics">
        <div className="analytics-header">
          <h2>Sentiment Analytics</h2>
          <button onClick={onRefresh} className="refresh-button">
            Refresh
          </button>
        </div>
        <div className="empty-state">
          <p>No data available yet. Analyze some feedback to see analytics!</p>
        </div>
      </div>
    );
  }

  const sentimentChartData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        data: [
          data.sentimentDistribution.positive,
          data.sentimentDistribution.negative,
          data.sentimentDistribution.neutral,
        ],
        backgroundColor: ['#4CAF50', '#F44336', '#FF9800'],
        borderWidth: 2,
        borderColor: '#fff',
      },
    ],
  };

  const sentimentBarData = {
    labels: ['Positive', 'Negative', 'Neutral'],
    datasets: [
      {
        label: 'Percentage',
        data: [
          data.sentimentDistribution.positive,
          data.sentimentDistribution.negative,
          data.sentimentDistribution.neutral,
        ],
        backgroundColor: ['#4CAF50', '#F44336', '#FF9800'],
        borderWidth: 1,
        borderColor: ['#388E3C', '#D32F2F', '#F57C00'],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: {
          callback: function(value: any) {
            return value + '%';
          },
        },
      },
    },
  };

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h2>Sentiment Analytics</h2>
        <button onClick={onRefresh} className="refresh-button">
          Refresh
        </button>
      </div>

      <div className="analytics-summary">
        <div className="summary-card">
          <h3>Total Entries</h3>
          <div className="summary-value">{data.totalEntries}</div>
        </div>
        <div className="summary-card">
          <h3>Average Confidence</h3>
          <div className="summary-value">{data.averageConfidence}%</div>
        </div>
        <div className="summary-card">
          <h3>Most Common</h3>
          <div className="summary-value">
            {data.sentimentDistribution.positive >= data.sentimentDistribution.negative && 
             data.sentimentDistribution.positive >= data.sentimentDistribution.neutral ? 'Positive' :
             data.sentimentDistribution.negative >= data.sentimentDistribution.neutral ? 'Negative' : 'Neutral'}
          </div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-section">
          <h3>Sentiment Distribution (Pie Chart)</h3>
          <div className="chart-wrapper">
            <Doughnut data={sentimentChartData} options={chartOptions} />
          </div>
        </div>

        <div className="chart-section">
          <h3>Sentiment Distribution (Bar Chart)</h3>
          <div className="chart-wrapper">
            <Bar data={sentimentBarData} options={barOptions} />
          </div>
        </div>
      </div>

      <div className="detailed-stats">
        <h3>Detailed Statistics</h3>
        <div className="stats-grid">
          <div className="stat-item positive">
            <span className="stat-label">😊 Positive</span>
            <span className="stat-value">{data.sentimentDistribution.positive}%</span>
          </div>
          <div className="stat-item negative">
            <span className="stat-label">😞 Negative</span>
            <span className="stat-value">{data.sentimentDistribution.negative}%</span>
          </div>
          <div className="stat-item neutral">
            <span className="stat-label">😐 Neutral</span>
            <span className="stat-value">{data.sentimentDistribution.neutral}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
