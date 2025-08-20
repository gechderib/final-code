FROM node:20-bullseye

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5173 3001

CMD ["npx", "concurrently", "npm run dev", "npm run serve:api"]
