# SP Sentiment Analysis Dashboard

A comprehensive sentiment analysis dashboard built with AWS CDK and React, providing real-time sentiment analysis capabilities for text data.

## Project Overview

This project implements a full-stack sentiment analysis solution with:
- **Backend**: AWS CDK infrastructure with Lambda functions, API Gateway, and DynamoDB
- **Frontend**: React TypeScript application with Chart.js visualizations
- **Architecture**: Serverless, scalable, and cost-effective design

## Features

- Real-time sentiment analysis using AWS Comprehend
- Interactive dashboard with sentiment visualizations
- RESTful API for sentiment analysis operations
- Secure authentication and authorization
- Responsive web interface
- Cost-optimized AWS infrastructure

## Architecture

The solution follows a serverless architecture pattern:
- **API Gateway**: RESTful API endpoints
- **Lambda Functions**: Sentiment analysis processing
- **DynamoDB**: Data storage and retrieval
- **AWS Comprehend**: Natural language processing
- **CloudFront**: Content delivery network
- **S3**: Static website hosting

## Project Structure

```
├── cdk-app/                 # AWS CDK infrastructure code
│   ├── lib/                 # CDK stack definitions
│   ├── bin/                 # CDK app entry point
│   └── test/                # Infrastructure tests
├── frontend/                # React TypeScript application
│   ├── src/                 # Source code
│   ├── public/              # Static assets
│   └── package.json         # Dependencies
├── specs/                   # Project specifications
├── generated-diagrams/      # Architecture diagrams
├── pricing/                 # Cost analysis
└── qr-code/                # Project QR code
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- AWS CLI configured
- AWS CDK CLI installed
- TypeScript

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sp-sentiment-analysis-dashboard-112320251801
   ```

2. **Install CDK dependencies**
   ```bash
   cd cdk-app
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Deployment

1. **Deploy AWS infrastructure**
   ```bash
   cd cdk-app
   npm run build
   cdk deploy
   ```

2. **Build and deploy frontend**
   ```bash
   cd ../frontend
   npm run build
   # Deploy to S3 bucket created by CDK
   ```

## API Endpoints

- `POST /analyze` - Analyze text sentiment
- `GET /history` - Retrieve analysis history
- `GET /stats` - Get sentiment statistics

## Technology Stack

### Backend
- **AWS CDK** - Infrastructure as Code
- **AWS Lambda** - Serverless compute
- **AWS API Gateway** - API management
- **AWS DynamoDB** - NoSQL database
- **AWS Comprehend** - Sentiment analysis
- **TypeScript** - Type-safe development

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Chart.js** - Data visualization
- **Tailwind CSS** - Styling
- **React Testing Library** - Testing

## Cost Estimation

Estimated monthly costs for moderate usage:
- Lambda: $5-15
- API Gateway: $3-10
- DynamoDB: $2-8
- Comprehend: $10-30
- S3/CloudFront: $1-5

**Total: ~$21-68/month**

See `pricing/` directory for detailed cost analysis.

## Testing

```bash
# Run CDK tests
cd cdk-app
npm test

# Run frontend tests
cd frontend
npm test
```

## Documentation

- [Architecture Diagrams](generated-diagrams/)
- [Technical Specifications](specs/)
- [Cost Analysis](pricing/)
- [Jira Stories](jira-stories-summary.md)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For questions or issues, please create an issue in the GitHub repository.
