FROM node:18-alpine

WORKDIR /usr/src/app

# Install production dependencies
COPY package.json ./
RUN npm install --production

# Copy app files
COPY . .

EXPOSE 3000

CMD ["node", "src/index.js"]
