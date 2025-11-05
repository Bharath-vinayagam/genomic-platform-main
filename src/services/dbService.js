// src/services/dbService.js
// Switch to DynamoDB-backed implementation
export {
  getUserRole,
  setUserRole,
  listUsers,
  saveResult,
  listResultsByUser,
} from './dbService.dynamo';

