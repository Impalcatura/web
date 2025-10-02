# BUILDER
FROM node:22 AS builder

WORKDIR /build

# DEBUG
RUN apt update && apt install -y fish

COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# CMD ["fish"]

# RUNNER
FROM node:22-alpine AS runner

WORKDIR /app

RUN apk add --no-cache \
    curl \
    bash 

RUN curl -fsSL https://bun.sh/install | bash 

ENV PATH="/root/.bun/bin:$PATH"

COPY --from=builder /build/.next/standalone ./standalone/
COPY --from=builder /build/.next/static ./standalone/.next/static
COPY --from=builder /build/public ./standalone/public

EXPOSE 3000

CMD ["bun", "standalone/server.js"]