# Acme Analytics API

A lightweight Node.js analytics service for tracking user events.

## Quick Start

```bash
npm install
npm run dev
```

## Features

- Real-time event tracking
- User session management  
- Dashboard API endpoints
- Webhook integrations

## Configuration

Copy the environment template and configure your settings:

```bash
cp config/.env.example .env.local
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/events` | POST | Track an event |
| `/api/sessions` | GET | List active sessions |
| `/api/health` | GET | Health check |

## Development

Run tests:
```bash
npm test
```

## License

MIT
