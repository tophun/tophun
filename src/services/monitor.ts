import { Config, Post } from '../types';
import { SlackNotifier } from './slack';
import { XClient } from './x';
import { ThreadsClient } from './threads';

export class SocialMonitor {
  private slackNotifier: SlackNotifier;
  private xClient?: XClient;
  private threadsClient?: ThreadsClient;
  private config: Config;

  constructor(config: Config) {
    this.config = config;
    this.slackNotifier = new SlackNotifier(config.slackWebhookUrl);

    if (config.xBearerToken && config.xFollowUsers.length > 0) {
      this.xClient = new XClient(config.xBearerToken);
    }

    if (config.threadsAccessToken && config.threadsFollowUsers.length > 0) {
      this.threadsClient = new ThreadsClient(config.threadsAccessToken);
    }
  }

  async checkForNewPosts(): Promise<void> {
    console.log(`\n[${new Date().toLocaleString()}] Checking for new posts...`);

    const allPosts: Post[] = [];

    if (this.xClient && this.config.xFollowUsers.length > 0) {
      console.log(`  Checking X for ${this.config.xFollowUsers.length} users...`);
      try {
        const xPosts = await this.xClient.checkAllFollowedUsers(this.config.xFollowUsers);
        allPosts.push(...xPosts);
        console.log(`  Found ${xPosts.length} new X posts`);
      } catch (error) {
        console.error('  Error checking X:', error);
      }
    }

    if (this.threadsClient && this.config.threadsFollowUsers.length > 0) {
      console.log(`  Checking Threads for ${this.config.threadsFollowUsers.length} users...`);
      try {
        const threadsPosts = await this.threadsClient.checkAllFollowedUsers(
          this.config.threadsFollowUsers
        );
        allPosts.push(...threadsPosts);
        console.log(`  Found ${threadsPosts.length} new Threads posts`);
      } catch (error) {
        console.error('  Error checking Threads:', error);
      }
    }

    if (allPosts.length > 0) {
      console.log(`\n  Sending ${allPosts.length} notifications to Slack...`);
      try {
        await this.slackNotifier.sendBatchNotification(allPosts);
        console.log(`  All notifications sent successfully!`);
      } catch (error) {
        console.error('  Error sending notifications:', error);
      }
    } else {
      console.log('  No new posts found');
    }
  }

  async start(): Promise<void> {
    console.log('🚀 Social Follow Notifier started!');
    console.log(`   Monitoring X users: ${this.config.xFollowUsers.join(', ') || 'none'}`);
    console.log(`   Monitoring Threads users: ${this.config.threadsFollowUsers.join(', ') || 'none'}`);
    console.log(`   Poll interval: ${this.config.pollInterval} minutes\n`);

    await this.checkForNewPosts();
  }
}
