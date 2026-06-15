# 🛝 The Fastify Playground

A collection of mini-apps built purely to figure out how Fastify works on
practice

## 📦 What's Inside

### 1. 🚪 The Bouncer API ("The JSON Lounge")

The API acts like a strict nightclub bouncer at a fictional club called "The
JSON Lounge". If your incoming request body doesn't strictly match the dress
code or age limits, the bouncer slams the door before your core route logic ever
runs.

- **Learned:** Initial knowledge of Fastify itself, clean TypeScript
  integration, and strict input validation using schemas.

### 2. ✋ The High-Five Tracker

The API acts like a volatile memory vault for logging tiny daily victories. If
you successfully complete a small task, you can record who did it and why, but
because the records are stored entirely in-memory, the high-fives vanish into
the void the moment the server restarts.

- **Learned:** Building real application architecture by creating and
  registering custom Fastify plugins.

## Getting Started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Run the server:

   ```bash
   pnpm start
   ```
