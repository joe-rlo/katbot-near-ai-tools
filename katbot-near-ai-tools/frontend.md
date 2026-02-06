# Frontend Prompts

React + wallet integration prompts for NEAR dApps.

---

## 🚀 Setup

### NEAR Wallet + Quick Login
```
I need to add NEAR wallet login to my React app. Help me with:

1. Install and configure @near-wallet-selector
2. Create a LoginButton component that:
   - Shows "Connect Wallet" when not signed in
   - Shows "Sign Out" when signed in
   - Displays account ID when connected
   - Stores wallet connection in localStorage

3. App integration:
   - Initialize selector in App.tsx
   - Pass wallet state (accountId, signer) to child components
   - Handle window.sessionStorage.SessionString for persistence

Requirements:
- Use @near-wallet-selector/latest
- React with TypeScript
- Include error handling for wallet connection failures
- Show loading state during connection
- React 18 with hooks (useEffect, useState)

Provide:
1. Package.json dependencies
2. walletSelector.ts setup code
3. LoginButton.tsx component
4. App.tsx integration
5. Instructions for creating a testnet account for testing
```

---

## 💰 Token Operations

### Send NEAR with UI
```
I need a form to send NEAR tokens from connected wallet. Build a component with:

1. Input fields:
   - Recipient address (text input with validation: accountId format)
   - Amount (number input, min: 0.001 NEAR)
   - Memo (optional text area)

2. Actions:
   - "Send NEAR" button (disabled if inputs invalid or wallet not connected)
   - Show estimated gas fee display
   - Show current wallet balance

3. Feedback:
   - Loading state during transaction
   - Success message with explorer link
   - Error message if transaction fails
   - Clear form after successful send

Requirements:
- Use near-api-js for transaction
- Validate recipient is valid NEAR account ID
- Prevent sending if balance < amount + gas
- Use testnet for demonstration
- React with TypeScript
- UI: clean, minimal, with clear labels

Provide:
1. SendNear.tsx complete component
2. Validation helper functions
3. Transaction sending logic
4. Error handling patterns
5. Test values (recipient, amount) for verifying
```

---

### Display Wallet Balance
```
Create a component to display NEAR wallet balance with:

1. Features:
   - Show account ID (shortened if very long)
   - Show balance in NEAR (convert from yoctoNEAR)
   - Show balance in USD (use mock exchange rate of $5/NEAR)
   - Refresh button (polls latest balance)
   - Loading state during fetch

2. Layout:
   - Card or row layout
   - Copy account ID to clipboard button
   - Show "Connected" badge

Requirements:
- Use near-api-js account balance query
- Near API version: 3.x
- React with TypeScript
- Auto-refresh every 30 seconds

Provide:
1. WalletBalance.tsx component
2. Balance fetching logic
3. Format helper functions (yoctoNEAR → NEAR → USD)
4. Copy to clipboard logic
```

---

## 🎨 NFT Display

### NFT Gallery Component
```
Build an NFT gallery component that fetches and displays NFTs from a NEAR contract:

1. Contract methods to call:
   - nft_metadata(): get collection info
   - nft_tokens_for_owner(account_id): get owned NFTs
   - nft_token(token_id): get specific token details

2. Display:
   - Grid layout (3 columns on desktop, 1 on mobile)
   - Each NFT card shows: image, title, description, token ID
   - Click to expand modal with full details
   - Filter by NFT title text

3. Features:
   - Loading state while fetching
   - Empty state if no NFTs owned
   - Search/filter input
   - "Load More" button if paginated

Requirements:
- Use near-api-js 3.x for contract calls
- Use testnet contract ID: nft.examples.testnet
- React with TypeScript
- Tailwind CSS for styling
- Handle image load errors gracefully

Provide:
1. NftGallery.tsx component (all-in-one or split)
2. Contract call helpers
3. Card component
4. Modal component
5. Image fallback logic
```

---

### Mint NFT with Form
```
Create a mint NFT form for a NEAR NFT contract:

1. Form inputs:
   - Title (required, max 100 chars)
   - Description (required, max 500 chars)
   - Image URL (required, validate URL format)
   - Reference metadata URL (optional)

2. Actions:
   - "Preview" button (shows NFT card with metadata)
   - "Mint NFT" button (calls contract with metadata)
   - Gas estimation display

3. Preview:
   - Show how NFT will appear
   - Validate all fields before showing preview
   - Minting cost: 0.1 NEAR

Requirements:
- Use NEP-177 metadata standard
- Call nft_mint method on contract
- Use testnet contract ID: nft.examples.testnet
- React with TypeScript
- Form validation with real-time feedback

Provide:
1. MintNftForm.tsx component
2. Metadata validation logic
3. Contract call with metadata
4. Preview card design
5. Form submission error handling
```

---

## 🔄 Contract State & Views

### Generic Contract View Component
```
Build a reusable component to call any NEAR contract view method:

1. Props:
   - contractId: string
   - methodName: string
   - args: object (JSON serializable)
   - onSuccess: callback with result data
   - onError: callback with error

2. Features:
   - Call view method on mount
   - Show loading state
   - Return result data or error
   - Cache results for 5 minutes (prevent redundant calls)

3. Display:
   - Show raw JSON response (formatted)
   - Show contract ID and method name
   - "Refresh" button

Requirements:
- Use near-api-js 3.x
- React with TypeScript
- Type-safe arguments (use generics)
- Handle parse errors gracefully

Provide:
1. ContractView.tsx component
2. Error boundary for contract calls
3. Cache implementation (simple Map)
4. Usage examples with 3 common contract calls
```

---

