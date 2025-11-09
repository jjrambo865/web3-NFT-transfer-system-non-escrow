const { createConnection, checkBalance } = require('./lib/connection');
const { setupUmi } = require('./lib/umi-setup');
const { mintNFT, fetchNFT } = require('./instructions/mint-nft');
const { transferNFTUnsafe, verifyOwnership } = require('./instructions/transfer-nft');
const { initializeState, displayState, getAllNFTs } = require('./state/nft-state');
const { PublicKey } = require('@solana/web3.js');
const { publicKey } = require('@metaplex-foundation/umi');
const readline = require('readline');

// Path to your wallet (keypair) file
const WALLET_PATH = '/root/.config/solana/id.json';

// Create readline interface for user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// question function
function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer);
    });
  });
}

// main menu
async function showMenu() {
  console.log('\n╔════════════════════════════════════╗');
  console.log('║   NFT TRADING SYSTEM (UNSAFE)      ║');
  console.log('╚════════════════════════════════════╝');
  console.log('1. Mint New NFT');
  console.log('2. Transfer NFT (NO ESCROW!)');
  console.log('3. View My NFTs');
  console.log('4. Check NFT Details');
  console.log('5. View State');
  console.log('6. Exit');
  console.log('─────────────────────────────────────');
  
  const choice = await question('Choose an option (1-6): ');
  return choice.trim();
}

// handle minting
async function handleMinting(umi, signer) {
  console.log('\n🎨 Mint New NFT');
  console.log('─────────────────────────────────────');
  
  const name = await question('Enter NFT name: ');
  const uri = await question('Enter metadata URI (or press enter for example): ');
  
  const metadata = {
    name: name.trim() || 'My Cool NFT',
    uri: uri.trim() || 'https://arweave.net/example-metadata'
  };
  
  await mintNFT(umi, signer, metadata);
}

// handle transfer
async function handleTransfer(umi, signer) {
  console.log('\n🚨 Transfer NFT (UNSAFE - NO ESCROW)');
  console.log('─────────────────────────────────────');
  
  // Show owned NFTs
  const nfts = getAllNFTs();
  if (nfts.length === 0) {
    console.log('❌ You have no NFTs to transfer!');
    console.log('   Mint an NFT first (option 1)\n');
    return;
  }
  
  console.log('\nYour NFTs:');
  nfts.forEach((nft, idx) => {
    console.log(`${idx + 1}. ${nft.name} - ${nft.address}`);
  });
  
  const assetAddress = await question('\nEnter NFT address to transfer: ');
  const recipientAddress = await question('Enter recipient wallet address: ');
  
  // Confirm
  const confirm = await question('\n⚠️  Are you SURE? This is UNSAFE! (yes/no): ');
  
  if (confirm.toLowerCase() === 'yes') {
    await transferNFTUnsafe(umi, signer, assetAddress.trim(), recipientAddress.trim());
  } else {
    console.log('❌ Transfer cancelled');
  }
}

// view NFTs
async function viewNFTs() {
  console.log('\n📦 Your NFT Collection');
  console.log('─────────────────────────────────────');
  
  const nfts = getAllNFTs();
  
  if (nfts.length === 0) {
    console.log('📭 No NFTs found. Mint one first!\n');
    return;
  }
  
  nfts.forEach((nft, idx) => {
    console.log(`\nNFT #${idx + 1}:`);
    console.log(`  Name: ${nft.name}`);
    console.log(`  Address: ${nft.address}`);
    console.log(`  Owner: ${nft.owner}`);
    if (nft.mintedAt) {
      console.log(`  Minted: ${nft.mintedAt}`);
    }
    if (nft.receivedAt) {
      console.log(`  Received: ${nft.receivedAt}`);
    }
  });
  console.log('');
}

// check NFT details from blockchain
async function checkNFTDetails(umi) {
  console.log('\n🔍 Check NFT Details');
  console.log('─────────────────────────────────────');
  
  const address = await question('Enter NFT address: ');
  
  try {
    await fetchNFT(umi, publicKey(address.trim()));
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
  }
}

// main function
async function main() {
  try {
    console.log('\n🚀 Starting NFT Trading System...\n');
    
    initializeState();
    
    const connection = createConnection();
    const { umi, signer } = await setupUmi(WALLET_PATH);
    
    const pubKey = new PublicKey(signer.publicKey.toString());
    await checkBalance(connection, pubKey);
    
    let running = true;
    while (running) {
      const choice = await showMenu();
      
      switch (choice) {
        case '1':
          await handleMinting(umi, signer);
          break;
        case '2':
          await handleTransfer(umi, signer);
          break;
        case '3':
          await viewNFTs();
          break;
        case '4':
          await checkNFTDetails(umi);
          break;
        case '5':
          displayState();
          break;
        case '6':
          console.log('\n👋 Goodbye!\n');
          running = false;
          break;
        default:
          console.log('❌ Invalid choice. Try again.');
      }
    }
    
    rl.close();
    
  } catch (error) {
    console.error('\n❌ Application Error:');
    console.error(error.message);
    console.error('\nStack trace:', error.stack);
    rl.close();
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };