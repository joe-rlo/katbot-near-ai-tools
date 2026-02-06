// NEAR Intents Swap - 1Click API Integration
const API_BASE = 'https://1click.chaindefuser.com/v0';

// Global state
let supportedTokens = [];
let currentQuote = null;
let currentDepositAddress = null;

// DOM Elements
const chainSelect = document.getElementById('chain');
const tokenSelect = document.getElementById('token');
const destinationChainSelect = document.getElementById('destinationChain');
const destinationTokenSelect = document.getElementById('destinationToken');
const amountInput = document.getElementById('amount');
const walletInput = document.getElementById('wallet');
const getQuoteBtn = document.getElementById('getQuote');
const executeSwapBtn = document.getElementById('executeSwap');
const swapStatus = document.getElementById('swapStatus');

// Common tokens for immediate use (fallback)
const COMMON_TOKENS = {
  'Near': {
    'wrap.near': { symbol: 'NEAR', name: 'Wrapped NEAR', decimals: 24, assetId: 'nep141:wrap.near' },
    'usdt.near': { symbol: 'USDT', name: 'Tether USD', decimals: 6, assetId: 'nep141:usdt.near' },
  },
  'Ethereum': {
    'native': { symbol: 'ETH', name: 'Ethereum', decimals: 18, assetId: 'native' },
  },
  'Arbitrum': {
    'arb-0x912ce59144191c1204e64559fe8253a0e49e6548.omft.near': { symbol: 'ARB', name: 'Arbitrum', decimals: 18, assetId: 'nep141:arb-0x912ce59144191c1204e64559fe8253a0e49e6548.omft.near' },
  },
  'Solana': {
    'Native': { symbol: 'SOL', name: 'Solana', decimals: 9, assetId: 'native' },
  },
};

// Helper functions
function formatStatusMessage(message, isError = false) {
  swapStatus.textContent = message;
  swapStatus.className = isError ? 'status error' : 'status';
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1 || 0);
}

function showLoading(isLoading = true) {
  getQuoteBtn.disabled = isLoading;
  executeSwapBtn.disabled = isLoading;
}

function showError(message) {
  formatStatusMessage(message, true);
  showLoading(false);
}

// Fetch supported tokens
async function fetchSupportedTokens() {
  try {
    showLoading(true);
    formatStatusMessage('Fetching tokens...');
    const response = await fetch(`${API_BASE}/tokens`);
    if (!response.ok) throw new Error('Failed to fetch tokens');
    return await response.json();
  } catch (error) {
    console.error('Error fetching tokens:', error);
    formatStatusMessage('Using fallback token list', true);
    return null;
  } finally {
    showLoading(false);
  }
}

// Populate chain select
function populateChainSelects() {
  const chains = Object.keys(COMMON_TOKENS);
  chains.forEach(chain => {
    const option = document.createElement('option');
    option.value = chain;
    option.textContent = capitalize(chain);
    chainSelect.appendChild(option);

    const destOption = document.createElement('option');
    destOption.value = chain;
    destOption.textContent = capitalize(chain);
    destinationChainSelect.appendChild(destOption);
  });
}

// Update tokens for selected chain
function updateTokensForChain(chain, selectElement) {
  selectElement.innerHTML = '';
  const tokens = COMMON_TOKENS[chain] || {};
  Object.entries(tokens).forEach(([key, token]) => {
    const option = document.createElement('option');
    option.value = token.assetId;
    option.textContent = `${token.symbol} - ${token.name}`;
    option.dataset.decimals = token.decimals;
    selectElement.appendChild(option);
  });
}

// Parse amount to base units
function parseTokenAmount(amount, decimals) {
  const value = parseFloat(amount);
  if (isNaN(value)) throw new Error('Invalid amount');
  const baseValue = BigInt(Math.floor(value * Math.pow(10, decimals)));
  return baseValue.toString();
}

// Format token amount
function formatTokenAmount(baseAmount, decimals) {
  const value = BigInt(baseAmount);
  const divisor = BigInt(Math.pow(10, decimals));
  const formatted = (Number(value) / Number(divisor)).toFixed(6);
  return formatted.replace(/\.?0+$/, '');
}

