const { createUmi } = require('@metaplex-foundation/umi-bundle-defaults');
const { mplCore } = require('@metaplex-foundation/mpl-core');
const { 
  createSignerFromKeypair, 
  signerIdentity,
  generateSigner
} = require('@metaplex-foundation/umi');
const { WalletError } = require('../errors/errors');
const fs = require('fs');

/**
 * Initialize UMI with wallet
 * @param {string} walletPath - Path to wallet keypair file
 * @returns {Promise<Object>} UMI instance and signer
 */
async function setupUmi(walletPath) {
  try {
    console.log('🔧 Setting up Metaplex UMI...');
    
    const umi = createUmi('https://api.devnet.solana.com')
      .use(mplCore());
    
    if (!fs.existsSync(walletPath)) {
      throw new WalletError(`Wallet file not found at: ${walletPath}`);
    }
    
    const walletData = JSON.parse(fs.readFileSync(walletPath, 'utf8'));
    const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(walletData));
    const signer = createSignerFromKeypair(umi, keypair);
    
    umi.use(signerIdentity(signer));
    
    console.log('✅ UMI setup complete');
    console.log(`📍 Wallet Address: ${signer.publicKey}`);
    
    return { umi, signer };
  } catch (error) {
    throw new WalletError(`Failed to setup UMI: ${error.message}`);
  }
}

/**
 * Generate a new random keypair for asset
 * @param {Object} umi - UMI instance
 * @returns {Object} New signer keypair
 */
function createAssetSigner(umi) {
  return generateSigner(umi);
}

module.exports = {
  setupUmi,
  createAssetSigner
};
