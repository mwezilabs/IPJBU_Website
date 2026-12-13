# IPJBU – Deployment Guide

## 1. Deployment Overview

The IPJBU application consists of two independently deployed services:

- **Frontend:** Hosted on Vercel.
- **Backend:** Hosted on Render.

The application uses MongoDB Atlas for database management and ImageKit for image storage.

All IPJBU services must use dedicated infrastructure and credentials. Do not reuse Afaco deployment URLs, databases, or credentials.

## 2. Frontend Deployment (Vercel)

### Project Configuration

Import the IPJBU repository into Vercel and configure the following settings:

| Setting | Value |
|---|---|
| Project Root Directory | `Frontend` |
| Install Command | `npm install` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

### Environment Variables

Configure the following environment variable in Vercel for every deployment environment:

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | HTTPS URL of the IPJBU backend service on Render, without a trailing slash. |

Example:

`https://ipjbu-api.onrender.com`

The production build requires this variable to be configured with a valid HTTPS URL. This ensures that frontend API requests are directed to the correct backend service.

### Routing Configuration

The file `Frontend/vercel.json` contains the SPA rewrite configuration required for client-side routing.

## 3. Backend Deployment (Render)

### Service Configuration

Create a new Render Web Service using the IPJBU repository.

Configure the following settings:

| Setting | Value |
|---|---|
| Root Directory | `Backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Environment | `NODE_ENV=production` |

### Environment Variables

Configure the environment variables documented in `Backend/.env.example` within the Render service settings.

Important configuration requirements:

- Use the dedicated IPJBU MongoDB Atlas connection string.
- Set `CLIENT_ORIGIN` to the exact production URL of the Vercel frontend.
- Additional allowed origins, including custom domains, may be configured as comma-separated values.
- Do not include trailing slashes in origin URLs.
- Generate a new, unique and securely random `JWT_SECRET`.
- Configure a verified sender or domain in Resend before enabling contact form email delivery.

Never use the local `.env` file as a source of production credentials.

### API Health Check

The backend exposes the following health endpoint:

`/api/health`

Use this endpoint to verify backend availability after deployment.

## 4. Database Configuration (MongoDB Atlas)

The IPJBU backend requires a dedicated MongoDB Atlas database and database user.

Configuration requirements:

1. Create an IPJBU-specific database.
2. Create a dedicated database user.
3. Configure Atlas Network Access to allow the Render service to connect to the cluster.
4. Store the MongoDB connection string in the Render environment variable `MONGO_URI`.

Collections are created by the application as records are written.

Database credentials must remain private and must never be committed to the repository.

## 5. Image Storage and Administration

### ImageKit Configuration

IPJBU uses ImageKit for uploaded image storage.

Configure the following credentials in the Render environment settings:

- ImageKit public key.
- ImageKit private key.
- ImageKit URL endpoint.

The private key must remain confidential.

Uploaded images should be stored through ImageKit rather than relying on Render's local filesystem for persistent storage.

### Initial Administrator Setup

After the backend has been deployed and successfully connected to the dedicated MongoDB Atlas database, initialize the administrator account and default site records.

Run the following command from the `Backend` directory:

`npm run seed`

Provide `ADMIN_USERNAME` and `ADMIN_PASSWORD` only for this one-off command.

Use a unique, strong administrator password. Do not commit these credentials or leave them in source control.

## 6. Production Build Verification

Before deploying the frontend, configure `VITE_API_BASE_URL` with the HTTPS URL of the deployed IPJBU backend.

From the `Frontend` directory, execute:

`npm run build`

The production API URL is intentionally not stored in a tracked environment file. It must be configured through the deployment environment.

Verify that the build completes successfully and that the frontend communicates with the correct backend service.

## 7. Security and Deployment Requirements

The following requirements apply to all IPJBU deployments:

- Maintain separate infrastructure and credentials for IPJBU and Afaco.
- Never commit API keys, database credentials, JWT secrets, or administrator passwords.
- Use HTTPS for production API communication.
- Store production environment variables in the respective hosting service settings.
- Keep ImageKit private credentials confidential.
- Use a dedicated MongoDB database and database user for IPJBU.
- Avoid relying on local server storage for persistent uploaded images.

These requirements help maintain deployment consistency, infrastructure separation, and application security.