import * as cdk from 'aws-cdk-lib';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

export class SentimentAnalysisStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // DynamoDB Table
    const feedbackTable = new dynamodb.Table(this, 'SentimentFeedback112320251801', {
      tableName: 'SentimentFeedback112320251801',
      partitionKey: { name: 'feedbackId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PROVISIONED,
      readCapacity: 5,
      writeCapacity: 5,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    feedbackTable.addGlobalSecondaryIndex({
      indexName: 'TimestampIndex',
      partitionKey: { name: 'timestamp', type: dynamodb.AttributeType.STRING },
      readCapacity: 5,
      writeCapacity: 5,
    });

    // IAM Role for Lambda
    const lambdaRole = new iam.Role(this, 'LambdaExecutionRole112320251801', {
      assumedBy: new iam.ServicePrincipal('lambda.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('service-role/AWSLambdaBasicExecutionRole'),
      ],
      inlinePolicies: {
        DynamoDBAccess: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: ['dynamodb:PutItem', 'dynamodb:GetItem', 'dynamodb:Query', 'dynamodb:Scan'],
              resources: [feedbackTable.tableArn, `${feedbackTable.tableArn}/index/*`],
            }),
          ],
        }),
        BedrockAccess: new iam.PolicyDocument({
          statements: [
            new iam.PolicyStatement({
              effect: iam.Effect.ALLOW,
              actions: ['bedrock:InvokeModel'],
              resources: [
                'arn:aws:bedrock:*::foundation-model/anthropic.claude-3-haiku-20240307-v1:0'
              ],
            }),
          ],
        }),
      },
    });

    // Lambda Functions
    const analyzeSentimentFunction = new lambda.Function(this, 'AnalyzeSentiment112320251801', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      role: lambdaRole,
      code: lambda.Code.fromInline(`
const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const { BedrockRuntimeClient, InvokeModelCommand } = require('@aws-sdk/client-bedrock-runtime');
const { randomUUID } = require('crypto');

const dynamodb = new DynamoDBClient({});
const bedrock = new BedrockRuntimeClient({});

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const { feedbackText } = JSON.parse(event.body);
    
    if (!feedbackText || feedbackText.length < 10) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: 'Feedback text must be at least 10 characters long' })
      };
    }

    const prompt = \`Analyze the sentiment of this customer feedback and respond with only a JSON object in this exact format:
{
  "sentiment": "positive" | "negative" | "neutral",
  "confidenceScore": number between 0 and 100
}

Customer feedback: "\${feedbackText}"\`;

    const bedrockParams = {
      modelId: 'anthropic.claude-3-haiku-20240307-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 200,
        messages: [{ role: 'user', content: prompt }]
      })
    };

    const bedrockResponse = await bedrock.send(new InvokeModelCommand(bedrockParams));
    const responseBody = JSON.parse(new TextDecoder().decode(bedrockResponse.body));
    const analysisResult = JSON.parse(responseBody.content[0].text);

    const feedbackId = randomUUID();
    const timestamp = new Date().toISOString();

    await dynamodb.send(new PutItemCommand({
      TableName: 'SentimentFeedback112320251801',
      Item: {
        feedbackId: { S: feedbackId },
        feedbackText: { S: feedbackText },
        sentiment: { S: analysisResult.sentiment },
        confidenceScore: { N: analysisResult.confidenceScore.toString() },
        timestamp: { S: timestamp }
      }
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        feedbackId,
        sentiment: analysisResult.sentiment,
        confidenceScore: analysisResult.confidenceScore,
        timestamp
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Analysis service temporarily unavailable - please try again' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: feedbackTable.tableName,
      },
      timeout: cdk.Duration.seconds(30),
    });

    const getHistoryFunction = new lambda.Function(this, 'GetHistory112320251801', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      role: lambdaRole,
      code: lambda.Code.fromInline(`
const { DynamoDBClient, ScanCommand } = require('@aws-sdk/client-dynamodb');

const dynamodb = new DynamoDBClient({});

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const result = await dynamodb.send(new ScanCommand({
      TableName: 'SentimentFeedback112320251801',
      Limit: 50
    }));

    const items = result.Items.map(item => ({
      feedbackId: item.feedbackId.S,
      feedbackText: item.feedbackText.S,
      sentiment: item.sentiment.S,
      confidenceScore: parseFloat(item.confidenceScore.N),
      timestamp: item.timestamp.S
    })).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ items })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Unable to retrieve history' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: feedbackTable.tableName,
      },
    });

    const getAnalyticsFunction = new lambda.Function(this, 'GetAnalytics112320251801', {
      runtime: lambda.Runtime.NODEJS_22_X,
      handler: 'index.handler',
      role: lambdaRole,
      code: lambda.Code.fromInline(`
const { DynamoDBClient, ScanCommand } = require('@aws-sdk/client-dynamodb');

const dynamodb = new DynamoDBClient({});

exports.handler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  try {
    const result = await dynamodb.send(new ScanCommand({
      TableName: 'SentimentFeedback112320251801'
    }));

    if (!result.Items || result.Items.length === 0) {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          totalEntries: 0,
          sentimentDistribution: { positive: 0, negative: 0, neutral: 0 },
          averageConfidence: 0
        })
      };
    }

    const items = result.Items.map(item => ({
      sentiment: item.sentiment.S,
      confidenceScore: parseFloat(item.confidenceScore.N)
    }));

    const totalEntries = items.length;
    const sentimentCounts = { positive: 0, negative: 0, neutral: 0 };
    let totalConfidence = 0;

    items.forEach(item => {
      sentimentCounts[item.sentiment]++;
      totalConfidence += item.confidenceScore;
    });

    const sentimentDistribution = {
      positive: Math.round((sentimentCounts.positive / totalEntries) * 100),
      negative: Math.round((sentimentCounts.negative / totalEntries) * 100),
      neutral: Math.round((sentimentCounts.neutral / totalEntries) * 100)
    };

    const averageConfidence = Math.round(totalConfidence / totalEntries);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        totalEntries,
        sentimentDistribution,
        averageConfidence
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Unable to retrieve analytics' })
    };
  }
};
      `),
      environment: {
        TABLE_NAME: feedbackTable.tableName,
      },
    });

    // API Gateway
    const api = new apigateway.RestApi(this, 'SentimentAnalysisApi112320251801', {
      restApiName: 'SentimentAnalysisApi112320251801',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
        allowHeaders: ['Content-Type', 'Authorization'],
      },
    });

    const analyzeIntegration = new apigateway.LambdaIntegration(analyzeSentimentFunction);
    const historyIntegration = new apigateway.LambdaIntegration(getHistoryFunction);
    const analyticsIntegration = new apigateway.LambdaIntegration(getAnalyticsFunction);

    api.root.addResource('analyze').addMethod('POST', analyzeIntegration);
    api.root.addResource('history').addMethod('GET', historyIntegration);
    api.root.addResource('analytics').addMethod('GET', analyticsIntegration);

    // Output API Gateway URL
    new cdk.CfnOutput(this, 'ApiGatewayUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });
  }
}
