FROM node:24-alpine AS build
WORKDIR /app 
COPY package*.json ./ 
RUN npm install
RUN npm audit fix
RUN npm i baseline-browser-mapping@latest -D
COPY . . 
EXPOSE 5173
CMD [ "npm", "run", "build" ]

