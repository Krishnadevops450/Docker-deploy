FROM node:20-alpine AS firststage
WORKDIR /usr/local/nodejs/
COPY package*.json .
RUN npm install --production

FROM node:20-alpine
WORKDIR /usr/local/nodejs/
RUN chown -R node:node /usr/local/nodejs/
COPY --chown=node:node --from=firststage /usr/local/nodejs/node_modules ./node_modules
COPY --chown=node:node . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node","server.js"]

