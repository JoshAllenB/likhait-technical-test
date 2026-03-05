FROM node:18-slim

WORKDIR /app

# Copy package files
COPY package*.json ./

# Clear npm cache and do a clean install
RUN npm cache clean --force && \
    rm -rf node_modules package-lock.json && \
    npm install

# Copy the rest of the application
COPY . .

# Expose port
EXPOSE 5173

# Start the development server
CMD ["npm", "run", "dev", "--", "--host"]