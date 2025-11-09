const { createV1, fetchAssetV1 } = require('@metaplex-foundation/mpl-core');
const { NFTMintingError } = require('../errors/errors');
const { createAssetSigner } = require('../lib/umi-setup');
const { addMintedNFT } = require('../state/nft-state');

/**
 * Mint a new NFT
 * @param {Object} umi - UMI instance
 * @param {Object} signer - Wallet signer
 * @param {Object} metadata - NFT metadata (name, uri)
 * @returns {Promise<Object>} Minted NFT data
 */
async function mintNFT(umi, signer, metadata) {
  try {
    console.log('\n🎨 Starting NFT Minting Process...');
    console.log('─────────────────────────────────');
    
    // Validate metadata
    if (!metadata.name || !metadata.uri) {
      throw new NFTMintingError('NFT must have a name and URI');
    }
    
    console.log(`📝 NFT Name: ${metadata.name}`);
    console.log(`🔗 Metadata URI: ${metadata.uri}`);
    
    // Generate unique address
    const asset = createAssetSigner(umi);
    console.log(`🆔 NFT Address: ${asset.publicKey}`);
    
    // Create the NFT on-chain
    console.log('\n⏳ Sending transaction to blockchain...');
    
    const result = await createV1(umi, {
      asset,
      name: metadata.name,
      uri: metadata.uri,
      owner: signer.publicKey, // You own this NFT
    }).sendAndConfirm(umi);
    
    console.log('✅ NFT Minted Successfully!');
    console.log(`📜 Transaction Signature: ${result.signature}`);
    console.log(`🔍 View on Solana Explorer:`);
    console.log(`   https://explorer.solana.com/address/${asset.publicKey}?cluster=devnet`);
    
    // Save to state
    const nftData = {
      address: asset.publicKey.toString(),
      name: metadata.name,
      uri: metadata.uri,
      owner: signer.publicKey.toString(),
      signature: result.signature
    };
    
    addMintedNFT(nftData);
    
    console.log('─────────────────────────────────\n');
    return nftData;
    
  } catch (error) {
    console.error('❌ Minting Failed!');
    throw new NFTMintingError(`Failed to mint NFT: ${error.message}`);
  }
}

/**
 * Fetch NFT details from blockchain
 * @param {Object} umi - UMI instance
 * @param {string} assetAddress - NFT address
 * @returns {Promise<Object>} NFT data
 */
async function fetchNFT(umi, assetAddress) {
  try {
    console.log(`🔍 Fetching NFT: ${assetAddress}`);
    
    const asset = await fetchAssetV1(umi, assetAddress);
    
    console.log('✅ NFT Found:');
    console.log(`   Name: ${asset.name}`);
    console.log(`   Owner: ${asset.owner}`);
    console.log(`   URI: ${asset.uri}`);
    
    return asset;
  } catch (error) {
    throw new NFTMintingError(`Failed to fetch NFT: ${error.message}`);
  }
}

module.exports = {
  mintNFT,
  fetchNFT
};