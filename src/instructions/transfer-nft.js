/**
 * NFT Transfer Instructions (WITHOUT ESCROW - UNSAFE!)
 * This demonstrates direct wallet-to-wallet transfers
 * ⚠️ WARNING: This is NOT safe for real trading!
 */

const { transferV1 } = require('@metaplex-foundation/mpl-core');
const { publicKey } = require('@metaplex-foundation/umi');
const { NFTTransferError, ValidationError } = require('../errors/errors');
const { recordTrade } = require('../state/nft-state');

/**
 * Transfer NFT directly to another wallet
 * ⚠️ NO ESCROW - NO PROTECTION - EDUCATIONAL ONLY
 * 
 * @param {Object} umi - UMI instance
 * @param {Object} signer - Your wallet signer
 * @param {string} assetAddress - NFT to transfer
 * @param {string} recipientAddress - Who receives it
 * @returns {Promise<Object>} Transfer result
 */
async function transferNFTUnsafe(umi, signer, assetAddress, recipientAddress) {
  try {
    console.log('\n🚨 UNSAFE TRANSFER INITIATED 🚨');
    console.log('─────────────────────────────────');
    console.log('⚠️  WARNING: This transfer has NO PROTECTION!');
    console.log('⚠️  You will send the NFT immediately');
    console.log('⚠️  No guarantee you will receive anything back');
    console.log('─────────────────────────────────\n');
    
    // Validate addresses
    if (!assetAddress || !recipientAddress) {
      throw new ValidationError('Must provide asset and recipient addresses');
    }
    
    // Check if trying to send to self
    if (recipientAddress === signer.publicKey.toString()) {
      throw new ValidationError('Cannot transfer to yourself');
    }
    
    console.log(`📦 Transferring NFT: ${assetAddress}`);
    console.log(`👤 To Recipient: ${recipientAddress}`);
    
    // Convert recipient string to PublicKey
    const recipient = publicKey(recipientAddress);
    
    console.log('\n⏳ Sending transfer transaction...');
    
    // Execute the transfer
    const result = await transferV1(umi, {
      asset: publicKey(assetAddress),
      newOwner: recipient,
    }).sendAndConfirm(umi);
    
    console.log('✅ Transfer Complete!');
    console.log(`📜 Transaction Signature: ${result.signature}`);
    console.log(`🔍 View on Explorer:`);
    console.log(`   https://explorer.solana.com/tx/${result.signature}?cluster=devnet`);
    
    // Record the trade
    const tradeData = {
      type: 'UNSAFE_TRANSFER',
      assetAddress: assetAddress,
      from: signer.publicKey.toString(),
      to: recipientAddress,
      signature: result.signature,
      warning: 'NO_ESCROW_PROTECTION'
    };
    
    recordTrade(tradeData);
    
    console.log('\n⚠️  IMPORTANT:');
    console.log('   You just sent an NFT without any guarantee!');
    console.log('   The recipient could keep it without sending anything back.');
    console.log('   This is why we need ESCROW systems!\n');
    console.log('─────────────────────────────────\n');
    
    return tradeData;
    
  } catch (error) {
    console.error('❌ Transfer Failed!');
    throw new NFTTransferError(`Transfer failed: ${error.message}`);
  }
}

/**
 * Verify NFT ownership before transfer
 * @param {Object} asset - NFT asset data
 * @param {string} expectedOwner - Expected owner address
 * @returns {boolean} True if owner matches
 */
function verifyOwnership(asset, expectedOwner) {
  const actualOwner = asset.owner.toString();
  const matches = actualOwner === expectedOwner;
  
  if (!matches) {
    console.log('❌ Ownership verification failed!');
    console.log(`   Expected: ${expectedOwner}`);
    console.log(`   Actual: ${actualOwner}`);
  } else {
    console.log('✅ Ownership verified');
  }
  
  return matches;
}

module.exports = {
  transferNFTUnsafe,
  verifyOwnership
};