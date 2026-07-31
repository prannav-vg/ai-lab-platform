# Platform Deployment Details for ChatGPT

I want to deploy a full-stack web application. Please analyze our architecture and provide step-by-step suggestions, configuration templates, and best practices for deploying both the backend and frontend.

Here are the details of our application structure and files:

### 1. Architecture Overview
- **Repository Structure**: Monorepo split into two primary directories: `/backend` and `/client`.
- **Backend Stack**: Python 3.11/3.12 + FastAPI + Uvicorn + SQLite database.
- **Backend Dependency Manager**: Poetry (configured with pyproject.toml / poetry.lock).
- **Frontend Stack**: React 18 + TypeScript + Vite + TailwindCSS (Single Page App).
- **Frontend Dependency Manager**: NPM (package.json / package-lock.json).

---

### 2. Current Deployment Configurations in the Codebase

#### Backend Dockerfile (`/backend/Dockerfile`):
```dockerfile
FROM python:3.11-slim
WORKDIR /app
RUN pip install poetry
COPY pyproject.toml poetry.lock ./
RUN poetry config virtualenvs.create false && poetry install --no-interaction --no-ansi
COPY . .
EXPOSE 8000
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Backend Fly.io Config (`/backend/fly.toml`):
```toml
app = "ai-lab-backend-fly"
primary_region = "iad"

[build]
  dockerfile = "Dockerfile"

[env]
  DB_PATH = "/data/ai_lab.db"

[mounts]
  source = "ai_lab_data"
  destination = "/data"

[http_service]
  internal_port = 8000
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0
  processes = ["app"]
```

#### Backend Render Config (`/render.yaml`):
```yaml
services:
  - type: web
    name: ai-lab-backend
    env: python
    plan: free
    buildCommand: "cd backend && pip install poetry && poetry install"
    startCommand: "cd backend && poetry run uvicorn app.main:app --host 0.0.0.0 --port $PORT"
    envVars:
      - key: DB_PATH
        value: "ai_lab.db"
```

#### Frontend Dockerfile (`/client/Dockerfile`):
```dockerfile
# Stage 1: Build the Vite React application
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# Stage 2: Serve the application using Nginx
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Frontend Netlify Config (`/client/netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. Critical Deployment Requirements
1. **SQLite Database Persistence**: The backend uses an SQLite database (`ai_lab.db`). We need persistent storage/disk mounting so that database files are not lost when backend containers restart or redeploy.
2. **Environment Variables**: 
   - Backend needs: `JWT_SECRET_KEY` and `DB_PATH`.
   - Frontend needs the backend API URL as `VITE_API_URL` injected at build-time.
3. **CORS Handling**: Backend is configured with `CORSMiddleware` allowing all origins, but we want to make sure it handles production calls properly.

---

### 4. What I need from you:
1. **Comparison of hosting platforms**: What are the pros/cons and steps for deploying this setup on:
   - **Option A**: Render (Backend Web Service with Persistent Disk + Frontend Static Site)
   - **Option B**: Fly.io (Backend App with Volume Mount + Frontend CDN or Fly App)
   - **Option C**: Railway or Vercel/Netlify (Vercel/Netlify for frontend, Railway for backend)
2. **Step-by-step deployment guide**: How to trigger the deployment on my preferred platform, including setting up persistent volumes for the SQLite database.
3. **Frontend VITE_API_URL injection**: Vite environment variables are baked in during the build stage. How do I configure Netlify/Vercel or the client Dockerfile build process to inject the backend API URL correctly?
4. **Production security adjustments**: What settings/configs should be changed in the production environment (e.g. JWT secret keys, DB paths, CORS)?
