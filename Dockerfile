FROM node:20-alpine AS builder
WORKDIR /usr/src/app/
COPY package*.json .
RUN npm install --production

FROM builder
RUN npm install --prodcution
COPY . .
EXPOSE 3000
ENV NODE_ENV=production
CMD ["node","server.js"]
