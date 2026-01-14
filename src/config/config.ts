import dotenv from 'dotenv';
import { Config } from '../types';

dotenv.config();

export function getConfig(): Config {
  const slackWebhookUrl = process.env.SLACK_WEBHOOK_URL;

  if (!slackWebhookUrl) {
    throw new Error('SLACK_WEBHOOK_URL is required in .env file');
  }

  const xFollowUsers = process.env.X_FOLLOW_USERS
    ? process.env.X_FOLLOW_USERS.split(',').map(u => u.trim()).filter(Boolean)
    : [];

  const threadsFollowUsers = process.env.THREADS_FOLLOW_USERS
    ? process.env.THREADS_FOLLOW_USERS.split(',').map(u => u.trim()).filter(Boolean)
    : [];

  if (xFollowUsers.length === 0 && threadsFollowUsers.length === 0) {
    throw new Error('At least one of X_FOLLOW_USERS or THREADS_FOLLOW_USERS must be configured');
  }

  return {
    slackWebhookUrl,
    xApiKey: process.env.X_API_KEY,
    xApiSecret: process.env.X_API_SECRET,
    xAccessToken: process.env.X_ACCESS_TOKEN,
    xAccessTokenSecret: process.env.X_ACCESS_TOKEN_SECRET,
    xBearerToken: process.env.X_BEARER_TOKEN,
    threadsAccessToken: process.env.THREADS_ACCESS_TOKEN,
    threadsUserId: process.env.THREADS_USER_ID,
    pollInterval: parseInt(process.env.POLL_INTERVAL || '5', 10),
    xFollowUsers,
    threadsFollowUsers,
  };
}
