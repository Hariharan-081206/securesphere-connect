# SecureSphere Connect

## Project Info

**URL**: [Add your project URL here]

## How can I edit this code?

There are several ways of editing your application.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies
npm i

# Step 4: Start the development server
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

## Frontend-Backend Connection

This project includes both a frontend (React + Vite) and a backend (Express.js + MongoDB).

### Quick Start

See [QUICKSTART.md](./QUICKSTART.md) for detailed setup instructions.

**TL;DR:**
```bash
# Terminal 1 - Start Backend
cd backend
npm install
npm run dev

# Terminal 2 - Start Frontend
npm install
npm run dev
```

### Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Step-by-step guide to start the application
- **[SETUP_SUMMARY.md](./SETUP_SUMMARY.md)** - Overview of the connection setup
- **[CONNECTION_GUIDE.md](./CONNECTION_GUIDE.md)** - Detailed API documentation
- **[src/services/apiIntegrationExample.ts](./src/services/apiIntegrationExample.ts)** - Code examples

## What technologies are used for this project?

This project is built with:

**Frontend:**
- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- TanStack Query (React Query)

**Backend:**
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- IPFS (Pinata)
- Blockchain Integration
