# Cursor Rules for NEAR Development

This file contains AI-specific rules and guidelines for generating NEAR smart contracts and dApps. Use this when working with NEAR projects in Cursor.

## Project Structure Conventions

### Rust Projects
```
project-name/
├── src/                    # Contract source code
│   └── lib.rs             # Main contract file
├── tests/                 # Sandbox integration tests
│   └── test_basics.rs
├── Cargo.toml            # Dependencies
├── README.md
└── rust-toolchain.toml   # Rust version specification
```

### JavaScript/TypeScript Projects
```
project-name/
├── src/                   # Contract source code
│   └── contract.ts
├── sandbox-test/          # Sandbox integration tests
│   └── main.ava.ts
├── package.json
├── tsconfig.json
└── README.md
```

**Source:** https://docs.near.org/smart-contracts/quickstart

## File Naming Patterns

- Contract files: `lib.rs` (Rust), `contract.ts` (TypeScript)
- Test files: `test_basics.rs` (Rust), `main.ava.ts` (TypeScript)
- Use snake_case for function names (Rust)
- Use camelCase for function names (JavaScript/TypeScript)
- Collection prefixes: Use enums for type-safe prefix management

**Source:** https://docs.near.org/smart-contracts/anatomy/collections

## Common Imports to Prioritize

### Rust SDK (near-sdk)
```rust
use near_sdk::{
    near, // Main proc macro
    AccountId, // For account identifiers
    Promise, // For async operations and cross-contract calls
    env, // Runtime environment access
    log, // Logging utility
    PanicOnDefault, // Derive macro for preventing uninitialized state
};
use near_sdk::store::{ // SDK collections for persistent storage
    UnorderedMap, IterableMap, LookupMap,
    UnorderedSet, IterableSet, LookupSet,
    Vector
};
```

### JavaScript SDK
```typescript
import { Near, Account, Contract } from 'near-api-js';
import { functionCall } from 'near-api-js/lib/transaction';
```

**Source:** https://docs.near.org/tools/sdk

## Best Practices for AI-Generated NEAR Contracts

### 1. Validation Early Pattern
Always validate inputs, permissions, and state at the start of functions:

```rust
#[near]
impl Contract {
    pub fn set_fee(&mut self, new_fee: Fee) {
        // Validate permissions first
        require!(env::predecessor_account_id() == self.owner_id, "Only owner");
        // Validate inputs
        new_fee.assert_valid();
        // Only then proceed with state changes
        self.internal_set_fee(new_fee);
    }
}
```

**Source:** https://docs.near.org/smart-contracts/anatomy/best-practices

### 2. Return Promise Pattern
For methods making cross-contract calls, always return the Promise:

```rust
pub fn withdraw_100(&mut self, receiver_id: AccountId) -> Promise {
    Promise::new(receiver_id).transfer(100)
}
```

This allows callers to wait for results and enables proper error tracking.

**Source:** https://docs.near.org/smart-contracts/anatomy/best-practices

### 3. One YoctoNEAR Pattern
Use 1 yoctoNEAR attached deposits to verify full access key ownership:

```rust
pub fn approve_transfer(&mut self) {
    assert_eq!(
        env::attached_deposit(),
        1,
        "Requires attached deposit of exactly 1 yoctoNEAR"
    );
    // Proceed with operation
}
```

**Source:** https://docs.near.org/smart-contracts/security/one-yocto

### 4. Reentrancy Protection
Always update state BEFORE making cross-contract calls:

```rust
// WRONG - vulnerable to reentrancy
pub fn deposit_and_stake(&mut self) {
    let amount = env::attached_deposit();
    self.balances[sender] += amount;  // Update state
    Promise::new(validator).stake(amount);  // External call
}

// CORRECT - reentrancy safe
pub fn deposit_and_stake(&mut self) -> Promise {
    let amount = env::attached_deposit();
    Promise::new(validator).stake(amount).then(
        Self::ext(env::current_account_id())
            .deposit_callback(env::predecessor_account_id(), amount)
    )
}
```

**Source:** https://docs.near.org/smart-contracts/security/reentrancy

### 5. SDK Collections Usage Rules
- Use native collections (Vec, HashMap) for <100 entries
- Use SDK collections (UnorderedMap, IterableMap) for 100+ entries
- Always initialize with unique prefixes
- Never replace collections without clearing state
- Different prefixes for ALL collections, including nested ones

