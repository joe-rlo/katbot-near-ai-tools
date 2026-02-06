# Frontend Prompts

React + wallet integration prompts for NEAR dApps.

---

## 🚀 Quickstart

### React + NEAR Wallet Setup
```
Create a React Vite app with NEAR wallet authentication:

Requirements:
- Using @near-wallet-selector 8.x
- App displays "Connect Wallet" button initially
- On connect, show connected account ID
- Add "Sign Out" button connected wallet
- Network: testnet (use same key as provided in config)
- Store wallet state in React context

Tech stack:
- React 18 with TypeScript
- Vite 5.x
- Tailwind CSS for basic styling
- No additional routing needed

Include:
- Full wallet initialization logic
- Type definitions for wallet state
- Error handling for connection failures
- Basic UI with the two buttons
```

---

## 💻 View Account

### Account Balance & Detail View
```
Create a React component that displays NEAR account details:

Features:
- Show account ID (passed as prop or from wallet)
- Display NEAR balance in Ⓝ (yoctoNEAR conversion)
- Show available NEAR (subtracting storage staked)
- Fetch balance from near-api-js RPC
- Display account's access keys count

Requirements:
- Use near-api-js 3.x
- Real-time balance updates (refresh every 30s)
- Loading state while fetching
- Error display if RPC call fails
- Styled with Tailwind CSS

Component API:
```tsx
<AccountView accountId={accountId || wallet.accountId} network="testnet" />
```

Add a refresh button and timestamp of last update.
```

---

## ₹ Token Interface

### FT Transfer Frontend
```
Build a React interface for fungible token transfers:

Features:
- Token selector dropdown (load pre-configured token list)
- Recipient account ID input with validation
- Amount input (with token symbol display)
- Display user's token balance
- "Transfer" button that calls ft_transfer via wallet
- Show loading state during transaction
- Display transaction hash on success

Requirements:
- Use @near-wallet-selector for functionCall
- Parse token metadata (symbol, decimals)
- Validate recipient account ID format (.near or implicit)
- Show error on failed transaction
- Display success message with explorer link (testnet.nearexplorer.io)

Styling:
- Card-based layout with Tailwind CSS
- Green success, red error states
```

---

## 🎨 NFT Gallery

### NFT Gallery Component
```
Create a React component to display NEP-171 NFTs:

Features:
- Fetch NFTs owned by connected account
- Display in responsive grid (2-3 columns)
- Each NFT shows: image URL, title, description, token ID
- Click to view full metadata in modal
- Link to block explorer for token details

Requirements:
- Use near-api-js to call nft_tokens_for_account
- Handle pagination (default to 100 tokens per call)
- Format metadata: fallback image if URL fails
- Lazy load images in grid
- Show loading spinner
- Display count of total NFTs

Extra:
- Add simple search/filter by token title
- Responsive design (mobile-friendly)
```

---

## 🖊️ Sign Message

### Message Signing Interface
```
Create a React interface for message signing with NEAR:

Features:
- Text area for custom message input
- "Sign Message" button
- Display signature (base64 encoded)
- Display public key used for signing
- Verify button: re-verify signature locally

Requirements:
- Use @near-wallet-selector's signMessage method
- Include message, nonce, recipient, callbackUrl in signed data per NEP-413
- Display all signature components clearly
- Use near-api-js verify logic if available
- Copy signature to clipboard button

Styling:
- Clean form layout with Tailwind
- Error states for invalid/empty messages
```

---

## 🎮 Game UI

### Simple Game Dashboard
```
Build a React dashboard for a NEAR-based game:

Features:
- Display player score (from contract via view call)
- "Submit Move" button that calls contract method
- Display last 5 moves from blockchain
- Leaderboard table: top 5 players (name, score)
- Connect wallet integration to identify player

Requirements:
- Use near-api-js for contract view calls
- Update score in real-time (poll every 15s)
- Format moves display: player, move, timestamp
- Leaderboard refreshed on mount
- Error handling for failed contract calls

Game logic mock:
- Use a mock contract address and method signatures
- Return sample data for now

Add:
- Visual indicators for score changes (green up, red down animation)
```

