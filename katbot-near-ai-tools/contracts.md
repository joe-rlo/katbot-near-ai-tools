# Contract Prompts

Smart contract development prompts for NEAR.

---

## 📜 Basic Structure

### NEAR Contract Setup
```
Write a NEAR smart contract in Rust that implements a simple counter with:
- increment(): increments the counter
- decrement(): decrements the counter
- get_count(): returns the current counter value
- reset(): resets counter to zero

Requirements:
- Use near-sdk 5.0.0
- Include proper panic messages for invalid operations
- Add #[near] macro to all public methods
- Include a test module with 3 test cases
```

---

## 💰 Fungible Tokens

### NEP-141 FT Contract
```
Create a NEP-141 fungible token contract on NEAR with:
- Token name: "MyToken", symbol: "MTK", decimals: 18
- Initial supply of 1,000,000 tokens minted to the deployer
- Standard methods: ft_transfer, ft_transfer_call, ft_total_supply, ft_balance_of
- Mint function: only owner can mint new tokens
- Burn function: allow users to burn their own tokens

Requirements:
- Use near-contract-standards 5.0.0
- Include event emission for transfers, mints, and burns
- Add comprehensive documentation to each method
- Include 5 unit tests covering basic operations
```

---

## 🎨 NFTs

### NEP-171 NFT Contract
```
Build an NEP-171 non-fungible token contract on NEAR with:
- Approval management for transfer rights
- Metadata support (including royalty)
- Enumeration functions (tokens per owner, total supply)
- Mint function allowing minter to specify owner and metadata

Requirements:
- Use near-contract-standards 5.0.0
- Implement NEP-177 for metadata standards
- Use 10% royalty structure hardcoded (store as basis points)
- Add test that mints an NFT, approves an operator, and transfers via operator
```

---

## 🔐 Multi-Sig

### 2-of-3 Multi-Signature Wallet
```
Implement a multi-signature wallet contract on NEAR with:
- 3 signers (specify addresses in tests)
- 2-of-3 approval requirement
- Function to propose a transaction (method call with args)
- Function to approve a proposed transaction
- Function to execute once threshold is reached
- Time-based expiry for proposals (24 hours)

Requirements:
- Store proposals in a LookupMap
- Track which signers have approved each proposal
- Prevent duplicate approvals
- Prevent execution before threshold reached
- Include after proposal expiry cleanup option
- Add 6 unit tests covering all paths
```

---

## 🎮 Gaming

### Simple Game State Contract
```
Create a game state contract for a turn-based game with:
- Player registration (account ID with initial score of 0)
- submit_move(): accept a move with signature and update game state
- get_leaderboard(): return top 5 players by score
- Game state stored as generic serde_json::Value

Requirements:
- Use near-sdk 5.0.0
- Store players in UnorderedMap
- Basic replay protection: prevent same move hash twice
- Include example move structure in comments
- Add 4 unit tests
```

---

## 🏆 DAO

### Simple Voting DAO
```
Implement a DAO contract with:
- Proposal structure: description, vote deadline, passed flag, executed flag
- create_proposal(): staking-based or token-holding based voting
- vote(): cast yes/no vote (record voter, prevent double-voting)
- execute_proposal(): run code if votes pass threshold
- Deposit function for funding proposals

Requirements:
- Define voting power (could be simple 1 vote = 1 NEAR staked)
- 50% + 1 vote threshold
- Only deployer can execute approved proposals
- Add proposal expiry check
- Include panic messages for invalid operations
- Add 5 unit tests
```

---

## ⚡ Factory Pattern

### Contract Factory
```
Build a factory contract that can deploy child contracts with:
- deploy_child(contract_bytes, salt): deploys new contract instance
- get_child_address(salt): compute deterministic address without deploying
- upgrade_child(child_id, new_code): upgrade existing child contract

Requirements:
- Use near-sdk 5.0.0 with Promise-based deployment
- Store child addresses in LookupMap
- Only factory deployer can call deploy_child and upgrade_child
- Include tests showing:
  - Deploy child and verify address
  - Cannot deploy same child twice
  - Upgrade child successfully
```

---

## 📊 Oracle

### Simple Oracle Contract
```
Create a price oracle contract with:
- update_price(asset, price, timestamp): only authorized relayer can call
- get_price(asset): returns latest price or 0 if no data
- get_price_timestamp(asset): returns when price was last updated

Requirements:
- Store prices in LookupMap<AssetId, (Price, Timestamp)>
- Price staleness check: reject prices older than 1 hour
- Only 3 authorized relayer addresses
- Event emission for price updates
- Add 4 unit tests including staleness rejection
```

---

## 🔗 Cross-Contract Calls

### DEX Swap Contract
```
Build a simple DEX swap contract that:
- Registers token pairs (token_a, token_b)
- swap(token_in, token_out, amount): sells token_in for token_out via pool
- add_liquidity(token, amount): user adds liquidity to a pool
- Simple AMM math: constant product formula (x * y = k)

Requirements:
- Use Promise API for cross-contract calls to token contracts
- Assume tokens implement ft_transfer_call NEP-141
- Return swapped amount to user via callback
- Include slippage protection (min_amount_out parameter)
- Add comments for each step of the swap logic
- Create 3 integration tests
```

---

## 🧪 Upgradeable

### Self-Upgradeable Contract
```
Implement a self-upgradeable contract with:
- upgrade(new_code_hash): authorize and upgrade contract code
- defer_upgrade(new_code_hash): stage upgrade but require second confirm
- cancel_upgrade(): cancel staged upgrade

Requirements:
- Only contract deployer can call upgrade methods
- Implement 2-step upgrade process (stage then confirm)
- Store staged upgrade hash in contract state
- Include migration callback logic
- Add 4 tests verifying upgrade flow and security checks
```

---

## Tips for Best Results

- **Specify the exact near-sdk version** (e.g., 5.0.0) — APIs change
- **Ask for specific test coverage** — better generated tests
- **Include security requirements** — AI won't add these by default
- **Request event emission** — makes contracts observable
- **Ask for documentation** — generates maintainable code