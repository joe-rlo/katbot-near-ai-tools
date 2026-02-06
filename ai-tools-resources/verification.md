# NEAR AI Development Verification Checklist

This document provides a checklist for verifying AI-generated NEAR smart contract code against official docs.near.org documentation.

## Overview

All AI-generated code should be cross-verified against current NEAR documentation to ensure:
- API correctness
- Security best practices
- Proper patterns and conventions
- Current SDK versions

## Critical Verification Points

### 1. SDK and API Verification

- [ ] **SDK Version**: Verify the correct SDK version is being used
  - Rust SDK: Check https://docs.near.org/tools/sdk for latest version
  - JavaScript SDK: Check https://docs.near.org/sdk/js for latest version
  - Python SDK: Check https://docs.near.org/sdk/py for latest version
  - Go SDK: Check https://docs.near.org/sdk/go for latest version

- [ ] **Import Statements**: Verify imports are correct for the SDK version
  - Rust: `use near_sdk::*;`
  - JavaScript: `import { NearBindgen, ... } from 'near-sdk-js';`

- [ ] **Macros and Attributes**: Verify correct macro usage
  - Rust: `#[near]`, `#[near(contract_state)]`, `#[init]`
  - JavaScript: `@NearBindgen({})`, `@call`, `@view`

### 2. Contract Structure Verification

- [ ] **File Structure**: Verify project structure follows conventions
  - Reference: https://docs.near.org/smart-contracts/tutorials/basic-contracts
  ```
  contract-rs/
  ├── src/           # Contract source code
  ├── tests/         # Integration/sandbox tests
  ├── Cargo.toml     # Dependencies
  └── README.md
  ```

- [ ] **Contract State**: Verify proper state management
  - Use `#[near(contract_state)]` for main struct (Rust)
  - Use `@NearBindgen({})` for TypeScript
  - Reference: Best practices at https://docs.near.org/smart-contracts/anatomy/best-practices

- [ ] **Initialization**: Verify `#[init]` or constructor is properly defined
  - Reference: https://docs.near.org/smart-contracts/quickstart

### 3. Collections and Storage Verification

- [ ] **Collection Choice**: Verify appropriate collection type
  - Native collections (Array, Map, Set) for small datasets (<100 entries)
  - SDK collections (Vector, UnorderedMap, IterableMap) for larger datasets
  - Reference: https://docs.near.org/smart-contracts/anatomy/collections

- [ ] **Prefixes**: Verify unique prefixes for all collections
  - Use enums for prefix management
  - Prevent prefix collisions
  - Reference: https://docs.near.org/smart-contracts/anatomy/collections#instantiation

- [ ] **Storage Costs**: Verify storage cost considerations
  - Current cost: ~1 NEAR per 100KB
  - Reference: https://docs.near.org/smart-contracts/anatomy/collections#storage-management
  - Security: https://docs.near.org/smart-contracts/security/storage

- [ ] **Pagination**: Verify pagination for large collections
  - Use `skip()` and `take()` for iterators
  - Reference: https://docs.near.org/smart-contracts/anatomy/collections#pagination

### 4. Security Verification

- [ ] **Reentrancy Protection**: Verify state updates before external calls
  - Reference: https://docs.near.org/smart-contracts/security/reentrancy
  - Pattern: Update state before cross-contract calls, not in callbacks

- [ ] **One-Yocto Pattern**: Verify ownership validation when needed
  - Use `assert_one_yocto()` for functions requiring full access key
  - Reference: https://docs.near.org/smart-contracts/security/one-yocto

- [ ] **Input Validation**: Verify early validation of inputs
  - Use `require!` early in functions
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#use-require-early

- [ ] **Overflow Checks**: Verify overflow protection is enabled
  - Add `[profile.release] overflow-checks = true` to Cargo.toml
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#enable-overflow-checks

- [ ] **Panic Handling**: Verify proper panic usage
  - Use `env::panic_str()` for contract panics
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#stdpanic-vs-envpanic

- [ ] **Access Control**: Verify proper permission checks
  - Check `env::predecessor_account_id()` for caller identity
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices

### 5. Cross-Contract Call Verification

- [ ] **Promise Handling**: Verify promises are returned properly
  - Return Promise objects for cross-contract calls
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#return-promise

- [ ] **Callback Safety**: Verify callbacks are safe from reentrancy
  - State should not be exploitable between call and callback
  - Reference: https://docs.near.org/smart-contracts/security/reentrancy

- [ ] **Error Handling**: Verify proper error handling in callbacks
  - Handle PromiseResult correctly
  - Reference: Cross-contract call documentation

### 6. Testing Verification

- [ ] **Unit Tests**: Verify unit tests are included
  - Test individual methods
  - Reference: https://docs.near.org/smart-contracts/testing/unit-test

- [ ] **Integration Tests**: Verify sandbox testing is included
  - Use workspaces for integration testing
  - Reference: https://docs.near.org/sdk/rust/testing/integration-tests
  - Or JavaScript version: https://docs.near.org/sdk/js/testing/integration-tests

- [ ] **Test Coverage**: Verify critical paths are tested
  - Happy path and edge cases
  - Error conditions

### 7. Gas Optimization Verification

- [ ] **Gas Efficiency**: Verify gas-efficient patterns
  - Use SDK collections for large data
  - Validate early to fail fast
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#use-require-early

- [ ] **Logging**: Verify minimal logging in production code
  - Use `log!` for debugging
  - Reference: https://docs.near.org/smart-contracts/anatomy/best-practices#use-log

### 8. Deployment Verification

