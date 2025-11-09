const fs = require('fs');
const path = require('path');

const STATE_FILE = path.join(__dirname, '../../nft-state.json');

function initializeState() {
  if (!fs.existsSync(STATE_FILE)) {
    const emptyState = {
      mintedNFTs: [],
      receivedNFTs: [],
      trades: []
    };
    fs.writeFileSync(STATE_FILE, JSON.stringify(emptyState, null, 2));
    console.log('📝 Initialized NFT state file');
  }
}

/**
 * Read current state
 * @returns {Object} Current NFT state
 */
function readState() {
  try {
    if (!fs.existsSync(STATE_FILE)) {
      initializeState();
    }
    const data = fs.readFileSync(STATE_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading state:', error.message);
    return { mintedNFTs: [], receivedNFTs: [], trades: [] };
  }
}

/**
 * Save state to file
 * @param {Object} state - State to save
 */
function saveState(state) {
  try {
    fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
    console.log('💾 State saved successfully');
  } catch (error) {
    console.error('Error saving state:', error.message);
  }
}

/**
 * Add newly minted NFT to state
 * @param {Object} nftData - NFT information
 */
function addMintedNFT(nftData) {
  const state = readState();
  state.mintedNFTs.push({
    ...nftData,
    mintedAt: new Date().toISOString()
  });
  saveState(state);
  console.log('✅ Added NFT to minted list');
}

/**
 * Add received NFT to state
 * @param {Object} nftData - NFT information
 */
function addReceivedNFT(nftData) {
  const state = readState();
  state.receivedNFTs.push({
    ...nftData,
    receivedAt: new Date().toISOString()
  });
  saveState(state);
  console.log('✅ Added NFT to received list');
}

/**
 * Record a trade
 * @param {Object} tradeData - Trade information
 */
function recordTrade(tradeData) {
  const state = readState();
  state.trades.push({
    ...tradeData,
    tradedAt: new Date().toISOString()
  });
  saveState(state);
  console.log('✅ Trade recorded');
}

/**
 * Get all NFTs (minted + received)
 * @returns {Array} All NFTs
 */
function getAllNFTs() {
  const state = readState();
  return [...state.mintedNFTs, ...state.receivedNFTs];
}

/**
 * Display current state
 */
function displayState() {
  const state = readState();
  console.log('\n📊 Current NFT State:');
  console.log('─────────────────────────────────');
  console.log(`Minted NFTs: ${state.mintedNFTs.length}`);
  console.log(`Received NFTs: ${state.receivedNFTs.length}`);
  console.log(`Total Trades: ${state.trades.length}`);
  console.log('─────────────────────────────────\n');
}

module.exports = {
  initializeState,
  readState,
  saveState,
  addMintedNFT,
  addReceivedNFT,
  recordTrade,
  getAllNFTs,
  displayState
};