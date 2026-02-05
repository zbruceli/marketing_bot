# Marketing Bot

A personal content creation assistant that monitors social network signals and suggests content opportunities based on your brand and interests.

## Project Overview

Marketing Bot helps content creators stay relevant by:
- Monitoring trending topics and upcoming events on social networks
- Analyzing signals against your personal brand and interests
- Suggesting draft content (posts, media, replies, reposts)
- **Never posting automatically** - all actions require manual approval

## Core Principles

- **Human-in-the-loop**: The bot only suggests drafts. Users must review and manually post all content.
- **Brand alignment**: All suggestions should align with the user's defined personal brand and interests.
- **Privacy-first**: API keys and credentials are never logged or exposed.

## Features

### 1. Signal Monitoring
- Track trending hashtags and topics
- Monitor specific accounts or keywords
- Detect upcoming events relevant to user interests
- Identify viral content early

### 2. Content Suggestion Types
- **New posts**: Original content ideas with draft text
- **Media content**: Meme images, short video concepts
- **Replies**: Suggested responses to relevant conversations
- **Reposts/Quotes**: Content worth amplifying with suggested commentary

### 3. Personal Brand Profile
- Define core topics and interests
- Set tone and voice guidelines
- Specify topics to avoid
- Configure engagement preferences

### 4. Web UI
- Dashboard showing trending topics
- One-click draft generation for posts and replies
- Copy-to-clipboard for easy posting
- Real-time refresh of trending content

## Supported Platforms

### Bluesky (Primary)
- API: AT Protocol
- Authentication: App password (stored securely in environment variables)
- Endpoints: Feed, notifications, search, post creation drafts

## Project Structure

```
marketing_bot/
├── src/                      # CLI tools and core logic
│   ├── index.ts              # Main entry point
│   ├── platforms/bluesky/    # Bluesky AT Protocol client
│   ├── monitors/             # Signal monitoring services
│   ├── analyzers/            # Trend and relevance analysis
│   ├── generators/           # Content draft generators
│   ├── brand/                # Personal brand profile management
│   ├── storage/              # Draft storage and history
│   ├── test-connection.ts    # Test Bluesky connection
│   ├── trending.ts           # Search trending topics
│   └── generate-post.ts      # Generate post drafts
├── web/                      # Next.js web UI
│   ├── app/                  # App router pages and API routes
│   ├── components/           # React components
│   └── lib/                  # Shared utilities
├── config/                   # Configuration files
│   └── brand.yaml            # Personal brand profile
├── tests/                    # Test suites
└── drafts/                   # Generated draft content (gitignored)
```

## Quick Start

### CLI Usage
```bash
# Install dependencies
npm install

# Set up credentials
cp .env.example .env.local
# Edit .env.local with your Bluesky handle and app password

# Test connection
npx tsx src/test-connection.ts

# Search trending topics
npx tsx src/trending.ts

# Generate post drafts
npx tsx src/generate-post.ts
```

### Web UI
```bash
cd web
npm install
cp ../.env.local .env.local
npm run dev
# Open http://localhost:3000
```

## Configuration

### Environment Variables
```
BLUESKY_HANDLE=your.handle.bsky.social
BLUESKY_APP_PASSWORD=xxxx-xxxx-xxxx-xxxx
```

### Brand Profile (config/brand.yaml)
```yaml
name: "Your Name"
topics:
  - technology
  - startups
  - AI
tone: professional yet approachable
avoid:
  - politics
  - controversial topics
engagement_style: thoughtful, adds value
keywords:
  - artificial intelligence
  - machine learning
```

## Security Requirements

1. **No automatic posting**: All content must be manually approved and posted by the user
2. **Credential safety**: API keys stored in environment variables only, never in code
3. **Draft isolation**: Generated drafts stored locally, not synced to cloud
4. **Rate limiting**: Respect platform API limits to avoid account flags

## Development Guidelines

- Use TypeScript for type safety
- Keep drafts under 300 characters for Bluesky
- Follow functional programming patterns where practical
- Write tests for all analyzers and generators
- Keep platform clients modular for future platform additions

## Future Enhancements
- AI-powered draft generation using LLMs
- Scheduled content suggestions
- Analytics and engagement tracking
- Additional platforms: Twitter/X, LinkedIn, Mastodon, Threads
