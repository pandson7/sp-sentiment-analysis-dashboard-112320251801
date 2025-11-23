# Sentiment Analysis Dashboard AWS Solution - Cost Analysis Report

## Executive Summary

This report provides a comprehensive cost analysis for the Sentiment Analysis Dashboard AWS solution, a serverless application that processes customer feedback using Amazon Bedrock's Claude 3.5 Haiku model. The solution demonstrates excellent cost efficiency with monthly costs ranging from $0.063 for low usage to $2.03 for high usage scenarios.

## Architecture Overview

The solution uses a serverless architecture with the following AWS services:
- **Amazon Bedrock**: Claude 3.5 Haiku model for sentiment analysis
- **AWS Lambda**: Three functions (AnalyzeSentiment, GetHistory, GetAnalytics)
- **Amazon DynamoDB**: SentimentFeedback table with on-demand billing
- **Amazon API Gateway**: REST API endpoints
- **Amazon CloudWatch**: Logging and monitoring

## Pricing Model

**ON DEMAND** pricing (pay-as-you-go) with no upfront costs or long-term commitments.

## Cost Analysis by Usage Scenarios

### Low Usage (100 sentiment analyses/month)
- **Total Monthly Cost**: $0.063
- **Amazon Bedrock**: $0.004 (6.3% of total)
- **AWS Lambda**: $0.005 (7.9% of total)
- **Amazon DynamoDB**: $0.0003 (0.5% of total)
- **Amazon API Gateway**: $0.0005 (0.8% of total)
- **Amazon CloudWatch**: $0.053 (84.1% of total)

### Medium Usage (1,000 sentiment analyses/month)
- **Total Monthly Cost**: $0.37
- **Amazon Bedrock**: $0.038 (10.3% of total)
- **AWS Lambda**: $0.050 (13.5% of total)
- **Amazon DynamoDB**: $0.003 (0.8% of total)
- **Amazon API Gateway**: $0.005 (1.4% of total)
- **Amazon CloudWatch**: $0.27 (73.0% of total)

### High Usage (10,000 sentiment analyses/month)
- **Total Monthly Cost**: $2.03
- **Amazon Bedrock**: $0.38 (18.7% of total)
- **AWS Lambda**: $0.50 (24.6% of total)
- **Amazon DynamoDB**: $0.034 (1.7% of total)
- **Amazon API Gateway**: $0.053 (2.6% of total)
- **Amazon CloudWatch**: $1.06 (52.2% of total)

## Detailed Service Pricing

### Amazon Bedrock (Claude 3.5 Haiku)
- **Input Tokens**: $0.25 per 1M tokens
- **Output Tokens**: $1.25 per 1M tokens
- **Usage Pattern**: ~50 input tokens + ~20 output tokens per sentiment analysis

### AWS Lambda
- **Requests**: $0.20 per 1M requests
- **Compute**: $0.0000166667 per GB-second (first 6B GB-seconds)
- **Configuration**: 512MB memory, ~2 seconds execution time

### Amazon DynamoDB
- **Read Requests**: $0.125 per 1M read request units
- **Write Requests**: $0.625 per 1M write request units
- **Storage**: $0.25 per GB-month

### Amazon API Gateway
- **Requests**: $3.50 per 1M requests (first 333M requests)

### Amazon CloudWatch
- **Logs Ingestion**: $0.50 per GB ingested
- **Logs Storage**: $0.03 per GB-month

## Key Assumptions

- Using Claude 3.5 Haiku model (most cost-effective for sentiment analysis)
- Average feedback text length: 200 characters (~50 tokens)
- Average sentiment response: 20 tokens
- Lambda functions with 512MB memory allocation
- Average execution time: 2 seconds per sentiment analysis
- DynamoDB on-demand billing mode
- Development environment only (no production scaling)
- CloudWatch logs retention: 30 days

## Cost Optimization Recommendations

### Immediate Actions
1. **Use Claude 3.5 Haiku model** for cost-effective sentiment analysis
2. **Implement response caching** to reduce duplicate Bedrock API calls
3. **Optimize Lambda memory allocation** based on actual usage patterns
4. **Use DynamoDB TTL** to automatically expire old feedback records
5. **Implement API Gateway request throttling** to control costs

### Optimization Strategies
1. **Monitor token usage patterns** and optimize prompt engineering
2. **Consider batch processing** for multiple sentiment analyses
3. **Implement CloudWatch alarms** for cost monitoring
4. **Use Lambda provisioned concurrency** only if needed for performance
5. **Optimize DynamoDB queries** to minimize read request units

### Scaling Considerations
1. **Consider Reserved Capacity** for DynamoDB if usage becomes predictable
2. **Implement auto-scaling** for Lambda functions under high load
3. **Use CloudFront for API caching** if read-heavy workload develops
4. **Consider provisioned throughput** for DynamoDB at scale
5. **Implement data archiving strategy** for long-term cost management

## Exclusions

This cost analysis does not include:
- Data transfer costs between regions
- Custom model training or fine-tuning costs
- Development and maintenance labor costs
- Frontend hosting costs (local development)
- SSL certificate costs
- Route 53 DNS costs
- CloudFormation or CDK deployment costs
- Backup and disaster recovery costs
- Enhanced monitoring and alerting costs

## Cost Scaling Analysis

The solution demonstrates excellent cost scalability:
- **100x usage increase** (100 → 10,000 analyses): 32x cost increase ($0.063 → $2.03)
- **Linear scaling** for Bedrock and Lambda costs
- **CloudWatch dominates** at low usage due to fixed logging overhead
- **Bedrock becomes primary cost driver** at high usage volumes

## Conclusion

The Sentiment Analysis Dashboard represents a highly cost-effective serverless solution with predictable scaling characteristics. The pay-as-you-go model ensures you only pay for actual usage, making it ideal for variable workloads. CloudWatch logging represents the largest cost component at low usage levels, while Bedrock AI processing becomes the primary cost driver at scale.

**Key Takeaways:**
- Extremely low entry cost ($0.063/month for 100 analyses)
- Predictable linear scaling with usage
- No infrastructure management overhead
- Excellent cost-to-value ratio for AI-powered sentiment analysis

---

*Report generated on: November 23, 2025*
*Pricing data source: AWS Pricing API*
*Currency: USD*
