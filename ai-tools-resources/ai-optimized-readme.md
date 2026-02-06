# How to Build on NEAR with AI

> Accelerate your NEAR development with AI-powered coding assistants like Cursor, Windsurf, and other AI tools.

## Why Use AI for NEAR Development?

AI coding assistants can dramatically speed up your smart contract development by:
- Generating boilerplate code for common patterns
- Suggesting best practices from official docs
- Writing tests and integration scenarios
- Explaining complex contract logic

However, to get the most out of AI tools, you need to guide them properly with context about NEAR's unique architecture and patterns.

## Quick Start: Setup Your AI Tool

### Step 1: Add NEAR Context to Your AI Tool

Copy the appropriate configuration file to your workspace:

- **For Cursor users:** Add `cursor.md` from this repository to `.cursorrules`
- **For Windsurf users:** Add `windsurf.md` to your project root
- **For other AI tools:** Use `integration-guide.md` as a reference

### Step 2: Install Required Tools

Follow the official NEAR quickstart guide to set up your environment:

```bash
# For Rust contracts
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/near/near-cli-rs/releases/latest/download/near-cli-rs-installer.sh | sh
curl --proto '=https' --tlsv1.2 -LsSf https://github.com/near/cargo-near/releases/latest/download/cargo-near-installer.sh | sh

# Create your project
cargo near
```

*Reference: https://docs.near.org/smart-contracts/quickstart*

## Prompt Starters for Common Tasks

### Creating a New Smart Contract

**Good Prompt:**
```
Create a NEAR smart contract with the following requirements:
- Use Rust NEAR SDK 5.x with latest features
- Implement a simple counter with increment/decrement functions
- Use SDK collections (LookupMap for storage)
- Include proper initialization with #[init]
- Add view and change methods appropriately
- Follow NEAR security best practices:
  * Use require! for early validation
  * Enable overflow checks in Cargo.toml
  * Return Promise for cross-contract calls
- Structure the project with:
  * src/lib.rs for contract code
  * tests/test_basics.rs for unit tests
  * Integration tests using workspaces-rs
```

**Bad Prompt:**
```
Write a smart contract that increments a counter.
```

### Adding Security Features

**Good Prompt:**
```
Add security features to this NEAR contract following https://docs.near.org/smart-contracts/security/welcome:

1. Implement owner-only methods using require!(env::predecessor_account_id() == self.owner_id)
2. Add one-yoctoNEAR pattern for critical operations to verify user ownership
3. Protect against reentrancy attacks by updating state before external calls
4. Add storage cost prevention by requiring users to deposit for storage
5. Use log! for important events and debugging

Reference the security checklist: https://docs.near.org/smart-contracts/security/welcome
```

### Writing Tests

**Good Prompt:**
```
Write comprehensive tests for this NEAR contract following https://docs.near.org/smart-contracts/testing/introduction:

Unit Tests (tests/test_basics.rs):
- Test each method individually
- Use #[cfg(test)] module
- Mock env context for state testing
- Test edge cases and error conditions

Integration Tests (tests/integration_tests.rs):
- Use workspaces-rs framework (https://github.com/near/workspaces-rs)
- Deploy contract to sandbox
- Create test accounts
- Test full transaction flows including:
  * Initialization
  * State changes
  * Cross-contract calls
  * Error handling
```

### Optimizing Storage

**Good Prompt:**
```
Optimize this NEAR contract's storage following https://docs.near.org/smart-contracts/anatomy/collections:

1. Replace native collections with SDK collections for data >100 entries
2. Use unique prefixes for all collections (use enums to avoid collisions)
3. Implement pagination for view methods on large collections
4. Add storage deposit mechanism to cover user storage costs
5. Store Account IDs efficiently using base32 encoding (40% reduction)
6. Clear old storage when replacing collections

Current storage cost reference:
- 1 NEAR per 100KB of data
- 4MB limit per contract call
- Follow patterns from https://docs.near.org/smart-contracts/security/storage
```

### Cross-Contract Calls

**Good Prompt:**
```
Implement a cross-contract call pattern following https://docs.near.org/sdk/rust/cross-contract/callbacks:

1. Define external contract trait with #[ext_contract]
2. Make call using Promise API
3. Implement callback function with #[callback] decorator
4. Handle PromiseResult in callback (Success vs Failed)
5. Ensure state is consistent between call and callback (reentrancy protection)
6. Return Promise from the caller method

Example pattern:
- Make external call: Promise::new(contract_id).function_name()
- Then callback: .then(Self::ext(env::current_account_id()).callback_method())
```

### Working with NFTs

**Good Prompt:**
```
Integrate NEAR NFT standard (NEP-171) following https://docs.near.org/primitives/nft:

1. Implement required NEP-171 methods:
   - nft_mint
   - nft_transfer
   - nft_token
   - nft_transfer_call

2. Follow the approval pattern:
   - Store approved accounts per token
   - Require 1 yoctoNEAR for nft_approve to verify ownership
   - Use nft_on_approve callback for marketplace integration

3. Storage management:
   - Implement storage_deposit for users
   - Use minimum deposit per token (1250000000000000000000 yoctoNEAR)
   - Reference: https://docs.near.org/tutorials/fts/registering-accounts

4. Token metadata structure:
   - Store reference to off-chain JSON (IPFS)
   - Include reference_hash (sha256 base64-encoded)
```

## Common Pitfalls and How AI Can Help

### Pitfall 1: Using Wrong Collection Types

**Problem:** Using native collections (Vec, HashMap) for large datasets causes gas issues.

**Solution:**
```
Review this contract and identify all collections. Replace native collections (Vec, HashMap, HashSet) with SDK collections (Vector, UnorderedMap, UnorderedSet) for any collection that might grow beyond 100 entries.

Follow the guidelines from https://docs.near.org/smart-contracts/anatomy/collections:
- Use SDK collections for large data that doesn't need to be accessed together
- Use unique prefixes using enums
- Pay attention to time complexities when choosing collections
```

### Pitfall 2: Forgetting Storage Costs

**Problem:** Contract doesn't charge users for storage, leading to drained funds.

**Solution:**
```
Add storage management following https://docs.near.org/smart-contracts/security/storage:

1. Calculate storage cost for each user operation
2. Require users to deposit NEAR to cover their storage
3. Provide storage_withdrawal mechanism
4. Release locked storage when data is deleted
5. Document storage costs in README

Reference the FT storage standard: https://docs.near.org/tutorials/fts/registering-accounts
```

### Pitfall 3: Reentrancy Vulnerabilities

**Problem:** External calls can re-enter functions before state updates complete.

**Solution:**
```
Audit this contract for reentrancy vulnerabilities following https://docs.near.org/smart-contracts/security/reentrancy:

1. Identify all external calls (Promise API)
2. Ensure state is updated BEFORE making external calls
3. Use callbacks to handle results, not expect intermediate state
4. Never assume no other function will execute between call and callback

Apply the pattern:
- WRONG: Update state → Make call → Rollback on failure callback
- RIGHT: Make call → Update state in success callback
```

### Pitfall 4: Missing Access Control

**Problem:** Anyone can call privileged functions.

**Solution:**
```
Add access control following https://docs.near.org/smart-contracts/anatomy/best-practices:

1. Identify functions that should be restricted:
   - Owner-only: config changes, admin operations
   - User-only: own account modifications
   - Approved-only: specific actions requiring authorization

2. Add validation at the START of each function:
   - require!(env::predecessor_account_id() == self.owner_id, "Owner only")
   - require!(env::attached_deposit() == 1, "Requires 1 yocto for verification")

3. Use one-yocto pattern for critical operations:
   - Ensures user has full access key
   - Reference: https://docs.near.org/smart-contracts/security/one-yocto
```

## Best Practices for AI Collaboration

### 1. Provide Complete Context

Instead of:
```
Fix this bug
```

Use:
```
This NEAR Rust contract has a bug where users can withdraw more than their balance. The issue is in the withdraw function. Here's the current code...

Please fix it following these constraints:
- Use reentrancy-safe patterns
- Update state before external transfers
- Validate amounts before any changes
- Reference: https://docs.near.org/smart-contracts/security/reentrancy
```

### 2. Specify SDK Version and Language

```
Use NEAR SDK 5.x for Rust. Ensure:
- Use #[near(contract_state)] instead of #[near_bindgen]
- Use PanicOnDefault derive macro
- Use require! macro instead of assert! for validation
- Follow patterns from https://docs.near.org/tools/sdk
```

### 3. Include Testing Requirements

```
Generate tests for this contract using:
- Unit tests with #[cfg(test)] module in src/lib.rs
- Integration tests with workspaces-rs in tests/integration_tests.rs
- Test structure from https://docs.near.org/smart-contracts/testing/introduction

Ensure tests cover:
- Happy path scenarios
- Error conditions and edge cases
- Access control enforcement
- Gas optimization checks
```

### 4. Reference Official Documentation

Always include relevant docs.near.org URLs in your prompts. This ensures AI generates code that follows current best practices and avoids deprecated patterns.

Useful references:
- Quickstart: https://docs.near.org/smart-contracts/quickstart
- Best Practices: https://docs.near.org/smart-contracts/anatomy/best-practices
- Security: https://docs.near.org/smart-contracts/security/welcome
- Testing: https://docs.near.org/smart-contracts/testing/introduction
- Collections: https://docs.near.org/smart-contracts/anatomy/collections

## AI Prompt Library

Access our growing collection of tested prompts for common NEAR development tasks.

### Contract Patterns

- [Simple Counter](prompts/contracts/counter.md)
- [Token Contract (FT)](prompts/contracts/fungible-token.md)
- [NFT Contract](prompts/contracts/nft.md)
- [Marketplace](prompts/contracts/marketplace.md)
- [Voting System](prompts/contracts/voting.md)

### Security Enhancements

- [Access Control](prompts/security/access-control.md)
- [Reentrancy Protection](prompts/security/reentrancy.md)
- [Storage Management](prompts/security/storage.md)
- [Input Validation](prompts/security/validation.md)

### Testing Templates

- [Unit Test Template](prompts/testing/unit-test.md)
- [Integration Test Template](prompts/testing/integration-test.md)
- [Fuzzing Tests](prompts/testing/fuzzing.md)

## Getting Help

If you encounter issues with AI-generated code:

1. **Verify against docs.near.org** - Always cross-reference with official documentation
2. **Check the integration guide** - Review `integration-guide.md` for common solutions
3. **Community support** - Join NEAR dev community:
   - Telegram: https://t.me/neardev
   - Discord: https://discord.gg/nearprotocol

## Contributing

Found a pattern that works well with AI? Contribute it to this repository!

1. Create a new prompt file in `prompts/`
2. Follow the naming convention: `category/task-name.md`
3. Include references to official docs
4. Add examples of good vs bad prompts

---

**Remember:** AI is a powerful assistant, but you should always verify generated code against official NEAR documentation and test thoroughly before deploying to mainnet.

*Last updated: February 2026*
*NEAR SDK 5.x compatible*