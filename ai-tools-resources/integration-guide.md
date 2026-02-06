# NEAR AI Tools Integration Guide

**Version:** 1.0.0  
**Last Updated:** 2026-02-05  
**For:** Cursor & Windsurf IDEs

---

## Table of Contents

1. [Quick Start Setup](#quick-start-setup)
2. [NEAR-Specific Configuration](#near-specific-configuration)
3. [Prompt Patterns That Work](#prompt-patterns-that-work)
4. [Common Pitfalls & Solutions](#common-pitfalls--solutions)
5. [Good vs Bad Prompts](#good-vs-bad-prompts)
6. [Advanced Workflows](#advanced-workflows)

---

## Quick Start Setup

### Prerequisites

Before setting up AI tools, install the NEAR development environment:

```bash
# Install Rust (for production contracts)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown

# Install NEAR CLI
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/near/near-cli-rs/releases/latest/download/near-cli-rs-installer.sh | sh

# Install cargo-near
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/near/cargo-near/releases/latest/download/cargo-near-installer.sh | sh
```

**Reference:** [Your First Smart Contract - Prerequisites](https://docs.near.org/smart-contracts/quickstart#prerequisites)

### Cursor Setup

1. **Enable .cursorrules**: Place `cursor.md` in your project root

2. **Configure AI Model Settings:**
   - Model: GPT-4 or Claude 3.5 Sonnet for best results
   - Temperature: 0.2-0.4 (lower for code, higher for creativity)
   - Max tokens: 4000-8000 for complex contract interactions

3. **Workspace Context Rules:**
   ```
   Use .cursorrules file for NEAR-specific guidelines
   Include docs.near.org references in responses
   Prioritize security patterns
   Write tests alongside contract code
   ```

### Windsurf Setup

1. **Enable .windsurfconfig**: Place `windsurf.md` in your project root

2. **Cascade Context Configuration:**
   ```yaml
   context:
     - path: "src/**/*"
       description: "NEAR smart contract source code"
     - path: "tests/**/*"
       description: "NEAR contract tests (unit and integration)"
     - path: "Cargo.toml"
       description: "Rust dependencies and build configuration"
   ```

3. **Model Preferences:**
   - Use Claude 3.5 Sonnet for refactoring
   - Use GPT-4 for initial code generation
   - Enable "Auto-apply fixes" with review

---

## NEAR-Specific Configuration

### Project Structure Expectation

AI tools should expect this directory structure:

```
my-near-project/
├── src/                    # Contract source code
│   └── lib.rs             # Main contract file
├── tests/                  # Sandbox integration tests
│   └── test_basics.rs     # Workspaces tests
├── Cargo.toml             # Dependencies
├── rust-toolchain.toml    # Rust version lock
└── README.md              # Documentation
```

**Reference:** [Hello Contract Structure](https://docs.near.org/smart-contracts/quickstart?code-tabs=py)

### Language Selection Guidelines

When prompting, always specify your target language:

- **Rust** - Production contracts, mature tooling, best performance
- **JavaScript** - Quick prototypes, learning, experiments
- **Python** - AI/data applications
- **Go** - If already a Go developer

**Reference:** [Language Selection](https://docs.near.org/smart-contracts/quickstart#which-language-should-i-choose)

---

## Prompt Patterns That Work

### Pattern 1: Contract Generation with State

**Good:**
```
Create a Rust NEAR smart contract for a simple counter with the following:

State:
- Counter value stored in contract state
- Only owner can increment counter

Functions:
- get_counter() - view method returning current count
- increment() - call method to increment by 1
- reset_counter() - call method to reset to 0 (owner only)

Requirements:
- Use near_sdk 5.x
- Use LookupMap for storage
- Add #[near(contract_state)] on struct
- Include proper error handling with require!
- Write unit tests for all functions
- Use 1 yoctoNEAR pattern for owner verification

Include test assertions for:
- Initial state (should be 0)
- Increment works correctly
- Reset only works for owner
- View methods don't require payment
```

**Why it works:**
- Specifies exact state structure
- Lists all functions with parameters
- Includes security requirements
- Asks for tests upfront
- References NEAR-specific patterns

### Pattern 2: Cross-Contract Call with Callback

**Good:**
```
Add a cross-contract call to my Rust NEAR contract that:

1. Calls ext_fungible_token::ft_transfer to send tokens
2. Uses a callback to handle the transfer result
3. Updates contract state ONLY after successful callback

Security requirements:
- Prevent reentrancy attacks
- Don't leave contract in exploitable state between call and callback
- Use PromiseResult to check result

Callback pattern:
- Check if transfer succeeded before updating balances
- Rollback changes if transfer fails

Reference: NEAR reentrancy attack prevention guide
```

**Why it works:**
- Explicitly mentions reentrancy prevention
- References official docs
- Specifies callback requirements
- Mentions state consistency

### Pattern 3: Collection Usage

**Good:**
```
Refactor my contract to use NEAR SDK collections instead of native types:

Current state uses:
- HashMap for user balances
- Vec for transaction history

Convert to:
- UnorderedMap for user balances (prefix: "b")
- Vector for transaction history (prefix: "tx")

Requirements:
- Use unique prefixes for each collection
- Implement pagination for transaction history
- Add get_transactions(from_index, limit) method
- Remove old storage when replacing data
- Update tests to work with new collections

Reference: https://docs.near.org/smart-contracts/anatomy/collections
```

**Why it works:**
- Specifies exact collection types
- Includes prefix requirements
- Asks for pagination (best practice)
- Mentions storage cleanup
- Provides direct doc reference

### Pattern 4: Security Hardening

**Good:**
```
Review my NEAR contract for security vulnerabilities and apply fixes:

Check for:
1. Reentrancy attacks in cross-contract calls
2. Unprotected owner-only functions
3. Storage cost attacks (million small deposits)
4. Integer overflows
5. Missing input validation
6. Callback safety

Apply fixes using:
- 1 yoctoNEAR pattern for sensitive functions
- Early validation with require!
- Update state before external calls
- Storage deposit requirements for data storage
- env::assert_one_yocto() where appropriate

Report:
1. All vulnerabilities found
2. Fix applied for each
3. Test cases added to verify fixes
Reference: https://docs.near.org/smart-contracts/security/welcome
```

**Why it works:**
- Comprehensive security checklist
- References official security docs
- Specifies exact patterns to use
- Requests test coverage

### Pattern 5: Testing Setup

**Good:**
```
Set up comprehensive testing for my NEAR contract:

Unit tests (in src/tests/ or separate module):
- Test each function in isolation
- Use near_sdk::test_env::setup() for testing environment
- Test edge cases (empty inputs, max values)
- Test error conditions

Integration tests (in tests/ directory):
- Use near_workspaces framework
- Create test accounts: worker.dev_create_account()
- Deploy contract to sandbox
- Test full user flows
- Test cross-contract interactions

Test requirements:
- Both Rust and JavaScript contract variants tested
- Test happy paths AND failure cases
- Include gas cost assertions
- Test view methods don't require gas
- Test state persistence across calls

Commands needed:
- cargo near test (Rust)
- near-sdk-js build + ava (JavaScript)

Reference: https://docs.near.org/sdk/rust/testing/integration-tests
```

**Why it works:**
- Separates unit vs integration tests
- Specifies testing framework
- Lists test categories to cover
- Includes build commands
- References official testing docs

---

## Common Pitfalls & Solutions

### Pitfall 1: Using Native Collections for Large Data

**Problem:**
```
Using HashMap<String, u64> for thousands of user balances
```

**Issue:** All data loads into memory on every function call, causing high gas costs

**Solution Prompt:**
```
Replace my HashMap storage with UnorderedMap from near_sdk::store with prefix "b".

Requirements:
- Keep same data access patterns
- Add pagination for get_all_users(limit, offset)
- Update all tests to work with UnorderedMap
- Clear old HashMap storage on migration

Explain why this change is necessary based on:
https://docs.near.org/smart-contracts/anatomy/collections
```

### Pitfall 2: Missing 1 YoctoNEAR Protection

**Problem:**
```
pub fn claim_reward(&mut self) {
    // Anyone can call this and claim rewards
}
```

**Issue:** Function keys can be stolen without full access key verification

**Solution Prompt:**
```
Add 1 yoctoNEAR protection to my claim_reward function.

Implementation:
- Add env::assert_one_yocto() at function start
- Explain why this prevents key theft
- Update function documentation
- Add test that validates 1 yocto requirement

Reference: https://docs.near.org/smart-contracts/security/one-yocto
```

### Pitfall 3: Reentrancy Vulnerability

**Problem:**
```
pub fn deposit(&mut self, amount: u64) {
    self.balances[caller()] += amount;
    external_contract.transfer(amount); // Callback might fail or reenter
}
```

**Issue:** State updated before external call, vulnerable to reentrancy

**Solution Prompt:**
```
Fix the reentrancy vulnerability in my deposit function.

Correct pattern:
1. Make cross-contract call FIRST
2. Only update contract state in callback after verifying success
3. Don't leave state exploitable between call and callback

Show:
- The vulnerable code (what to fix)
- The secure code with callback
- Test that catches the vulnerability

Reference: https://docs.near.org/smart-contracts/security/reentrancy
```

### Pitfall 4: Storage Cost Attack

**Problem:**
```
Users can store unlimited data for free
```

**Issue:** Attackers can drain contract balance by storing data

**Solution Prompt:**
```
Add storage cost protection to my contract.

Requirements:
- Require users to deposits NEAR for storage
- Calculate storage cost before accepting data
- Return storage deposit when data is deleted
- Prevent million small deposits attack

Implement using:
- Minimum deposit thresholds
- Storage balance tracking per user
- Refund mechanism

Reference: https://docs.near.org/smart-contracts/security/storage
```

### Pitfall 5: Wrong Collection Prefix

**Problem:**
```
let users = UnorderedMap::new(b"u");
let admins = UnorderedMap::new(b"u"); // Same prefix!
```

**Issue:** Storage collision, data corruption

**Solution Prompt:**
```
Fix collection prefixes in my contract to prevent storage collision.

Requirements:
- All collections must have unique prefixes
- Use enums for type-safe prefixes
- Document prefix assignments

Pattern:
enum Prefix {
    Users,
    Admins,
    Transactions,
}

impl Prefix {
    pub fn as_bytes(&self) -> &[u8] {
        match self {
            Prefix::Users => b"u",
            Prefix::Admins => b"a",
            Prefix::Transactions => b"tx",
        }
    }
}
```

### Pitfall 6: Missing PanicOnDefault

**Problem:**
```
#[near(contract_state)]
pub struct Contract {
    value: u64,
}
```

**Issue:** Contract can be initialized without calling new(), leaving state invalid

**Solution Prompt:**
```
Add PanicOnDefault derive to my Contract struct.

Change:
From:
#[near(contract_state)]
pub struct Contract {

To:
#[near(contract_state)]
#[derive(PanicOnDefault)]
pub struct Contract {

Add test:
#[test]
#[should_panic]
fn test_default_panics() {
    let _ = Contract::default();
}

Explain why this prevents uninitialized contracts.
```

### Pitfall 7: Not Returning Promise from Cross-Contract Calls

**Problem:**
```
pub fn transfer(&mut self, to: AccountId, amount: u64) {
    Promise::new(to).transfer(amount); // Promise not returned
}
```

**Issue:** Caller can't wait for result, success status is lost

**Solution Prompt:**
```
Update all cross-contract call functions to return Promise.

Example:
pub fn transfer(&mut self, to: AccountId, amount: u64) -> Promise {
    Promise::new(to).transfer(amount)
}

Update all callers to:
- Await the Promise result
- Handle failures
- Check tx_outcome.is_success()

Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#return-promise
```

---

## Good vs Bad Prompts Examples

### Example 1: Simple Contract

❌ **Bad:**
```
Make me a NEAR smart contract for a voting system.
```

**Problems:**
- No language specified
- No state structure defined
- No security requirements
- No testing request
- Too vague

✅ **Good:**
```
Create a Rust NEAR smart contract for a voting system with:

State:
- Proposal: { title: String, vote_count: u64, status: VotingStatus }
- VotingStatus enum: Active, Closed
- All proposals stored in UnorderedMap (prefix: "p")

Functions:
- create_proposal(title: String) - View-only
- vote(proposal_id: u64) - Requires 1 yoctoNEAR
- close_proposal(proposal_id: u64) - Owner only
- get_proposal(proposal_id: u64) - View method

Security:
- Use 1 yoctoNEAR pattern for voting
- Owner-only functions using env::predecessor_account_id() == owner
- Early validation with require!

Requirements:
- Use near_sdk 5.x
- Write unit tests for all functions
- Include get_all_proposals() with pagination

Reference NEAR best practices guide.
```

### Example 2: Adding Features

❌ **Bad:**
```
Add NFT support to my contract.
```

**Problems:**
- No specification of what NFT features
- No integration details
- No state structure implications
- No testing request

✅ **Good:**
```
Add NEP-171 NFT standard support to my Rust contract using near-contract-standards.

Requirements:
- Implement standard NFT methods: nft_mint, nft_token, nft_transfer
- Store NFT metadata using UnorderedMap (prefix: "n")
- Add token by owner LookupMap (prefix: "t")
- Include metadata: title, description, media, reference, reference_hash

State additions:
- token_metadata_by_id: UnorderedMap<TokenId, TokenMetadata>
- tokens_per_owner: LookupMap<AccountId, UnorderedSet<TokenId>>

Functions to implement:
- nft_mint(token_id, metadata, receiver_id) - Owner only
- nft_token(token_id) - View method
- nft_transfer(receiver_id, token_id, approval_id, memo)
- nft_tokens_for_owner(account_id, from_index, limit)

Security:
- Owner-only minting
- Validate token ownership before transfer
- Update both maps on transfer

Tests needed:
- Minting works correctly
- Transfers update both owner and token maps
- View methods don't require gas
- Tokens can't be stolen

Reference NEAR NFT standard docs.
```

### Example 3: Debugging

❌ **Bad:**
```
My contract is broken. Fix it.
```

**Problems:**
- No error messages
- No code provided
- No context about what it's supposed to do
- No recent changes mentioned

✅ **Good:**
```
Help me debug my NEAR contract error:

Error when calling deposit():
"Runtime error: Account not enough balance to cover storage"

My deposit function:
```rust
pub fn deposit(&mut self) {
    let amount = env::attached_deposit();
    self.balances[env::predecessor_account_id()] += amount;
}
```

My contract state:
```rust
#[near(contract_state)]
pub struct Contract {
    balances: LookupMap<AccountId, u128>,
}

impl Contract {
    #[init]
    pub fn new() -> Self {
        Self {
            balances: LookupMap::new(b"b"),
        }
    }
}
```

Context:
- This is a new contract deployed with 10 NEAR
- First user trying to deposit with 1 NEAR attached
- Using near-sdk 5.x

What I need:
1. Explain the storage cost issue
2. Show how to implement storage deposit handling
3. Provide updated code
4. Add relevant tests

Reference: https://docs.near.org/smart-contracts/security/storage
```

### Example 4: Refactoring

❌ **Bad:**
```
Refactor my contract to be better.
```

**Problems:**
- No specific improvements requested
- No current code shared
- No goals defined
- "Better" is subjective

✅ **Good:**
```
Refactor my NEAR contract to improve gas efficiency and code organization.

Current issues:
1. Loading entire user list (1000+ entries) for every function call
2. Duplicate validation logic in multiple functions
3. No error messages, just generic panics
4. Tests mixed in with contract code

Refactoring goals:

Gas optimization:
- Replace Vec<HashMap> with UnorderedMap (prefix: "u")
- Add pagination for get_all_users(limit, offset)
- Only load data when needed

Code organization:
- Extract validation to private _validate_* methods
- Add error types with proper messages
- Move tests to tests/ directory
- Add comments explaining storage patterns

Changes needed:

1. State refactor:
   From:
   pub struct Contract {
       users: Vec<User>,
   }
   
   To:
   pub struct Contract {
       users: UnorderedMap<AccountId, User>,
   }

2. Validation refactor:
   Add:
   fn _validate_user_id(&self, account_id: &AccountId) {
       require!(
           account_id.len() <= 64,
           "Account ID too long"
       );
   }

3. Error handling:
   Add:
   #[derive(PartialEq, Eq)]
   pub enum ContractError {
       InvalidAccountId,
       InsufficientBalance,
       Unauthorized,
   }

4. Test structure:
   - Move unit tests to src/lib.rs tests module
   - Add integration tests in tests/ directory
   - Use near_workspaces for integration tests

Provide:
- Refactored code with comments explaining changes
- Before/after gas cost comparison
- All updated tests
- Migration guide if needed

Reference: https://docs.near.org/smart-contracts/anatomy/best-practices
```

### Example 5: Cross-Language Porting

❌ **Bad:**
```
Convert my JavaScript contract to Rust.
```

**Problems:**
- No JavaScript code provided
- No specific requirements for conversion
- No mention of keeping same interface
- No testing approach specified

✅ **Good:**
```
Port my JavaScript NEAR contract to Rust while maintaining identical API.

Current JavaScript contract:
```javascript
import { NearBindgen, call, view, initialize, near } from 'near-sdk-js';

@NearBindgen({})
class Contract {
  greeting = "Hello";
  Owner: string;

  @initialize()
  init({ owner }) {
    this.Owner = owner;
  }

  @view()
  get_greeting() {
    return this.greeting;
  }

  @call({})
  set_greeting({ greeting }) {
    near.assertPredecessorAccountEquals(this.Owner);
    this.greeting = greeting;
  }
}
```

Requirements:
- Exact same function signatures and behavior
- Same storage layout (if possible)
- All JavaScript tests must pass in Rust
- Maintain 1 yoctoNEAR security pattern
- Use near_sdk 5.x

Rust implementation should:

1. State structure:
   ```rust
   #[near(contract_state)]
   #[derive(PanicOnDefault)]
   pub struct Contract {
       greeting: String,
       owner_id: AccountId,
   }
   ```

2. Functions:
   - new(owner_id: AccountId) - Initialize
   - get_greeting(&self) -> String - View
   - set_greeting(&mut self, greeting: String) - Call with owner check

3. Security:
   - Use require! for owner validation
   - Add 1 yoctoNEAR assertion pattern if needed

4. Tests:
   - Port all JavaScript tests to Rust
   - Add integration tests using workspaces
   - Test view methods don't require gas

Provide:
- Complete Rust contract code
- Comparison of test results (JS vs Rust)
- Any behavioral differences discovered
- Recommendations for further Rust-specific optimizations

Reference docs:
- https://docs.near.org/tools/sdk
- https://docs.near.org/smart-contracts/anatomy/collections
```

---

## Advanced Workflows

### Workflow 1: Iterative Contract Development

**Setup phase:**
```
We're building a DeFi staking contract in Rust.

Phase 1: Basic structure and state
- Create Contract struct with staking pools LookupMap (prefix: "p")
- Add Pool struct: { total_staked: u128, reward_index: u128 }
- Implement new() initialization function
- Write basic tests

Phase 2: Stake function
- Add stake(account_id, amount) with validation
- Update pool storage BEFORE cross-contract call
- Refund previous user's stake
- Add callback for NEP-141 ft_transfer call
- Reentrancy protection

Phase 3: Unstake function
- Add unstake(account_id, amount) 
- Check sufficient stake
- Time-lock period check
- Refund staked tokens
- Calculate rewards

Phase 4: Rewards distribution
- Add update_rewards() callable by anyone
- Calculate based on staking duration
- Prevent gaming (minimum stake time)

For each phase:
1. Generate contract code with tests
2. Document NEAR-specific patterns used
3. Note any gas optimization opportunities
4. Reference relevant docs.near.org pages
```

Then prompt phase by phase, allowing iteration and refinement.

### Workflow 2: Test-Driven Development

**First prompt:**
```
I want to build a NEAR contract TDD style.

Contract: Simple escrow for NFTs
Language: Rust

Start by writing tests that cover:
1. Creating escrow with NFT deposit
2. Buyer confirming (with payment)
3. Seller releasing NFT after payment
4. Refunding escrow if buyer doesn't confirm within timeout
5. Only buyer/seller can call their respective functions
6. View methods work without gas

Write comprehensive tests first using workspaces framework.
Include edge cases and failure scenarios.
Make tests fail first (as they should).

Then I'll ask you to implement the contract to make tests pass.

Reference: https://docs.near.org/sdk/rust/testing/integration-tests
```

**Second prompt (after tests written):**
```
Great! Now implement the Contract struct and functions to make all tests pass.

Requirements:
- Use UnorderedMap for escrows (prefix: "e")
- Use LogicTime for timeout handling
- Implement 1 yoctoNEAR pattern for confirm/release
- Use Promise for cross-contract NFT calls
- Add reentrancy protection

Document which test corresponds to which code section.
```

### Workflow 3: Migration Guide

**Prompt:**
```
My contract is deployed and has existing state. I need to update it with breaking changes.

Current contract (v1):
- State: balances: LookupMap<AccountId, u128>
- Functions: deposit, withdraw, get_balance

New contract (v2) needs:
- State: add last_deposit: LookupMap<AccountId, u64> (timestamp)
- New functions: get_last_deposit(account_id)
- Changed: deposit now records timestamp
- Breaking: state layout changes

Create:
1. Migration function migrate() that:
   - Reads old state balances
   - Initializes new state structure
   - Maps old balances to new balances
   - Sets last_deposit to 0 for existing users
   - Returns storage deposit to caller

2. Deployment steps:
   - Deploy new contract code
   - Call migrate()
   - Verify migration succeeded
   - Delete old contract storage

3. Rollback plan:
   - How to revert if migration fails
   - Backup strategy

4. Tests:
   - Test migration preserves balances
   - Test new functionality works after migration
   - Test migration is idempotent

Reference NEAR state management and storage best practices.
```

### Workflow 4: Gas Optimization

**Prompt:**
```
Analyze my NEAR contract for gas optimization opportunities.

Contract code:
[Paste your contract]

Analysis needed:

1. Storage patterns:
   - Identify all collections used
   - Check for native collections that should be SDK collections
   - Identify unnecessary data storage
   - Check for duplicate storage

2. Computation:
   - Identify expensive operations
   - Check for unnecessary loops
   - Find repeated computations that can be cached
   - Identify cross-contract call opportunities

3. Recommendations:
   - Specific code changes with before/after
   - Estimated gas savings for each change
   - Priority ranking (max impact first)
   - Any breaking changes required

4. Testing:
   - Add gas cost assertions
   - Benchmark before/after
   - Ensure functionality unchanged

Use NEAR gas optimization best practices:
- Early validation with require!
- Lazy loading with SDK collections
- Efficient serialization
- Minimize logged data

Reference: https://docs.near.org/protocol/gas
```

### Workflow 5: Security Audit Preparation

**Prompt:**
```
Prepare my NEAR contract for a security audit.

Contract: [Paste or describe]

Generate:

1. Security checklist verification:
   - Reentrancy protection (docs: https://docs.near.org/smart-contracts/security/reentrancy)
   - 1 yoctoNEAR pattern validation (docs: https://docs.near.org/smart-contracts/security/one-yocto)
   - Storage cost attack prevention (docs: https://docs.near.org/smart-contracts/security/storage)
   - Integer overflow checks enabled
   - Callback safety verified
   - Input validation in all public functions

2. Attack vector analysis:
   - Identify potential attack surfaces
   - Document existing mitigations
   - Flag areas needing improvement
   - Provide testing strategies for each vector

3. Code review highlights:
   - List all external calls and their safety measures
   - Identify all state mutations and their guards
   - Document access control mechanisms
   - Note any complex logic that needs testing

4. Audit-ready deliverables:
   - Deployment procedure verification
   - Emergency pause mechanism (if applicable)
   - Upgrade mechanism documentation
   - Test coverage report

5. Known pattern matches:
   - Does it follow NEAR best practices?
   - Any deviations from standard patterns?
   - Are deviations justified?

Prioritize findings by severity (Critical, High, Medium, Low).
```

---

## Tips for Best Results

### 1. Always Provide Context
- Include current contract state structure
- Share relevant existing functions
- Specify NEAR SDK version
- Mention target network (testnet/mainnet)

### 2. Reference Official Docs
- Link to specific docs.near.org pages
- Reference patterns by name (e.g., "1 yocto pattern")
- Quote relevant documentation snippets

### 3. Be Specific About Requirements
- Exact function signatures needed
- Security patterns to implement
- Test coverage requirements
- Performance constraints

### 4. Ask for Explanations
- Why is a certain pattern used?
- What are the tradeoffs?
- Are there alternatives?

### 5. Request Testing
- Always ask for tests alongside code
- Specify test frameworks (workspaces, ava)
- Request edge case coverage
- Ask for gas cost assertions

### 6. Iterate Gradually
- Build in phases
- Review each phase before proceeding
- Iterate on security concerns
- Test frequently

### 7. Document Decisions
- Track reasoning behind design choices
- Document tradeoffs made
- Note alternatives considered
- Record version-specific decisions

---

## Resources

### Official NEAR Documentation
- **Quickstart:** https://docs.near.org/smart-contracts/quickstart
- **SDK Reference:** https://docs.near.org/tools/sdk
- **Security:** https://docs.near.org/smart-contracts/security/welcome
- **Best Practices:** https://docs.near.org/smart-contracts/anatomy/best-practices
- **Collections:** https://docs.near.org/smart-contracts/anatomy/collections
- **Testing:** https://docs.near.org/sdk/rust/testing/integration-tests

### AI Tool Documentation
- **Cursor:** https://cursor.so/docs
- **Windsurf:** https://windsurf.ai/docs

### Community
- **NEAR Dev Telegram:** https://t.me/neardev
- **NEAR Discord:** https://discord.gg/nearprotocol

---

## Troubleshooting

### AI generates outdated code
- Specify exact SDK version
- Reference recent docs.near.org changes
- Ask for version-specific code

### AI ignores NEAR patterns
- Explicitly mention pattern names
- Link to docs.near.org examples
- Provide code examples of correct patterns

### Generated code doesn't compile
- Ask for complete dependencies (Cargo.toml)
- Request rust-toolchain.toml if needed
- Verify Cargo.toml matches contract code

### Tests fail
- Share error messages
- Provide test logs
- Ask for debugging steps

---

**Generated based on docs.near.org as of 2026-02-05**  
**Last verified:** 2026-02-05