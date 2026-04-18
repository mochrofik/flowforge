
# Untuk Prod
# Install dependencies
# FROM node:20-alpine AS deps
# WORKDIR /app
# COPY package.json package-lock.json* ./
# RUN npm install -g npm@latest
# RUN npm ci

# # Stage 2: Rebuild the source code
# FROM node:20-alpine AS builder
# WORKDIR /app
# COPY --from=deps /app/node_modules ./node_modules
# COPY . .
# RUN npm run build

# # Stage 3: Production image
# FROM node:20-alpine AS runner
# WORKDIR /app

# ENV NODE_ENV dev

# COPY --from=builder /app/public ./public
# COPY --from=builder /app/.next/standalone ./
# COPY --from=builder /app/.next/static ./.next/static

# EXPOSE 3000
# ENV PORT 3000

# CMD ["node", "server.js"]



# Untuk Develop
FROM node:20-alpine

WORKDIR /app

# Update npm (opsional tapi bagus untuk performa)
RUN npm install -g npm@latest

# Hanya copy package files dulu agar layer cache efisien
COPY package.json package-lock.json* ./

# Gunakan 'npm install' bukan 'npm ci' agar bisa update package.json jika perlu
RUN npm install

# Copy seluruh file (nanti akan ditimpa oleh volumes di compose)
COPY . .

EXPOSE 3000

# Jalankan server dev
CMD ["npm", "run", "dev"]