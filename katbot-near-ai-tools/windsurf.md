# Windsurf Configuration for NEAR Development

## NEAR-Specific Context Rules

When using Windsurf for NEAR smart contract development, configure your `.windsurfrules` or context with these NEAR-specific rules:

### Contract Development Context

```yaml
# NEAR Smart Contract Development Rules
- Language: Prefers Rust for production, JavaScript for prototyping
- Target: WebAssembly (wasm32-unknown-unknown)
- Key Concept: Cross-contract calls use Promises and callbacks
- State Model: Storage-based with gas optimization critical
```

### SDK Version Preferences

**Rust SDK:**
- Use current NEAR SDK (check https://docs.near.org/tools/sdk for latest)
- Add wasm32 target: `rustup target add wasm32-unknown-unknown`
- Use `cargo-near` plugin for building: `cargo near build`
- Enable overflow checks in release profile

**JavaScript SDK:**
- Use `near-sdk-js` for contract development
- TypeScript recommended for type safety
- Build with: `near-sdk-js build src/contract.ts build/output.wasm`

### Project Structure Awareness

Windsurf should understand NEAR project structure:

```
project/
├── src/               # Contract source code
│   ├── lib.rs        # Main contract file (Rust)
│   └── contract.ts   # Main contract file (JS)
├── tests/            # Integration/workspaces tests
│   └── tests.rs      # Sandbox tests (Rust)
├── Cargo.toml        # Rust dependencies
├── package.json      # JS dependencies
└── README.md
```

Referenced from: https://docs.near.org/smart-contracts/quickstart

## Import Priorities

### Common Rust Imports

```rust
use near_sdk::store::{UnorderedMap, LookupMap, Vector, UnorderedSet};
use near_sdk::{near, env, AccountId, Promise, PanicOnDefault};
use near_sdk::json_types::{U64, U128, I64, I128};
```

### Common JavaScript Imports

```typescript
import { NearBindgen, near, call, view, initialize, UnorderedMap } from 'near-sdk-js';
```

Referenced from: https://docs.near.org/smart-contracts/anatomy/best-practices

## Collection Usage Rules

Windsurf should enforce collection usage patterns:

- **Native collections** (Array, Map, Set): Use for <100 entries total
- **SDK collections** (IterableMap, Vector, etc.): Use for larger datasets
- **Always** use unique prefixes for SDK collections
- **Never** share prefixes between collections

Referenced from: https://docs.near.org/smart-contracts/anatomy/collections

## Security Patterns to Enforce

### 1. Early Validation
- Always validate inputs, context, and state before actions
- Use `require!` macro in Rust (SDK 4.0+)
- Use `assert!` for older SDK versions or when debug info is needed

Referenced from: https://docs.near.org/smart-contracts/anatomy/best-practices

### 2. Reentrancy Protection
- Update state before making cross-contract calls
- Never state in exploitable state between call and callback

Referenced from: https://docs.near.org/smart-contracts/security/reentrancy

### 3. One YoctoNEAR Pattern
- Attach exactly 1 yoctoNEAR (1 Ⓝ = 10^24 yoctoNEAR) for owner verification
- Ensures user signs with full access key
- Pattern: `assert_one_yocto()` in JS, custom check in Rust

Referenced from: https://docs.near.org/smart-contracts/security/one-yocto

### 4. Storage Cost Protection
- Always require users to attach deposits for storage they use
- Prevent "million small deposits" attacks
- Release storage balance by deleting unused data

Referenced from: https://docs.near.org/smart-contracts/security/storage

## Testing Conventions

Windsurf should understand NEAR testing approach:

### Workspaces Pattern
- Integration tests use NEAR Workspaces framework
- Tests can run on local sandbox OR testnet
- Create test accounts, deploy contracts, simulate interactions

Referenced from: https://docs.near.org/sdk/rust/testing/integration-tests

### Test Files
- Rust: `tests/` directory with `tests.rs` or similar
- JavaScript: `sandbox-test/` or `tests/` with AVA framework
- Build before testing: `cargo test` or `near-sdk-js build && ava`

Referenced from: https://docs.near.org/smart-contracts/testing/introduction

## Cross-Contract Call Patterns

Windsurf should recognize these patterns:

```rust
// Return Promise to let caller wait for result
pub fn transfer(&mut self, to: AccountId, amount: u128) -> Promise {
    Promise::new(to).transfer(amount)
}
```

Referenced from: https://docs.near.org/smart-contracts/anatomy/best-practices

## Serialization Rules

- Use `#[near(serializers = [json, borsh])]` for structs returned to frontend
- Use `#[serde(crate = "near_sdk::serde")]` when marking serde::Serialize
- SDK re-exports: borsh, base64, bs58, serde, serde_json

Referenced from: https://docs.near.org/smart-contracts/anatomy/best-practices

## Environment Awareness

Windsurf should understand NEAR environment:
- Testnet vs Mainnet accounts
- Network configuration flags
- Account creation: `near create-account <account.testnet> --useFaucet`
- Deploy: `near deploy <account> <wasm-file>`

Referenced from: https://docs.near.org/smart-contracts/quickstart

## Language-Specific Notes

### Rust
- Enable overflow checks: `[profile.release] overflow-checks = true`
- Use enums for collection prefixes (serialized to single byte)
- Use `PanicOnDefault` derive for better error messages
- Compilation to wasm32-unknown-unknown target

### JavaScript
- Use near-sdk-js CLI for building
- TypeScript recommended
- AVA framework for testing
- Build output: `.wasm` file

### Python (if applicable)
- Uses `near_sdk_py`
- Emscripten 4.0.9 required (check docs for current version)
- Similar patterns to Rust/JS

## Gas Optimization Hints

Windsurf should suggest:
- Validate early to save gas on failures
- Use view methods for read-only operations
- Minimize storage usage (costs ~1 Ⓝ per 100kb)
- Delete unused storage to release locked balance

Referenced from: https://docs.near.org/smart-contracts/anatomy/best-practices and https://docs.near.org/smart-contracts/anatomy/collections

## Common Pitfalls to Flag

1. **No overflow checks in release builds** → Add to Cargo.toml
2. **Using same prefix for multiple collections** → Storage collision risk
3. **Not returning Promises from cross-contract calls** → Caller can't wait for result
4. **State changes after external calls** → Reentrancy vulnerability
5. **No storage cost protection** → Vulnerable to deposit spam attacks
6. **Large native collections** → Gas bottleneck, use SDK collections instead

## Quick Start Prompts for Windsurf

When generating NEAR contracts with Windsurf, use these implicit prompts:

1. "Generate a NEAR smart contract with proper security patterns including reentrancy protection and one-yoctoNEAR verification"
2. "Create a contract using NEAR SDK collections for efficient storage"
3. "Add comprehensive tests using NEAR Workspaces framework"
4. "Include proper overflow checks and validation patterns"

## Verification Links

Always cross-reference patterns with:
- https://docs.near.org/smart-contracts/quickstart - Getting started
- https://docs.near.org/tools/sdk - SDK information
- https://docs.near.org/smart-contracts/anatomy/best-practices - Best practices
- https://docs.near.org/smart-contracts/security/welcome - Security guide
- https://docs.near.org/smart-contracts/anatomy/collections - Data structures