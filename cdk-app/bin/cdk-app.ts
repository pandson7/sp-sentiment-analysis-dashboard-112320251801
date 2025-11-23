#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { SentimentAnalysisStack } from '../lib/cdk-app-stack';

const app = new cdk.App();
new SentimentAnalysisStack(app, 'SentimentAnalysisStack112320251801', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION 
  },
});
