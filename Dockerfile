# Simple Dockerfile for Node app
FROM node:18-alpine
WORKDIR /app
COPY . .
EXPOSE 3000
CMD ["node", "app/server.js"]
