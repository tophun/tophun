import axios from 'axios';
import { Post } from '../types';

export class SlackNotifier {
  constructor(private webhookUrl: string) {}

  async sendNotification(post: Post): Promise<void> {
    const platformEmoji = post.platform === 'x' ? ':x:' : ':thread:';
    const platformName = post.platform === 'x' ? 'X (Twitter)' : 'Threads';

    const message = {
      blocks: [
        {
          type: 'header',
          text: {
            type: 'plain_text',
            text: `${platformEmoji} New post from ${post.authorName}`,
            emoji: true,
          },
        },
        {
          type: 'section',
          text: {
            type: 'mrkdwn',
            text: post.content.substring(0, 500) + (post.content.length > 500 ? '...' : ''),
          },
        },
        {
          type: 'context',
          elements: [
            {
              type: 'mrkdwn',
              text: `*Platform:* ${platformName} | *Author:* @${post.author} | *Time:* ${post.timestamp.toLocaleString()}`,
            },
          ],
        },
        {
          type: 'actions',
          elements: [
            {
              type: 'button',
              text: {
                type: 'plain_text',
                text: 'View Post',
                emoji: true,
              },
              url: post.url,
              style: 'primary',
            },
          ],
        },
      ],
    };

    try {
      await axios.post(this.webhookUrl, message);
      console.log(`✓ Notification sent for post by ${post.authorName} on ${platformName}`);
    } catch (error) {
      console.error('Error sending Slack notification:', error);
      throw error;
    }
  }

  async sendBatchNotification(posts: Post[]): Promise<void> {
    if (posts.length === 0) return;

    for (const post of posts) {
      await this.sendNotification(post);
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }
}
