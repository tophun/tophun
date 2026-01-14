import axios from 'axios';
import { Post } from '../types';
import { getLastChecked, updateLastChecked } from '../utils/storage';

export class XClient {
  private bearerToken: string;

  constructor(bearerToken: string) {
    this.bearerToken = bearerToken;
  }

  async fetchUserTimeline(username: string): Promise<Post[]> {
    try {
      const userResponse = await axios.get(
        `https://api.twitter.com/2/users/by/username/${username}`,
        {
          headers: {
            Authorization: `Bearer ${this.bearerToken}`,
          },
        }
      );

      const userId = userResponse.data.data.id;
      const lastChecked = getLastChecked('x', username);

      const params: any = {
        'tweet.fields': 'created_at,author_id',
        'max_results': 10,
        'exclude': 'retweets,replies',
      };

      if (lastChecked) {
        params.start_time = lastChecked;
      }

      const tweetsResponse = await axios.get(
        `https://api.twitter.com/2/users/${userId}/tweets`,
        {
          headers: {
            Authorization: `Bearer ${this.bearerToken}`,
          },
          params,
        }
      );

      const tweets = tweetsResponse.data.data || [];
      const posts: Post[] = [];

      for (const tweet of tweets) {
        const timestamp = new Date(tweet.created_at);

        if (!lastChecked || timestamp > new Date(lastChecked)) {
          posts.push({
            id: tweet.id,
            author: username,
            authorName: username,
            content: tweet.text,
            url: `https://twitter.com/${username}/status/${tweet.id}`,
            timestamp,
            platform: 'x',
          });
        }
      }

      if (posts.length > 0) {
        const latestTimestamp = posts[0].timestamp.toISOString();
        updateLastChecked('x', username, latestTimestamp);
      }

      return posts;
    } catch (error: any) {
      if (error.response?.status === 429) {
        console.error(`Rate limit exceeded for X user: ${username}`);
      } else {
        console.error(`Error fetching X timeline for ${username}:`, error.message);
      }
      return [];
    }
  }

  async checkAllFollowedUsers(usernames: string[]): Promise<Post[]> {
    const allPosts: Post[] = [];

    for (const username of usernames) {
      const posts = await this.fetchUserTimeline(username);
      allPosts.push(...posts);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    return allPosts.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  }
}
