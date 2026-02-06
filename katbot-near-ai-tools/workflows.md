# Workflow Prompts

End-to-end development prompts for complete NEAR dApp workflows.

---

## 🚀 Quick: Full-Stack NFT Marketplace

### Build and Deploy NFT Marketplace (All-in-One Prompt)
```
I need to build a simple NFT marketplace on NEAR testnet with the following:

1. Smart Contract (Rust):
   - NFT contract with NEP-171 and NEP-177 standards
   - Functions: mint_nft, list_nft, buy_nft, get_listings
   - Listing includes: token_id, price (in yoctoNEAR), seller
   - Royalty: 10% to original creator on secondary sales

2. Frontend (React):
   - Vite + TypeScript + Tailwind
   - NEAR Wallet Selector integration
   - Pages: Home (all listings), Mint form, My NFTs
   - Connect wallet functionality
   - Display NFT metadata (image, title, description)
   - Buy button that calls contract with transfer logic

3. Deployment:
   - Deploy contract to testnet using near-cli
   - Configure frontend with testnet network
   - Funded account for testing (use my testnet account)

Requirements:
- Provide complete contract code (Cargo.toml + src/lib.rs)
- Provide complete frontend structure (components, pages)
- Include setup instructions for near-cli
- Include deployment commands
- Add test cases for contract (unit.rs)

Assume:
- I have Node.js 18+ and Rust installed
- I have a testnet account with ~10 NEAR
- Use default NEAR SDK versions (near-sdk 5.0, near-contract-standards 5.0)

Deliverables:
1. Complete Cargo.toml and src/lib.rs with all logic
2. Frontend file structure with main components
3. deployment.md with exact commands to run
4. testing.md with test cases and expected outputs
5. troubleshooting.md with common issues
```

---

## 💰 Token Sale DApp

### Build a Token Sale DApp
```
Create a complete token sale dApp on NEAR testnet:

1. Smart Contract (Rust):
   - Fungible token contract (NEP-141)
   - Sale contract that sells token for NEAR
   - Price: 1 NEAR = 100 tokens
   - Cap: 1,000,000 tokens total sale
   - Functions: buy_tokens, get_sale_status, withdraw_funds

2. Frontend (React):
   - Token sale interface
   - Show: total raised, tokens sold, price, time remaining
   - Input NEAR amount → calculate token output
   - "Buy Tokens" button with wallet call
   - Success message with transaction link

3. Features:
   - Whitelist feature (optional, then mention how to add)
   - Hard cap enforcement
   - Linear vesting if specified (optional, mention structure)

Requirements:
- Use near-sdk 5.0 and near-contract-standards 5.0
- Include complete code for both contracts
- Frontend with Vite, React 18, TypeScript, Tailwind
- Deploy to testnet instructions

Provide:
1. Contract code (ft_contract.rs + sale_contract.rs)
2. Frontend structure and main component code
3. Deployment commands near-cli
4. Test cases
```

---

## 🎮 Game Backend + Frontend

### Full-Stack Game on NEAR
```
Build a complete turn-based game dApp on NEAR testnet:

1. Contract:
   - Player registration with initial balance
   - submit_move(move_data): submit turn with signature
   - verify_move(): check validity (simple check: non-empty, length < 500)
   - get_leaderboard(): top 10 players by wins
   - Game state: round number, current player turn (simplified for demo)

2. Frontend:
   - Game lobby (input player name)
   - Move submission form (text area)
   - Leaderboard display (table with rank, player, wins, moves)
   - Real-time updates: poll game state every 10s
   - Connect wallet integration

3. Features:
   - Score tracking: +1 for valid move, -1 for invalid
   - Historic moves view per player
   - React to wallet connection: show account ID when connected

Requirements:
- neAR SDK 5.0, near-api-js 3.x
- React Vite with TypeScript
- Tailwind CSS for styling
- Deploy to testnet

Provide:
1. Complete contract (Cargo.toml + src/lib.rs + test cases)
2. Frontend file structure and main component code
3. Deployment script
4. Testing instructions (local + testnet)
```

---

## 🏆 DAO with Voting

### Complete DAO dApp with Frontend
```
Create a comprehensive DAO dApp on NEAR testnet:

1. Smart Contract:
   - Proposal structure: {id, title, description, votes_for, votes_against, status, deadline}
   - create_proposal(title, description): only DAO members can propose
   - vote(proposal_id, vote_bool): for/against, one vote per member
   - execute_proposal(proposal_id): execute if passed (>50% yes, deadline passed)
   - add_member(account_id): only deployer can add
   - get_member_status(account_id): return member detail

2. Frontend:
   - Proposal list (all proposals)
   - Single proposal view: details, voting progress bar, vote buttons
   - Create proposal form (title, description)
   - Member list view
   - Show DAO stats: total members, active proposals, passed proposals

3. Features:
   - Countdown timer for proposal deadline
   - Show user's voting status
   - Real-time updates (poll every 15s)
   - Proposal phases: Active, Passed, Failed, Executed

Requirements:
- near-sdk 5.0, near-contract-standards 5.0
- React Vite with TypeScript or TSX
- Tailwind CSS
- Deploy to testnet

Provide:
1. Contract code (Cargo.toml + src/lib.rs)
2. Test cases (5+ scenarios)
3. Frontend structure with key components
4. Deployment commands
5. Frontend configuration for testnet
```

---

## 🔗 DEX Interface (Testnet)