### Call View Method with Args
```
I need to call a view method on my NEAR contract. Create a helper:

1. Function signature:
   callView<T>(contractId: string, method: string, args: object): Promise<T>

2. Features:
   - Configure with testnet network
   - Handle connection setup
   - Return typed result based on generic T
   - Throw errors with clear messages

3. Usage example:
   - Call get_user_profile(accountId) on my contract
   - Call get_balance(accountId)
   - Call get_all_proposals()

Requirements:
- near-api-js 3.x
- TypeScript
- Formatted error messages
- Network configuration for testnet and mainnet

Provide:
1. nearConnection.ts helper module
2. callView function
3. 3 usage examples with type definitions
4. Error types and handling
```

---

## 🔐 Authentication

### User Profile UI
```
Create a user profile component that displays:

1. Fetch from contract:
   - get_user_profile(accountId)
   - Returns: {name, bio, joined_timestamp, reputation_score}

2. Display:
   - Avatar (use placeholder based on account ID)
   - Name (or "Anonymous" if not set)
   - Bio (or "No bio set")
   - Reputation score with label
   - Member since date

3. Actions:
   - "Edit Profile" button (shows form)
   - Edit form: name, bio inputs, "Save" button calls set_profile

4. Layout:
   - Card layout
   - Show if user is viewing own profile (edit button)

Requirements:
- Use NEAR contract for profile data
- React with TypeScript
- Account ID from wallet selector
- Date formatting (e.g., "Member since January 2025")

Provide:
1. UserProfile.tsx component
2. EditProfileForm.tsx component
3. Contract call logic
4. Date formatting helpers
5. Avatar placeholder logic (use account ID seed)
```

---

## 🎮 Interactive Components

### Proposal Voting Interface
```
Build a voting interface for a DAO/governance contract:

1. Fetch:
   - get_proposal(proposalId): returns proposal details
   - get_user_vote(proposalId, accountId): returns user's vote (or none)

2. Display:
   - Proposal title and description
   - Voting progress bar (votes_for vs votes_against)
   - Time remaining countdown
   - Total votes count
   - User's vote status (not voted, voted yes, voted no)

3. Actions:
   - "Vote YES" button (calls vote_proposal with true)
   - "Vote NO" button (calls vote_proposal with false)
   - Disable if already voted or proposal expired

4. Layout:
   - Card with proposal header
   - Vote buttons prominent
   - Progress bar visible
   - Countdown timer

Requirements:
- React with TypeScript
- near-api-js 3.x for contract calls
- Poll proposal status every 10 seconds
- Handle expired proposals (disable voting)
- Contract: dao.examples.testnet

Provide:
1. VotingInterface.tsx component
2. Countdown timer logic
3. Vote button handling
4. Progress bar calculations
5. Status polling logic
```

---

### Game Move Submission
```
Create a move submission component for a game contract:

1. Form:
   - Move data (text area or JSON editor)
   - "Submit Move" button
   - Gas cost display: ~0.005 NEAR

2. Validation:
   - Move data size < 500 chars
   - JSON validation if expecting JSON
   - Show validation errors inline

3. Feedback:
   - Loading during submission
   - Success message with transaction link
   - Error message if move invalid or game not_active

4. Context:
   - Show current game state (fetch from contract)
   - Show your game score
   - Show your move history (last 10 moves)

Requirements:
- use near-api-js for contract calls
- React with TypeScript
- Real-time state polling (every 5 s)
- Handle wallet disconnect gracefully
- Contract: game.examples.testnet

Provide:
1. MoveSubmission.tsx component
2. Validation logic
3. State fetching logic
4. Error handling
5. Move history display
```

---

## 📊 Transactions

### Transaction History Display
```
Build a component to display wallet transaction history:

1. Fetch:
   - Use near-api-js account.viewState
   - Get recent transactions for connected account
   - Fetch first 20 transactions

2. Display:
   - Table with columns: Date, Type, Amount, Status, Link
   - Date: readable format
   - Type: SEND, RECEIVE, CONTRACT_CALL
   - Status: SUCCESS, FAILED, PENDING
   - Link: Near Explorer link

3. Features:
   - Filter by transaction type
   - Load more (pagination)
   - Search by account ID

Requirements:
- near-api-js 3.x
- React with TypeScript
- Format transaction timestamps in local time
- Color-coded status (green = success, red = failed)

Provide:
1. TransactionHistory.tsx component
2. Transaction fetching logic
3. Status determination logic
4. Date/time formatting helpers
5. Explorer link builder
```

---

## 🎨 Styling

### Tailwind Integration
```
I'm setting up Tailwind CSS with my NEAR React app. Provide:

1. Setup:
   - Tailwind CSS installation
   - Tailwind config for NEAR dApp (colors, fonts)
   - PostCSS config

2. Component styles:
   - Button component variants: primary, secondary, danger, ghost
   - Card component with shadow and padding
   - Input component with focus states
   - Loading spinner

3. Theme colors:
   - Primary: NEAR green (#00C08B)
   - Secondary: gray-600
   - Danger: red-500
   - Background: dark mode support

Requirements:
- Tailwind CSS v3
- React with TypeScript
- Include usage examples for each component

Provide:
1. tailwind.config.js
2. postcss.config.js
3. Button.tsx component
4. Card.tsx component
5. Input.tsx component
6. Spinner.tsx component
7. Usage examples
```

---

## 💡 Tips for Best Results

- **Specify near-api-js version** (e.g., 3.x) — major changes between versions
- **Ask for TypeScript** — type safety catches contract call errors early
- **Request error handling** — network failures, insufficient balance, invalid method calls are common
- **Ask for loading states** — contract calls take time, users need feedback
- **Specify testnet vs mainnet** — different network IDs, explorer URLs, gas costs
- **Request reusable components** — similar patterns across NEAR dApps
- **Ask for cache/polling logic** — view methods are cheap but don't want to spam RPC
- **Include validation** — prevent bad transactions before they're signed