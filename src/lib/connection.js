const { Connection, clusterApiUrl } = require('@solana/web3.js');
const { WalletError } = require('../errors/errors');

/**
 * Creates a connection to Solana devnet
 * @returns {Connection} Solana connection object
 */
function createConnection() {
  try {
    console.log('🔗 Connecting to Solana devnet...');
    
    const connection = new Connection(
      clusterApiUrl('devnet'),
      'confirmed'
    );
    
    console.log('✅ Successfully connected to Solana devnet');
    return connection;
  } catch (error) {
    throw new WalletError(`Failed to connect to Solana: ${error.message}`);
  }
}

/**
 * Check if wallet has enough SOL for transactions
 * @param {Connection} connection - Solana connection
 * @param {PublicKey} publicKey - Wallet public key
 * @returns {Promise<number>} Balance in SOL
 */
async function checkBalance(connection, publicKey) {
  try {
    const balance = await connection.getBalance(publicKey);
    const solBalance = balance / 1000000000;
    
    console.log(`💰 Wallet Balance: ${solBalance} SOL`);
    
    if (solBalance < 0.1) {
      console.warn('⚠️  Low balance! You might need more SOL');
      console.log('   Run: solana airdrop 2 --url devnet');
    }
    
    return solBalance;
  } catch (error) {
    throw new WalletError(`Failed to check balance: ${error.message}`);
  }
}

module.exports = {
  createConnection,
  checkBalance
};