**Source:** https://docs.near.org/smart-contracts/anatomy/collections

### 6. Storage Management
- Require users to deposit NEAR to cover storage costs
- Release locked storage by deleting data
- Account for ≈1 NEAR per 100KB of storage
- Consider minimum deposits to prevent spam deposits

**Source:** https://docs.near.org/smart-contracts/security/storage

## Security Checklist

Before generating any contract code, verify:

- [ ] Input validation happens at function start
- [ ] Authorization checks before state changes
- [ ] State updated before external calls (reentrancy prevention)
- [ ] Proper collection prefixes for all persistent data
- [ ] Storage deposits required from users
- [ ] One yoctoNEAR pattern for ownership verification where needed
- [ ] Missing overflow checks enabled in Cargo.toml
- [ ] Logging added for debugging and audit trails

**Source:** https://docs.near.org/smart-contracts/security/welcome

## Testing Patterns

### Unit Tests
- Test individual methods in isolation
- Run in memory, not sandbox
- Use language-native test frameworks (cargo test, ava)

### Integration Tests (Sandbox)
- Deploy contract to local sandbox
- Create test accounts
- Test full transaction flows
- Use workspaces framework

**Source:** https://docs.near.org/sdk/rust/testing/integration-tests

### Test Structure
```rust
#[tokio::test]
async fn test_basic_flow() {
    // 1. Setup sandbox
    let worker = workspaces::sandbox().await?;
    // 2. Deploy contract
    let contract = worker.dev_deploy(&wasm_bytes).await?;
    // 3. Create test accounts
    let alice = worker.dev_create_account().await?;
    // 4. Execute actions
    let outcome = alice.call(contract.id(), "set_greeting")
        .args_json(json!({"greeting": "Hello"}))
        .transact()
        .await?;
    // 5. Assert results
    assert!(outcome.is_success());
}
```

## SDK Version Preferences

### Rust SDK
- Use latest stable near-sdk Cargo.toml
- Minimum Rust version: 1.60.0 (check rust-toolchain.toml)
- Enable overflow checks in release profile

### JavaScript SDK
- Use near-sdk-js with TypeScript
- Build to WASM before testing
- Use AVA test framework for integration tests

**Source:** https://docs.near.org/smart-contracts/quickstart

## Common Patterns to Include

### Contract Initialization
```rust
#[near]
impl Contract {
    #[init]
    pub fn new(owner_id: AccountId) -> Self {
        Self {
            owner_id,
            // Initialize state
        }
    }
}
```

### View Methods (read-only)
```rust
pub fn get_value(&self, key: String) -> Option<String> {
    self.data.get(&key)
}
```

### Change Methods (state-modifying)
```rust
pub fn set_value(&mut self, key: String, value: String) {
    self.data.insert(key, value);
}
```

## Prompt Templates for Cursor

### Creating a New Contract
```markdown
Create a NEAR smart contract in [Rust/JavaScript] that:
1. Follows the official project structure
2. Uses SDK collections for persistent storage
3. Implements proper validation patterns
4. Includes both unit and integration tests
5. Follows security best practices

The contract should: [describe functionality]
```

### Adding a New Feature
```markdown
Add a new feature to this NEAR contract:
1. Implement the function with validation first
2. Update state before any external calls
3. Add logging for debugging
4. Include integration tests for the new feature
5. Document the security considerations

Feature: [describe feature]
```

### Refactoring for Security
```markdown
Review this NEAR contract for security issues:
1. Check for reentrancy vulnerabilities
2. Verify storage management
3. Validate authorization patterns
4. Ensure proper error handling
5. Add security improvements where needed

Contract: [paste code]
```

## References to Official Documentation

When in doubt, always reference:
- Smart Contract Quickstart: https://docs.near.org/smart-contracts/quickstart
- Best Practices: https://docs.near.org/smart-contracts/anatomy/best-practices
- Security Guide: https://docs.near.org/smart-contracts/security/welcome
- Collections Usage: https://docs.near.org/smart-contracts/anatomy/collections
- Testing Guide: https://docs.near.org/sdk/rust/testing/integration-tests