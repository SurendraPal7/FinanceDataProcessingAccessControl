# Use Node.js as base
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy application source code
COPY . .

# Expose Vite development port
EXPOSE 5173

# CMD to run Vite in host mode so it's accessible from the browser
CMD ["npm", "run", "dev", "--", "--host"]
