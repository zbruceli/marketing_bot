import 'dotenv/config';
import { loadBrandProfile } from './brand/index.js';
import { createBlueskyClient } from './platforms/bluesky/index.js';

async function main() {
  console.log('Marketing Bot starting...');

  // Load brand profile
  const brand = await loadBrandProfile();
  console.log(`Loaded brand profile for: ${brand.name}`);

  // Initialize Bluesky client
  const bluesky = await createBlueskyClient();
  if (!bluesky) {
    console.error('Failed to initialize Bluesky client. Check your credentials.');
    process.exit(1);
  }
  console.log('Connected to Bluesky');

  // TODO: Start monitoring loop
  console.log('Ready to monitor signals and generate content suggestions.');
}

main().catch(console.error);
