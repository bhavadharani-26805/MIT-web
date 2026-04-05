# Environment Variables Configuration

This project uses environment variables to configure the API connection. Follow these steps to set up your environment:

## Setup

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update the values in `.env` according to your environment:

### Development
```env
VITE_API_URL=http://localhost:1337
```

### Production
For production, use your actual API URL. Examples:

**Using IP address:**
```env
VITE_API_URL=http://192.168.1.100:1337
```

**Using domain:**
```env
VITE_API_URL=https://api.yourdomain.com
```

**Using CDN:**
```env
VITE_API_URL=https://cdn.yourdomain.com
```

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Base URL for the Strapi API (without /api path) | `http://localhost:1337` |

## Important Notes

- The `.env` file is ignored by git to keep your credentials secure
- Always use `.env.example` as a template for new environments
- Restart your development server after changing environment variables
- In production, set environment variables through your hosting platform's dashboard

## Accessing in Code

Environment variables are accessed using Vite's `import.meta.env`:

```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

All environment variables must be prefixed with `VITE_` to be exposed to the client-side code.
