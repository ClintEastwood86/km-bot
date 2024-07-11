FROM node:20-alpine as build
WORKDIR /opt/app
ADD *.json ./
RUN npm ci
ADD . .
RUN npm run build

FROM node:20-alpine
WORKDIR /opt/app
ADD ./package*.json ./
RUN npm ci --omit=dev
COPY --from=build /opt/app/telegraf.package.json ./node_modules/telegraf/package.json
COPY --from=build /opt/app/dist ./dist
CMD ["npm", "start"]
