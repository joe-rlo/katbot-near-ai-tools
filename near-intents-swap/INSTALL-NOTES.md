✅ Fixed package.json with correct package versions

## Changes Made:
- near-api-js: ^5.1.1 (matches @near-wallet-selector requirements)
- @near-wallet-selector packages: ^8.10.2 (latest)
- Removed non-existent @near-wallet-selector/default-wallets
- Clean dependency structure

## Run:

```bash
cd near-intents-swap

# Delete old install (if exists)
rm -rf node_modules package-lock.json

# Install fresh
npm install

# Start dev server
npm run dev
```

## Expected Behavior:
- `npm install` should complete without errors
- `npm run dev` will start Vite server
- Open `http://localhost:5173` to use the app

If any issues, check:
1. Node.js version >= 16
2. npm version >= 8
3. Internet connection (for downloading packages)