### Simple DEX Interface with Pool Management
```
Build a complete DEX dApp interface (simplified, working with existing pools):

1. Contract (assume exists): Token A, Token B, Pool Contract
   - Provide swap function signatures to call: swap(token_in, token_out, amount)
   - Provide add_liquidity(token_a_amount, token_b_amount) function
   - Provide get_pool_info() function

2. Frontend:
   - Swap page: input token amount → show expected output, "Swap" button
   - Pool stats: TVL, 24h volume (mock or from API), APY
   - Add liquidity page: deposit both tokens, pool share calculation
   - My positions: pool shares, earned fees

3. Features:
   - Price impact estimation (simple formula)
   - Slippage protection input (0.5%, 1%, 3% presets)
   - Loading states during swap
   - Transaction success/failure messages

Requirements:
- near-api-js 3.x for contract calls
- React Vite with TypeScript
- Mock pool data for now (no real liquidity needed)
- Use testnet NEAR + mock token pool addresses

Provide:
1. Frontend structure with main components
2. Mock data for pools (token addresses, prices, ratios)
3. Swap logic implementation (price calculation)
4. Pool share calculation formulas
5. Deployment and run instructions
```

---

## 📊 Analytics Dashboard

### NEAR Contract Analytics Dashboard
```
Build a contract analytics dashboard dApp for NEAR testnet:

1. Features:
   - Input: Contract account ID (or connect wallet and use its contract)
   - Display: total transactions, unique users, contract balance, transaction history graph
   - User activity: list of top 10 interactors with call counts
   - Method usage: frequency of each method called
   - Time filter: last 24h, 7d, 30d

2. Data Fetching:
   - Use near-api-js to query account, transaction history
   - Use indexer API if available (or simulate)
   - Mock data if real data not available (then mention where to integrate)

3. Frontend:
   - Charts: line graph for transaction volume over time, pie chart for method usage
   - Tables: user activity, recent transactions
   - Filters: time range, method filter

Requirements:
- near-api-js 3.x
- React Vite with TypeScript
- recharts or chart.js for visualizations
- Tailwind CSS
- Deploy to testnet frontend

Provide:
1. Frontend structure + main component code
2. Data fetching logic (RPC calls)
3. Chart component setup
4. Deployment instructions
5. Mock data structure if RPC data unavailable
```

---

## 🎲 Lottery / Raffle dApp

### Safe Raffle Contract + Frontend
```
Create a safe raffle dApp on NEAR testnet:

1. Contract:
   - create_raffle(title, ticket_price, end_timestamp): only organizer can create
   - buy_ticket(raffle_id, number_of_tickets): user buys tickets, stores entries
   - draw_winner(raffle_id): callable after end_timestamp, picks random winner
   - claim_prize(raffle_id): winner claims prize pot
   - Refund mechanism if not enough participants (optional, then mention)
   - Round-based randomness (use simple approach for demo, but comment on better options)

2. Frontend:
   - Raffle list: active raffles with countdown
   - Raffle details: title, ticket price, end time, total tickets, prize pot
   - Buy ticket interface: input quantity, show cost in NEAR
   - Winner announcement modal
   - My tickets view

3. Features:
   - Countdown timer visual
   - Ticket count updates in real-time
   - Show winner after draw (only callable by anyone after deadline)
   - Prize calculation: ticket_price * total_tickets * fee_percent

Requirements:
- near-sdk 5.0 with randomness notes
- React Vite with TypeScript
- Tailwind CSS
- Deploy to testnet

Provide:
1. Contract code (Cargo.toml + src/lib.rs + randomness notes)
2. Test cases (including draw scenario)
3. Frontend structure + main component code
4. Deployment commands
5. Security notes (mention randomization best practices)
```

---

## 📝 Multi-Contract Voting System

### Dual-Contract Governance System
```
Build a voting system with two interacting contracts on NEAR testnet:

1. Token Contract (Mock FT or direct NEAR staking):
   - For simplicity, use direct NEAR staking (deposit NEAR → voting power)
   - get_voting_power(account_id): returns NEAR staked * multiplier

2. Governance Contract:
   - proposeProposal(title, description): only DAO members
   - vote(proposal_id, vote_address, amount): vote with voting power (weighted vote)
   - executeProposal(proposal_id): if passed (>50% voting power, quorum met)
   - getProposalStatus(proposal_id): returns votes_for, votes_against, status

3. Interaction:
   - User deposits NEAR → receives governance tokens (mock representation)
   - Tokens unlock voting power
   - Vote amount = voting power used

4. Frontend:
   - Deposit NEAR → increase voting power
   - Proposal list + create proposal
   - Vote with slider (0 to voting power)
   - Show weighted vs unweighted votes

Requirements:
- near-sdk 5.0, near-api-js 3.x
- React Vite with TypeScript
- Mock token contract or direct staking
- Deploy to testnet

Provide:
1. Contract code (governance stub, optional token stub)
2. Frontend structure + main component
3. Weighted voting logic explanation
4. Test cases
5. Security notes (power centralization risks)
```

---

## ⚙️Tips for Best Results

- **Specify the exact NEAR SDK versions** (e.g., near-sdk 5.0) — APIs change
- **Provide clear assumptions** (what you have installed, what you don't)
- **Ask for testing** — AI generates better tests when explicitly requested
- **Include security notes** — contracts need audit-level considerations
- **Request deployment scripts** — saves time on trial-and-error
- **Ask for troubleshooting sections** — you'll hit edge cases
- **Specify testnet vs mainnet** — never deploy to mainnet accidentally during testing