# Two stages: build everything, then ship only the built files.
# The runtime image has no node_modules: the server is bundled into one file.

FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
# Railway passes service variables to the build when they are declared here.
ARG VITE_SITE_URL
ENV VITE_SITE_URL=$VITE_SITE_URL
# Optional: Google Tag Manager container (defaults to the one in src/config/site.ts; "off" disables analytics).
ARG VITE_GTM_ID
ENV VITE_GTM_ID=$VITE_GTM_ID
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/dist-server ./dist-server
USER node
EXPOSE 8080
CMD ["node", "dist-server/index.mjs"]
