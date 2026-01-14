export interface Post {
  id: string;
  author: string;
  authorName: string;
  content: string;
  url: string;
  timestamp: Date;
  platform: 'x' | 'threads';
}

export interface Config {
  slackWebhookUrl: string;
  xApiKey?: string;
  xApiSecret?: string;
  xAccessToken?: string;
  xAccessTokenSecret?: string;
  xBearerToken?: string;
  threadsAccessToken?: string;
  threadsUserId?: string;
  pollInterval: number;
  xFollowUsers: string[];
  threadsFollowUsers: string[];
}

export interface LastChecked {
  x: { [username: string]: string };
  threads: { [userId: string]: string };
}
