FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY server.js ./
COPY index.html game.js style.css ./public/
COPY f171c204.jpg ./public/assets/
ENV PORT=8080
EXPOSE 8080
USER node
CMD ["node", "server.js"]
