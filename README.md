# Marketing Bot

AI-powered content suggestions for your personal brand on Bluesky.

## What it does

- Monitors trending topics based on your interests
- Generates draft posts and replies tailored to your brand voice
- **Never posts automatically** - you always review and post manually

## Quick Start

```bash
# Clone and install
npm install

# Configure credentials
cp .env.example .env.local
# Edit .env.local with your Bluesky handle and app password
# Get an app password at: https://bsky.app/settings/app-passwords

# Configure your brand
cp config/brand.yaml.example config/brand.yaml
# Edit config/brand.yaml with your topics and tone

# Run the web UI
cd web && npm install && npm run dev
# Open http://localhost:3000
```

## CLI Tools

```bash
# Test your Bluesky connection
npx tsx src/test-connection.ts

# Search trending topics
npx tsx src/trending.ts

# Generate post drafts
npx tsx src/generate-post.ts
```

## Brand Configuration

Edit `config/brand.yaml`:

```yaml
name: "Your Name"
topics:
  - technology
  - AI
  - startups
tone: professional yet approachable
avoid:
  - politics
engagement_style: thoughtful, adds value
keywords:
  - machine learning
  - startup funding
```

## Security

- Credentials stored in `.env.local` (never committed)
- Drafts stored locally in `drafts/` (gitignored)
- No automatic posting - human approval required

## License

MIT
