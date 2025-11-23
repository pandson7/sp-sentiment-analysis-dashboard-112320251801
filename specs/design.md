# Technical Design Document

## Architecture Overview

The Sentiment Analysis Dashboard follows a serverless architecture using AWS services. The system consists of a React frontend hosted locally, AWS Lambda functions for backend processing, DynamoDB for data storage, and AWS Bedrock for sentiment analysis using Claude 4 LLM.

## System Architecture

### High-Level Architecture
```
[React Frontend] → [API Gateway] → [Lambda Functions] → [Bedrock Claude 4]
                                                    ↓
                                              [DynamoDB Table]
```

### Component Details

#### Frontend Layer
- **Technology**: React.js application
- **Hosting**: Local development server
- **Responsibilities**:
  - User interface for feedback submission
  - Display sentiment analysis results
  - Show analytics dashboard with charts
  - Handle user interactions and form validation

#### API Layer
- **Service**: Amazon API Gateway (REST API)
- **Endpoints**:
  - `POST /analyze` - Submit feedback for sentiment analysis
  - `GET /history` - Retrieve historical feedback data
  - `GET /analytics` - Get sentiment analytics and statistics
- **Features**:
  - CORS enabled for local frontend
  - Request/response validation
  - Error handling and logging

#### Backend Processing Layer
- **Service**: AWS Lambda Functions
- **Runtime**: Node.js 18.x
- **Functions**:
  1. **AnalyzeSentiment Function**
     - Receives feedback text from API Gateway
     - Calls Bedrock Claude 4 for sentiment analysis
     - Stores results in DynamoDB
     - Returns sentiment classification and confidence score
  
  2. **GetHistory Function**
     - Retrieves historical feedback data from DynamoDB
     - Implements pagination for large datasets
     - Returns formatted response for frontend
  
  3. **GetAnalytics Function**
     - Calculates sentiment distribution statistics
     - Computes average confidence scores
     - Returns aggregated analytics data

#### AI/ML Layer
- **Service**: Amazon Bedrock
- **Model**: Claude 4 (Anthropic)
- **Capabilities**:
  - Natural language sentiment analysis
  - Confidence score generation
  - Support for various text lengths
- **Prompt Engineering**:
  - Structured prompts for consistent sentiment classification
  - JSON response format for easy parsing

#### Data Storage Layer
- **Service**: Amazon DynamoDB
- **Table Structure**:
  ```
  Table: SentimentFeedback
  - feedbackId (String, Primary Key)
  - feedbackText (String)
  - sentiment (String) - positive/negative/neutral
  - confidenceScore (Number)
  - timestamp (String, ISO format)
  - createdAt (Number, Unix timestamp for TTL)
  ```
- **Indexes**:
  - GSI on timestamp for chronological queries
- **Features**:
  - On-demand billing mode
  - Point-in-time recovery enabled

## Security Considerations

### IAM Roles and Policies
- Lambda execution role with minimal permissions:
  - DynamoDB read/write access to SentimentFeedback table
  - Bedrock invoke model permissions for Claude 4
  - CloudWatch logs write permissions

### API Security
- API Gateway with throttling limits
- Input validation and sanitization
- Error message sanitization to prevent information disclosure

## Deployment Architecture

### Infrastructure as Code
- **Tool**: AWS CDK (TypeScript)
- **Stacks**:
  1. **DataStack**: DynamoDB table and indexes
  2. **ComputeStack**: Lambda functions and IAM roles
  3. **ApiStack**: API Gateway and integrations

### Environment Configuration
- Development environment only (no production deployment)
- Environment variables for AWS service configurations
- Local React development server on port 3000

## Performance Considerations

### Scalability
- Lambda functions auto-scale based on demand
- DynamoDB on-demand scaling
- API Gateway handles concurrent requests

### Optimization
- Lambda function warm-up strategies
- DynamoDB query optimization with proper indexing
- Frontend state management for reduced API calls

## Monitoring and Logging

### CloudWatch Integration
- Lambda function logs and metrics
- API Gateway access logs and metrics
- DynamoDB performance metrics

### Error Tracking
- Structured logging in Lambda functions
- Error aggregation and alerting
- Performance monitoring dashboards

## Data Flow Sequence

### Sentiment Analysis Flow
```
1. User submits feedback text via React frontend
2. Frontend sends POST request to API Gateway /analyze endpoint
3. API Gateway triggers AnalyzeSentiment Lambda function
4. Lambda function calls Bedrock Claude 4 with structured prompt
5. Claude 4 returns sentiment analysis results
6. Lambda function stores results in DynamoDB
7. Lambda function returns response to API Gateway
8. API Gateway returns results to frontend
9. Frontend displays sentiment results to user
```

### Analytics Retrieval Flow
```
1. User requests analytics via React frontend
2. Frontend sends GET request to API Gateway /analytics endpoint
3. API Gateway triggers GetAnalytics Lambda function
4. Lambda function queries DynamoDB for aggregated data
5. Lambda function calculates statistics and distributions
6. Lambda function returns analytics data to API Gateway
7. API Gateway returns data to frontend
8. Frontend renders charts and statistics
```

## Technology Stack Summary

- **Frontend**: React.js, Local development server
- **Backend**: AWS Lambda (Node.js 18.x)
- **API**: Amazon API Gateway (REST)
- **AI/ML**: Amazon Bedrock (Claude 4)
- **Database**: Amazon DynamoDB
- **Infrastructure**: AWS CDK (TypeScript)
- **Monitoring**: Amazon CloudWatch
