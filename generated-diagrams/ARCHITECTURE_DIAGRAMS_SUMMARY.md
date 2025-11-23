# AWS Architecture Diagrams - Sentiment Analysis Dashboard

## Project Overview
Generated AWS architecture diagrams for the Sentiment Analysis Dashboard project based on the technical design specifications in `design.md`.

## Generated Diagrams

### 1. Main Architecture Diagram
**File:** `sentiment_analysis_architecture.png`
**Description:** High-level AWS architecture showing the complete serverless system
**Components:**
- React.js Frontend (User Interface)
- Amazon API Gateway (REST API endpoints)
- AWS Lambda Functions (AnalyzeSentiment, GetHistory, GetAnalytics)
- Amazon Bedrock with Claude 4 (AI/ML sentiment analysis)
- Amazon DynamoDB (Data storage)
- Amazon CloudWatch (Monitoring and logging)

### 2. Data Flow Diagram
**File:** `sentiment_analysis_dataflow.png`
**Description:** Detailed data flow showing the complete sentiment analysis process
**Key Flows:**
- User feedback submission through React app
- API Gateway routing to appropriate Lambda functions
- Bedrock Claude 4 integration for sentiment analysis
- DynamoDB storage with GSI for analytics queries
- CloudWatch logging for all components

### 3. CDK Deployment Architecture
**File:** `cdk_deployment_architecture.png`
**Description:** Infrastructure as Code deployment structure using AWS CDK
**CDK Stacks:**
- **DataStack:** DynamoDB table and GSI indexes
- **ComputeStack:** Lambda functions and IAM roles
- **ApiStack:** API Gateway with CORS configuration
**Environment:** Development setup with local React app

### 4. Security & IAM Architecture
**File:** `security_iam_architecture.png`
**Description:** Security model and IAM permissions structure
**Security Features:**
- API Gateway throttling and CORS policies
- Input validation and sanitization
- Lambda execution roles with minimal permissions
- Encrypted data storage and secure API communications

## Technical Architecture Summary

### Serverless Architecture Pattern
The system follows AWS serverless best practices:
- **Frontend:** React.js (local development)
- **API Layer:** Amazon API Gateway with REST endpoints
- **Compute:** AWS Lambda functions (Node.js 18.x runtime)
- **AI/ML:** Amazon Bedrock (Claude 4 model)
- **Storage:** Amazon DynamoDB with on-demand scaling
- **Monitoring:** Amazon CloudWatch for logs and metrics

### Key Design Decisions
1. **Serverless-First:** All compute resources auto-scale based on demand
2. **Microservices:** Separate Lambda functions for different operations
3. **NoSQL Storage:** DynamoDB for flexible schema and high performance
4. **AI Integration:** Bedrock Claude 4 for advanced sentiment analysis
5. **Infrastructure as Code:** AWS CDK for reproducible deployments

### Security Considerations
- Minimal IAM permissions following least privilege principle
- API Gateway throttling to prevent abuse
- Input validation and error message sanitization
- Encrypted data at rest and in transit

## File Locations
All diagrams are stored in:
```
~/echo-architect-artifacts/sp-sentiment-analysis-dashboard-112320251801/generated-diagrams/generated-diagrams/
```

## Diagram Files
1. `sentiment_analysis_architecture.png` - Main architecture overview
2. `sentiment_analysis_dataflow.png` - Detailed data flow process
3. `cdk_deployment_architecture.png` - CDK deployment structure
4. `security_iam_architecture.png` - Security and IAM model

Generated on: Sunday, November 23, 2025 at 18:05 EST
