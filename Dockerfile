FROM --platform=linux/amd64 node:22.11.0-bookworm-slim

# Set architecture for native builds
ENV npm_config_arch=x64
ENV npm_config_target_arch=x64
ENV npm_config_platform=linux

ENV NODE_ENV=production

# Install system dependencies
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy the rest of the application code
COPY . .

RUN npm install
RUN npm run build

# Expose the application port
EXPOSE 8080

# Run the application
CMD [ "node", "./dist/index.js" ]