- [ ] **Build Commands**: Verify correct build commands
  - Rust: `cargo near build` or `cargo near build non-reproducible-wasm`
  - JavaScript: `near-sdk-js build src/contract.ts build/output.wasm`
  - Reference: https://docs.near.org/smart-contracts/quickstart

- [ ] **Deployment Commands**: Verify correct deployment pattern
  - `near deploy <account> <wasm-file>`
  - Reference: https://docs.near.org/smart-contracts/quickstart

- [ ] **Initialization**: Verify contract initialization
  - Call init function after deployment
  - Reference: https://docs.near.org/smart-contracts/quickstart

## Known Breaking Changes and Deprecations

### SDK Version Changes

**Check current versions at: https://docs.near.org/tools/sdk**

#### Rust SDK
- Version 5.x: Current stable version
- Version 4.x: Still supported but deprecated
- Breaking changes typically involve:
  - Macro syntax updates
  - Serialization attribute changes
  - Collection API updates

#### JavaScript SDK
- near-sdk-js: Active development
- AssemblyScript: Legacy (not recommended for new projects)
- Breaking changes typically involve:
  - Decorator syntax changes
  - Build tool updates

#### Python SDK
- near-sdk-py: Active development
- Version 0.7.x: Current stable
- Check for changes in Context API

### Known Deprecated Patterns

1. **Deprecated: AssemblyScript for smart contracts**
   - Use TypeScript/JavaScript with near-sdk-js instead
   - Reference: https://docs.near.org/blog/sdks-unified

2. **Deprecated: Old Sandbox Tools**
   - Use `near-workspaces` for testing
   - Reference: https://docs.near.org/sdk/rust/testing/integration-tests

3. **Deprecated: Manual Storage Management**
   - Use SDK collections instead
   - Reference: https://docs.near.org/smart-contracts/anatomy/collections

## Documentation URLs for Quick Reference

### Core Documentation
- **SDK Overview**: https://docs.near.org/tools/sdk
- **Quickstart**: https://docs.near.org/smart-contracts/quickstart
- **Anatomy of a Contract**: https://docs.near.org/smart-contracts/anatomy
- **Basic Examples**: https://docs.near.org/smart-contracts/tutorials/basic-contracts

### Security
- **Security Overview**: https://docs.near.org/smart-contracts/security/welcome
- **Reentrancy**: https://docs.near.org/smart-contracts/security/reentrancy
- **One Yocto Pattern**: https://docs.near.org/smart-contracts/security/one-yocto
- **Storage Security**: https://docs.near.org/smart-contracts/security/storage

### Best Practices
- **Best Practices**: https://docs.near.org/smart-contracts/anatomy/best-practices
- **Collections**: https://docs.near.org/smart-contracts/anatomy/collections
- **Serialization**: https://docs.near.org/smart-contracts/anatomy/serialization

### Testing
- **Testing Overview**: https://docs.near.org/smart-contracts/testing/introduction
- **Unit Testing**: https://docs.near.org/smart-contracts/testing/unit-test
- **Integration Tests (Rust)**: https://docs.near.org/sdk/rust/testing/integration-tests
- **Integration Tests (JS)**: https://docs.near.org/sdk/js/testing/integration-tests

### Tools
- **NEAR CLI**: https://docs.near.org/tools/near-cli
- **cargo-near**: https://docs.near.org/smart-contracts/quickstart (build commands)
- **near-sdk-js CLI**: https://docs.near.org/sdk/js/cli/
- **near-api-js**: https://docs.near.org/tools/near-api-js/quick-reference

## Common AI Generation Issues to Check

### Issue 1: Outdated Import Paths
**Symptom**: Imports use old module paths
**Check**: Verify current import structure in official docs
**Fix**: Update imports to match current SDK

### Issue 2: Missing Security Patterns
**Symptom**: No one-yocto checks, no reentrancy protection
**Check**: Review security section of docs
**Fix**: Add appropriate security measures

### Issue 3: Incorrect Collection Usage
**Symptom**: Using native collections for large datasets
**Check**: Verify collection choice against collections doc
**Fix**: Switch to SDK collections if needed

### Issue 4: Outdated Macro Syntax
**Symptom**: Using old `#[near_bindgen]` or similar
**Check**: Verify current macro syntax
**Fix**: Update to `#[near]` or current syntax

### Issue 5: Missing Initialization
**Symptom**: Contract has no `#[init]` function
**Check**: Verify contract needs initialization
**Fix**: Add proper initialization if needed

### Issue 6: Incorrect Promise Handling
**Symptom**: Not returning promises from cross-contract calls
**Check**: Review best practices documentation
**Fix**: Ensure promises are returned properly

## Verification Workflow

1. **Initial Review**
   - Check imports and SDK versions
   - Verify file structure
   - Review security patterns

2. **Deep Verification**
   - Cross-reference each function with documentation
   - Verify collection usage
   - Check error handling

3. **Testing Verification**
   - Ensure tests exist and follow patterns
   - Verify test coverage

4. **Final Check**
   - Review all documentation URLs mentioned
   - Confirm no deprecated patterns
   - Verify build and deployment commands

## Automated Verification Suggestions

Consider adding automated checks for:
- Correct imports and macros
- Security pattern presence
- Collection type appropriateness
- Test coverage metrics
- Documentation URL references

## Version-Specific Notes

### Current as of: 2026-02-05

**Stable Versions**:
- Rust SDK: 5.x
- near-sdk-js: Latest
- near-sdk-py: 0.7.x
- cargo-near: 0.16.x
- near-cli-rs: 0.22.x

**Always check**: https://docs.near.org/tools/sdk for latest versions

---

**Last Updated**: 2026-02-05
**Maintained by**: NEAR AI Development Tools
**Questions**: Refer to official documentation or NEAR community channels