---

## 📊 Chart Integration

### Token Price Chart
```
Create a React component showing NEAR token price history:

Features:
- Fetch NEAR/USD price from public API (use CoinGecko or similar free API)
- Display line chart for last 24 hours
- Show current price and 24h change percentage
- Auto-refresh every 60 seconds

Requirements:
- Use recharts or chart.js for visualization
- Handle API errors gracefully
- Display last update timestamp
- Responsive chart (mobile-friendly)
- Use NEAR logo and green color scheme

Data format:
```json
{ "times": ["10:00", "10:30", ...], "prices": [5.42, 5.45, ...] }
```

Extra:
- Add 7-day toggle for longer timeframe
```

---

## 🔗 Transaction History

### Transaction List Component
```
Create a React component to display recent NEAR transactions:

Features:
- Fetch last 50 transactions for connected account
- Display in table format: hash, type, status, timestamp
- Click row to open in block explorer
- Filter by transaction type (transfer, deploy_contract, function_call)

Requirements:
- Use near-api-js to query account history
- Format hash as truncate (start...end)
- Status badges: Success (green), Failed (red)
- Timestamp in relative format (2 min ago)
- Infinite scroll or pagination for older transactions

Filtering:
- Dropdown to select: All, Transfers, Contract Calls, Deployments
```

---

## 🏆 DAO Voting UI

### Proposal Voting Interface
```
Build a React interface for DAO proposal voting:

Features:
- List all proposals with: ID, title, description, deadline
- Show vote counts (yes/no)
- For active proposals: "Vote Yes" and "Vote No" buttons
- Show user's voted status (voted/not voted, which way)
- "Create Proposal" modal with title and description inputs

Requirements:
- Use near-api-js for view/call methods
- Format deadline as countdown timer
- Disable vote buttons after deadline or if already voted
- Check user's voting power before allowing vote
- Success message after vote

Styling:
- Card-based proposal grid
- Progress bar showing yes/no proportion
- Use UI colors: green for yes, red for no
```

---

## 💬 Chat with Contract

### Function Call Playground
```
Create a developer-focused component to test contract methods:

Features:
- Input for contract account ID
- Dropdown of methods (fetch via RPC near_abi)
- Dynamic form based on method arguments (JSON schema)
- "Call Method" button
- Display response (formatted JSON)
- "Sign & Send" toggle (view call vs signed call)

Requirements:
- Use near-api-js for ABI introspection
- Parse method schema to generate input fields
- Handle different argument types (string, number, boolean, array)
- Show request/response in side-by-side view
- Error display with stack traces for debugging

Extra:
- Save recent calls to localStorage
- Export as curl command
```

---

## 📱 Landing Page

### NEAR dApp Hero Section
```
Create a modern landing page hero section for a NEAR-based app:

Features:
- Hero with headline, subheadline, CTA button
- "Connect Wallet" button (opens wallet selector)
- Animated gradient background
- Feature icons in a 3-column grid
- Responsive design (mobile, tablet, desktop)
- NEAR branding colors: #00C08B (green) and dark theme

Content placeholder:
- Headline: "Build the Future on NEAR"
- Subhead: "Fast, secure, and easy to use—start building today"
- Features: Fast Transactions, Low Fees, User-Friendly

Requirements:
- Use React with Tailwind CSS
- Simple entrance animations (fadeIn, slideUp)
- NEAR logo integration
- Wallet connect state (connected/disconnected indicators)
```

---

## Tips for Best Results

- **Specify the library version** (e.g., @near-wallet-selector 8.x) — APIs change
- **Ask for error handling** — wallets fail silently without it
- **Define the callback/response format** — better structured outputs
- **Include responsive requirements** — mobile-friendliness matters
- **Ask for loading states** — blockchain interactions are async