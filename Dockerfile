# Keep this version aligned with @playwright/test in package-lock.json (1.65.1).
FROM mcr.microsoft.com/playwright:v1.65.1-noble

WORKDIR /app

# Install exactly the dependency versions recorded in package-lock.json.
COPY package.json package-lock.json ./
RUN npm ci

# Copy the test framework, including the encrypted .env.demo file.
# .dockerignore excludes local dependencies, generated artifacts and auth state.
COPY . .

ENV ENV_FILE=demo

CMD ["npx", "playwright", "test"]
