import axios from 'axios';
import { Post } from '../types';
import { getLastChecked, updateLastChecked } from '../utils/storage';

export class ThreadsClient {
  private accessToken: string;

  constructor(accessToken: string) {
    this.accessToken = accessToken;
  }

  async fetchUserThreads(userId: string): Promise<Post[]> {
    try {
      const lastChecked = getLastChecked('threads', userId);

      const params: any = {
        fields: 'id,text,timestamp,permalink,username',
        access_token: this.accessToken,
        limit: 10,
      };

      if (lastChecked) {
        params.since = lastChecked;
      }

      const response = await axios.get(
        `https://graph.threads.net/v1.0/${userId}/threads`,
        { params }
      );

      const threads = response.data.data || [];
      const posts: Post[] = [];

      for (const thread of threads) {
        const timestamp = new Date(thread.timestamp);

        if (!lastChecked || timestamp > new Date(lastChecked)) {
          posts.push({
            id: thread.id,
            author: thread.username || userId,
            authorName: thread.username || userId,
            content: thread.text || '',
            url: thread.permalink || `https://threads.net/@${thread.username}`,
            timestamp,
            platform: 'threads',
          });
        }
      }

      if (posts.length > 0) {
        const latestTimestamp = posts[0].timestamp.toISOString();
        updateLastChecked('threads', userId, latestTimestamp);
      }

      return posts;
    } catch (error: any) {
      if (error.response?.status === 429) {
        console.error(`Rate limit exceeded for Threads user: ${userId}`);
      } else {
        console.error(`Error fetching Threads for ${userId}:`, error.message);
      }
      return [];
    }
  }

  async checkAllFollowedUsers(userIds: string[]): Promise<Post[]> {
    const allPosts: Post[] = [];

    for (const userId of userIds) {
      const posts = await this.fetchUserThreads(userId);
      allPosts.push(...posts);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    return allPosts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }
}
