import cron from 'node-cron';
import { getConfig } from './config/config';
import { SocialMonitor } from './services/monitor';

async function main() {
  try {
    const config = getConfig();
    const monitor = new SocialMonitor(config);

    await monitor.start();

    const cronExpression = `*/${config.pollInterval} * * * *`;
    console.log(`📅 Scheduled to run every ${config.pollInterval} minutes`);

    cron.schedule(cronExpression, async () => {
      try {
        await monitor.checkForNewPosts();
      } catch (error) {
        console.error('Error during scheduled check:', error);
      }
    });

    console.log('\n✨ Press Ctrl+C to stop\n');
  } catch (error: any) {
    console.error('❌ Error starting application:', error.message);
    process.exit(1);
  }
}

process.on('SIGINT', () => {
  console.log('\n\n👋 Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('\n\n👋 Shutting down gracefully...');
  process.exit(0);
});

main();
