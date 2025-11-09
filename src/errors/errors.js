class NFTMintingError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NFTMintingError';
    this.timestamp = new Date().toISOString();
  }
}

class NFTTransferError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NFTTransferError';
    this.timestamp = new Date().toISOString();
  }
}

class WalletError extends Error {
  constructor(message) {
    super(message);
    this.name = 'WalletError';
    this.timestamp = new Date().toISOString();
  }
}

class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ValidationError';
    this.timestamp = new Date().toISOString();
  }
}

module.exports = {
  NFTMintingError,
  NFTTransferError,
  WalletError,
  ValidationError
};