// Get quote
async function getQuote(dryRun = true) {
  const amount = amountInput.value.trim();
  const wallet = walletInput.value.trim();
  const originAsset = tokenSelect.value;
  const destinationAsset = destinationTokenSelect.value;

  // Validation
  if (!amount) {
    showError('Please enter an amount');
    return null;
  }
  if (!wallet) {
    showError('Please enter your wallet address');
    return null;
  }

  showLoading(true);
  formatStatusMessage(dryRun ? 'Getting quote (dry run)...' : 'Creating swap...');

  const decimals = parseInt(tokenSelect.options[tokenSelect.selectedIndex].dataset.decimals) || 18;
  const deadline = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  const body = {
    dry: dryRun,
    swapType: 'EXACT_INPUT',
    slippageTolerance: 100,
    originAsset,
    destinationAsset,
    amount: parseTokenAmount(amount, decimals),
    depositType: 'ORIGIN_CHAIN',
    refundTo: wallet,
    refundType: 'ORIGIN_CHAIN',
    recipient: wallet,
    recipientType: 'DESTINATION_CHAIN',
    deadline,
  };

  try {
    const response = await fetch(`${API_BASE}/quote`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    const quote = await response.json();
    
    if (!dryRun) {
      currentQuote = quote;
      currentDepositAddress = quote.depositAddress;
    }

    formatStatusMessage('Quote retrieved successfully');
    showLoading(false);
    return quote;
  } catch (error) {
    showError(`Error: ${error.message}`);
    return null;
  }
}

// Display quote
async function displayQuote() {
  const quote = await getQuote(true);
  if (!quote) return;

  const fromToken = tokenSelect.options[tokenSelect.selectedIndex].text.split(' - ')[0];
  const toToken = destinationTokenSelect.options[destinationTokenSelect.selectedIndex].text.split(' - ')[0];
  const decimals = parseInt(destinationTokenSelect.options[destinationTokenSelect.selectedIndex].dataset.decimals) || 18;
  const amountOut = formatTokenAmount(quote.amountOut, decimals);

  document.getElementById('quoteResult').innerHTML = `
    <div class="quote-card">
      <h3>📊 Quote</h3>
      <p><strong>Swap:</strong> ${amountInput.value} ${fromToken} → ${amountOut} ${toToken}</p>
      <p><strong>Type:</strong> ${quote.swapType || 'EXACT_INPUT'}</p>
      <p><strong>Est. Time:</strong> ${Math.floor((quote.estimatedTimeSeconds || 60) / 60)} min</p>
    </div>
  `;
}

// Execute swap
async function executeSwap() {
  const quote = await getQuote(false);
  if (!quote) return;

  const fromToken = tokenSelect.options[tokenSelect.selectedIndex].text.split(' - ')[0];
  const decimals = parseInt(destinationTokenSelect.options[destinationTokenSelect.selectedIndex].dataset.decimals) || 18;
  const amountOut = formatTokenAmount(quote.amountOut, decimals);
  const expiryMinutes = Math.max(1, Math.floor((new Date(quote.deadline) - new Date()) / 60000));

  document.getElementById('quoteResult').innerHTML = `
    <div class="quote-card success">
      <h3>💰 Deposit Required</h3>
      <p><strong>Send Exactly:</strong> ${amountInput.value} ${fromToken}</p>
      <p><strong>To:</strong> <code style="word-break: break-all;">${quote.depositAddress}</code></p>
      <p><strong>You Receive:</strong> ${amountOut} ${destinationTokenSelect.options[destinationTokenSelect.selectedIndex].text.split(' - ')[0]}</p>
      <p><strong>Expires In:</strong> ${expiryMinutes} min</p>
      ${quote.memo ? `<p><strong>Memo:</strong> <code>${quote.memo}</code></p>` : ''}
      <p style="font-size: 14px; margin-top: 16px; color: #666;">
        💡 Send your tokens to the address above. The swap will execute automatically.
      </p>
      <p style="font-size: 14px; color: #666;">
        🔄 Swapping... Check status below.
      </p>
    </div>
  `;

  startStatusPolling(quote.depositAddress, quote.memo);
}

// Check swap status
async function checkSwapStatus() {
  if (!currentDepositAddress) {
    showError('No active swap');
    return;
  }

  formatStatusMessage('Checking status...');

  const url = `${API_BASE}/status?depositAddress=${encodeURIComponent(currentDepositAddress)}${currentQuote?.memo ? '&depositMemo=' + encodeURIComponent(currentQuote.memo) : ''}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to check status');
    const status = await response.json();
    displaySwapStatus(status);
  } catch (error) {
    showError(`Status error: ${error.message}`);
  }
}

// Display status
function displaySwapStatus(status) {
  const messages = {
    'PENDING_DEPOSIT': '⏳ Waiting for deposit...',
    'KNOWN_DEPOSIT_TX': '✅ Deposit detected',
    'PROCESSING': '🔄 Processing...',
    'SUCCESS': '🎉 Complete!',
    'REFUNDED': '↩️ Refunded',
    'FAILED': '❌ Failed',
  };

  const msg = messages[status.status] || status.status;
  formatStatusMessage(msg);

  document.getElementById('statusResult').innerHTML = `
    <div class="quote-card ${status.status === 'SUCCESS' ? 'success' : 'info'}">
      <p><strong>Status:</strong> ${msg}</p>
      ${status.transaction ? `<p><strong>TX:</strong> <a href="${status.transaction.explorerUrl}" target="_blank">View</a></p>` : ''}
    </div>
  `;

  return status.status;
}

// Poll status
let statusInterval = null;
function startStatusPolling(depositAddress, memo) {
  if (statusInterval) clearInterval(statusInterval);

  statusInterval = setInterval(async () => {
    const url = `${API_BASE}/status?depositAddress=${encodeURIComponent(depositAddress)}${memo ? '&depositMemo=' + encodeURIComponent(memo) : ''}`;
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const status = await response.json();
      const finalState = displaySwapStatus(status);

      if (finalState === 'SUCCESS' || finalState === 'REFUNDED' || finalState === 'FAILED') {
        clearInterval(statusInterval);
        statusInterval = null;
      }
    } catch (e) {
      console.error(e);
    }
  }, 5000);
}

// Initialize
(async () => {
  populateChainSelects();
  updateTokensForChain('Near', tokenSelect);
  updateTokensForChain('Ethereum', destinationTokenSelect);

  chainSelect.addEventListener('change', () => updateTokensForChain(chainSelect.value, tokenSelect));
  destinationChainSelect.addEventListener('change', () => updateTokensForChain(destinationChainSelect.value, destinationTokenSelect));

  getQuoteBtn.addEventListener('click', displayQuote);
  executeSwapBtn.addEventListener('click', executeSwap);

  // Fetch real tokens
  const tokens = await fetchSupportedTokens();
  if (tokens && tokens.length) {
    supportedTokens = tokens;
  }
})();

window.nearIntentsSwap = { getQuote, executeSwap, checkSwapStatus };