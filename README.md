# NFT Trading System - Educational Implementation

A minimal NFT minting and peer-to-peer trading system built on Solana to demonstrate the security limitations of direct wallet-to-wallet transfers without escrow mechanisms.

## ⚠️ Warning

**This system intentionally lacks escrow protection.** It is designed for educational purposes to demonstrate why escrow systems are critical in NFT marketplaces. Do not use this code for production applications.

## Overview

This project implements:
- NFT minting using Metaplex Core
- Direct wallet-to-wallet transfers (unsafe)
- Basic state tracking
- Transaction monitoring

The system intentionally exposes security vulnerabilities to facilitate learning about blockchain trust mechanisms and the necessity of escrow systems.

## Project Structure
```
nft-trading-system/
├── src/
│   ├── errors/
│   │   └── errors.js              # Custom error definitions
│   ├── lib/
│   │   ├── connection.js          # Solana RPC connection setup
│   │   └── umi-setup.js           # Metaplex UMI configuration
│   ├── instructions/
│   │   ├── mint-nft.js            # NFT creation logic
│   │   └── transfer-nft.js        # Unsafe direct transfer
│   ├── state/
│   │   └── nft-state.js           # Local state management
│   └── index.js                   # Main application entry point
├── package.json
└── README.md
```

## Prerequisites

- Node.js 18+
- Solana CLI 1.18+
- Solana wallet with devnet SOL
- Docker (optional, for containerized development)

## Installation
```bash
# Clone or navigate to project directory
cd task\ 03/nft-trading-system

# Install dependencies
npm install

# Configure Solana for devnet
solana config set --url devnet

# Get test SOL
solana airdrop 2
```

## Configuration

Update `src/index.js` with your wallet path:
```javascript
const WALLET_PATH = '/root/.config/solana/id.json';
```

Or use environment variable:
```bash
export SOLANA_WALLET_PATH=/path/to/your/wallet.json
```

## Usage

### Start the application
```bash
npm start
```

### Menu Options

**1. Mint New NFT**
- Create a new NFT on Solana devnet
- Provide name and metadata URI
- Receives transaction signature and NFT address

**2. Transfer NFT (Unsafe)**
- Send NFT to another wallet address
- No escrow protection
- Immediate and irreversible

**3. View NFT Collection**
- List all minted and received NFTs
- Display addresses and metadata

**4. Check NFT Details**
- Query blockchain for NFT information
- Verify current ownership

**5. View State**
- Display local state statistics
- Show transaction history

## Key Components

### Error Handling
Custom error classes for different failure scenarios:
- `NFTMintingError` - Minting failures
- `NFTTransferError` - Transfer failures  
- `WalletError` - Wallet configuration issues
- `ValidationError` - Input validation failures

### State Management
Local JSON file tracking:
- Minted NFTs
- Received NFTs  
- Trade history
- Timestamps

### Connection Management
- Solana web3.js RPC connection
- Metaplex UMI framework setup
- Automatic network configuration

## Security Limitations (By Design)

This implementation demonstrates the following vulnerabilities:

1. **No Escrow**: Assets transferred immediately without guarantee of reciprocation
2. **No Verification**: No proof of agreement or trade terms
3. **No Reversal**: Transactions cannot be undone once confirmed
4. **No Dispute Resolution**: No mechanism for handling conflicts
5. **Trust Required**: System relies entirely on counterparty honesty

These limitations are intentional to illustrate why production systems require escrow mechanisms.

## Testing

Verify code syntax:
```bash
node -c src/index.js
node -c src/lib/connection.js
node -c src/instructions/mint-nft.js
```

Run application:
```bash
npm start
```

Test NFT minting:
1. Select option 1
2. Enter NFT name and URI
3. Verify transaction on Solana Explorer

## Environment

- **Network**: Solana Devnet
- **Token Standard**: Metaplex Core
- **Programming Language**: JavaScript (Node.js)
- **Blockchain SDK**: @solana/web3.js
- **NFT Framework**: @metaplex-foundation/mpl-core

## Dependencies
```json
{
  "@solana/web3.js": "^1.87.6",
  "@metaplex-foundation/mpl-core": "^1.1.1",
  "@metaplex-foundation/umi": "^0.9.2",
  "@metaplex-foundation/umi-bundle-defaults": "^0.9.2"
}
```

## Development

### Local Development
```bash
# Install dependencies
npm install

# Start development
npm start
```

## Transaction Flow

### Minting
1. Generate unique NFT address
2. Create metadata structure
3. Submit transaction to blockchain
4. Wait for confirmation
5. Record in local state

### Transferring
1. Verify NFT ownership
2. Validate recipient address
3. Create transfer instruction
4. Sign and send transaction
5. Update local state

## Common Issues

**"Insufficient funds"**
```bash
solana airdrop 2
```

**"Wallet not found"**
```bash
solana config get  # Check keypair path
```

**"Program not found"**
- Ensure using devnet (mainnet lacks test programs)
```bash
solana config set --url devnet
```

**"Transaction timeout"**
- Devnet can be slow, wait 30-60 seconds
- Retry transaction

## Learning Objectives

This project demonstrates:
- Basic NFT operations on Solana
- Metaplex Core protocol usage
- Direct blockchain interactions
- Security implications of trustless systems
- Necessity of escrow mechanisms

## Educational Analysis

See `ANALYSIS.md` for detailed discussion of:
- Trust problems in direct trading
- Attack vectors and vulnerabilities
- Escrow system design
- Marketplace architecture
- Comparison with production systems

## Future Enhancements (Not Implemented)

To make this production-ready, implement:
- Escrow smart contract
- Multi-signature transactions
- Dispute resolution mechanism
- Reputation system
- Automated royalty distribution
- Gas optimization
- Comprehensive testing suite

## License

MIT - Educational purposes only

## Disclaimer

This code is provided for educational purposes. It intentionally lacks security features necessary for production use. Do not use this code to handle real assets or in any production environment.

## Contributing

This is an educational project. Contributions should maintain the intentional security limitations to preserve learning objectives.

## Resources

- [Solana Documentation](https://docs.solana.com)
- [Metaplex Documentation](https://developers.metaplex.com)
- [Solana Cookbook](https://solanacookbook.com)
- [Web3.js Documentation](https://solana-labs.github.io/solana-web3.js)

## Support

For issues or questions:
1. Check Solana devnet status
2. Verify wallet configuration
3. Review transaction logs
4. Consult Solana documentation

---

**Built for educational purposes to demonstrate blockchain security concepts.**
