// src/services/dynamoClient.js
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { fromCognitoIdentityPool } from '@aws-sdk/credential-providers';
import { fetchAuthSession } from 'aws-amplify/auth';
import awsConfig from '../aws-config';

const region = process.env.REACT_APP_AWS_REGION || awsConfig.Auth.Cognito.region;
const identityPoolId = process.env.REACT_APP_IDENTITY_POOL_ID;
const userPoolId = awsConfig.Auth.Cognito.userPoolId;

if (!identityPoolId) {
  console.error('❌ REACT_APP_IDENTITY_POOL_ID is not set in .env file!');
  console.error('Please create a .env file with: REACT_APP_IDENTITY_POOL_ID=ap-south-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx');
  throw new Error('Identity Pool ID is not configured. Please set REACT_APP_IDENTITY_POOL_ID in .env file.');
}

if (!identityPoolId.includes(':')) {
  console.error('❌ Invalid Identity Pool ID format!');
  console.error('Identity Pool ID should be: ap-south-1:xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx');
  console.error('You may have used User Pool ID instead. Get Identity Pool ID from: Cognito → Identity pools');
  throw new Error('Invalid Identity Pool ID. Make sure you are using Identity Pool ID, not User Pool ID.');
}

// Create a function to get credentials with user's login token
const getCredentials = async () => {
  try {
    const session = await fetchAuthSession();
    const token = session.tokens?.idToken?.toString();
    
    if (!token) {
      throw new Error('No authentication token found. Please sign in.');
    }

    // Extract provider name from user pool ID
    const providerName = `cognito-idp.${region}.amazonaws.com/${userPoolId}`;
    
    return fromCognitoIdentityPool({
      clientConfig: { region },
      identityPoolId,
      logins: {
        [providerName]: token,
      },
    })();
  } catch (error) {
    console.error('Error getting credentials:', error);
    throw error;
  }
};

// Create client that refreshes credentials
const lowLevel = new DynamoDBClient({
  region,
  credentials: getCredentials,
});

export const docClient = DynamoDBDocumentClient.from(lowLevel, {
  marshallOptions: { removeUndefinedValues: true },
});


