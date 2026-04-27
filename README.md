# Blockchain Lottery

An open-source, security-focused on-chain betting/lottery contract built with Solidity + Hardhat.

## Features

- Users join with variable ETH stake amounts (`placeBet`).
- Admin closes betting and settles winners (`closeBetting`, `drawAndDistribute`).
- Automatic prize distribution by configurable winner weights.
- Reentrancy protection (`ReentrancyGuard`) and overflow safety (Solidity `^0.8.x`).
- Full event coverage for indexing, monitoring, and audits.
- Test suite covering core flow, permissions, validation, and reentrancy behavior.

## Architecture

- `contracts/BlockchainLottery.sol`: Main lottery contract.
- `contracts/mocks/ReentrantDrawAttacker.sol`: Test-only malicious receiver.
- `test/BlockchainLottery.test.ts`: Security and behavior tests.
- `scripts/deploy.ts`: Deployment script with env-driven config.

## Security Model

- **Admin trust assumption**: Admin selects winners and weights.
- **Reentrancy defense**: External value transfers happen inside `nonReentrant` flow.
- **Checks-Effects-Interactions**: Contract marks `settled = true` before payouts.
- **Input hardening**:
  - No zero addresses / zero weights
  - Equal-length winner/weight arrays
  - Duplicate winner rejection
  - Non-empty winner list
- **Overflow safety**: Native checked arithmetic in Solidity 0.8+.

## Events

- `BetPlaced(user, amount, userTotalStake, poolTotal)`
- `BettingClosed(timestamp)`
- `WinnersDrawn(winners, weights, totalPool)`
- `PrizePaid(winner, amount)`
- `DistributionCompleted(distributedTotal)`

## Quick Start

```bash
npm install
npm run compile
npm run test
```

## Useful Scripts

- `npm run compile`: Compile contracts.
- `npm run test`: Run test suite.
- `npm run coverage`: Generate coverage report.
- `npm run gas`: Run tests with gas report.
- `npm run deploy:localhost`: Deploy to local node.
- `npm run deploy:sepolia`: Deploy to Sepolia.

## Deployment

1. Copy env template:

   ```bash
   cp .env.example .env
   ```

2. Fill at least:
   - `PRIVATE_KEY`
   - `SEPOLIA_RPC_URL`
   - `ADMIN_ADDRESS` (optional; defaults to deployer)
   - `MIN_BET_ETH` (optional; defaults to `0.01`)

3. Deploy:

   ```bash
   npm run deploy:sepolia
   ```

## Contract Flow Example

1. Users call `placeBet()` with ETH.
2. Admin calls `closeBetting()`.
3. Admin calls `drawAndDistribute(winners, weights)`.
4. Contract calculates weighted payouts and transfers ETH automatically.
5. Settlement is final; repeated draw/distribution is blocked.

## Threats and Limitations

- Winner selection is not trustless in this version (admin-controlled draw).
- For trust minimization, future upgrade can integrate Chainlink VRF or commit-reveal.
- Very large winner arrays increase gas costs; batching/pull-payments can be added later.

## License

MIT
# blockchain-lottery
