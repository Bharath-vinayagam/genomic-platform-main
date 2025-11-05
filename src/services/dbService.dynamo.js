// src/services/dbService.dynamo.js
import { GetCommand, PutCommand, UpdateCommand, QueryCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { docClient } from './dynamoClient';

const USERS = process.env.REACT_APP_USERS_TABLE || 'users';
const RESULTS = process.env.REACT_APP_RESULTS_TABLE || 'results';

export async function getUserRole(email) {
  try {
    const res = await docClient.send(new GetCommand({ TableName: USERS, Key: { email } }));
    if (res.Item && res.Item.role) return res.Item.role;
    // Create default user record if missing
    try {
      await docClient.send(new PutCommand({
        TableName: USERS,
        Item: { email, role: 'user', createdAt: Date.now() },
        ConditionExpression: 'attribute_not_exists(email)'
      }));
    } catch (_) {
      // ignore conditional failure if another client created it
    }
    return 'user';
  } catch (err) {
    console.error('Dynamo getUserRole error', err);
    return 'user';
  }
}

export async function setUserRole(email, role) {
  await docClient.send(new UpdateCommand({
    TableName: USERS,
    Key: { email },
    UpdateExpression: 'SET #r = :role',
    ExpressionAttributeNames: { '#r': 'role' },
    ExpressionAttributeValues: { ':role': role },
  }));
}

export async function listUsers() {
  const res = await docClient.send(new ScanCommand({ TableName: USERS }));
  return res.Items || [];
}

export async function saveResult(user, { fileName, summary, detailedMatches, sequence }) {
  const createdAt = Date.now();
  await docClient.send(new PutCommand({
    TableName: RESULTS,
    Item: { user, createdAt, fileName, summary, detailedMatches, sequence },
  }));
  return { user, createdAt };
}

export async function listResultsByUser(user) {
  const res = await docClient.send(new QueryCommand({
    TableName: RESULTS,
    KeyConditionExpression: '#u = :u',
    ExpressionAttributeNames: { '#u': 'user' },
    ExpressionAttributeValues: { ':u': user },
    ScanIndexForward: false,
  }));
  return res.Items || [];
}


