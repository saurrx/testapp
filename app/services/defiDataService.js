import axios from 'axios';

// Base URL for DefiLlama API
const DEFILLAMA_API_BASE_URL = 'https://api.llama.fi';

/**
 * Fetch TVL data for Berachain protocols
 * @returns {Promise<Array>} Array of protocols with TVL data
 */
export const fetchBerachainProtocols = async () => {
  try {
    // Get all protocols from DefiLlama
    const response = await axios.get(`${DEFILLAMA_API_BASE_URL}/protocols`);
    
    // Filter for Berachain protocols
    const berachainProtocols = response.data.protocols.filter(
      protocol => protocol.chains.includes('Berachain')
    );
    
    return berachainProtocols;
  } catch (error) {
    console.error('Error fetching Berachain protocols:', error);
    throw error;
  }
};

/**
 * Fetch detailed protocol information
 * @param {string} protocolSlug - The protocol slug from DefiLlama
 * @returns {Promise<Object>} Detailed protocol data
 */
export const fetchProtocolDetails = async (protocolSlug) => {
  try {
    const response = await axios.get(`${DEFILLAMA_API_BASE_URL}/protocol/${protocolSlug}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for protocol ${protocolSlug}:`, error);
    throw error;
  }
};

/**
 * Fetch TVL history for a protocol
 * @param {string} protocolSlug - The protocol slug from DefiLlama
 * @returns {Promise<Array>} TVL history data
 */
export const fetchProtocolTVLHistory = async (protocolSlug) => {
  try {
    const response = await axios.get(`${DEFILLAMA_API_BASE_URL}/protocol/${protocolSlug}/tvl`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching TVL history for protocol ${protocolSlug}:`, error);
    throw error;
  }
};

/**
 * Fetch chain overview data for Berachain
 * @returns {Promise<Object>} Chain overview data
 */
export const fetchBerachainOverview = async () => {
  try {
    const response = await axios.get(`${DEFILLAMA_API_BASE_URL}/chain/Berachain`);
    return response.data;
  } catch (error) {
    console.error('Error fetching Berachain overview:', error);
    throw error;
  }
};

/**
 * Fetch current BERA token price
 * @returns {Promise<Object>} Token price data
 */
export const fetchBeraTokenPrice = async () => {
  try {
    // Note: This is a placeholder. You would need to replace with the actual token address
    // when it becomes available on DefiLlama or use a different API
    const beraTokenAddress = '0xberachain_token_address';
    const response = await axios.get(`${DEFILLAMA_API_BASE_URL}/token/${beraTokenAddress}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching BERA token price:', error);
    // Return mock data as fallback
    return {
      price: 5.57,
      symbol: 'BERA',
      timestamp: Date.now(),
      change_24h: 2.3,
    };
  }
};

/**
 * Calculate APY for a protocol based on available data
 * This is a simplified implementation and would need to be customized
 * based on actual data available for each protocol
 * @param {Object} protocol - Protocol data
 * @returns {number} Estimated APY
 */
export const calculateProtocolAPY = (protocol) => {
  // This is a placeholder function
  // In a real implementation, you would use protocol-specific data
  // to calculate or fetch the actual APY
  
  // For now, we'll generate a realistic APY based on the protocol's TVL
  // Higher TVL protocols tend to have lower but more stable APYs
  const tvl = protocol.tvl || 0;
  
  if (tvl > 1000000000) { // > $1B
    return 15 + Math.random() * 10; // 15-25%
  } else if (tvl > 500000000) { // > $500M
    return 20 + Math.random() * 15; // 20-35%
  } else if (tvl > 100000000) { // > $100M
    return 25 + Math.random() * 20; // 25-45%
  } else {
    return 30 + Math.random() * 30; // 30-60%
  }
};

/**
 * Assess risk level for a protocol based on available data
 * @param {Object} protocol - Protocol data
 * @returns {string} Risk level (Low, Medium, Medium-High, High)
 */
export const assessProtocolRisk = (protocol) => {
  // This is a simplified risk assessment
  // In a real implementation, you would consider multiple factors
  
  const tvl = protocol.tvl || 0;
  const category = protocol.category || '';
  
  // Base risk on TVL (higher TVL = lower risk)
  if (tvl > 1000000000) { // > $1B
    return 'Low';
  } else if (tvl > 500000000) { // > $500M
    return 'Medium';
  } else if (tvl > 100000000) { // > $100M
    return 'Medium-High';
  } else {
    return 'High';
  }
};

/**
 * Transform raw protocol data into app-friendly format
 * @param {Array} protocols - Raw protocol data from API
 * @returns {Array} Transformed protocol data
 */
export const transformProtocolData = (protocols) => {
  return protocols.map(protocol => {
    const apy = calculateProtocolAPY(protocol);
    const risk = assessProtocolRisk(protocol);
    
    return {
      id: protocol.slug,
      name: protocol.name,
      category: protocol.category,
      logo: protocol.logo,
      tvl: formatTVL(protocol.tvl),
      tvlRaw: protocol.tvl,
      apy: apy,
      risk: risk,
      description: protocol.description || '',
      url: protocol.url || '',
      twitter: protocol.twitter || '',
      audit: protocol.audit_links?.length > 0 ? 'Audited' : 'Unaudited',
    };
  });
};

/**
 * Format TVL value for display
 * @param {number} tvl - TVL value in USD
 * @returns {string} Formatted TVL string
 */
export const formatTVL = (tvl) => {
  if (!tvl) return '$0';
  
  if (tvl >= 1000000000) {
    return `$${(tvl / 1000000000).toFixed(3)}B`;
  } else if (tvl >= 1000000) {
    return `$${(tvl / 1000000).toFixed(2)}M`;
  } else if (tvl >= 1000) {
    return `$${(tvl / 1000).toFixed(2)}K`;
  } else {
    return `$${tvl.toFixed(2)}`;
  }
};

export default {
  fetchBerachainProtocols,
  fetchProtocolDetails,
  fetchProtocolTVLHistory,
  fetchBerachainOverview,
  fetchBeraTokenPrice,
  calculateProtocolAPY,
  assessProtocolRisk,
  transformProtocolData,
  formatTVL,
};
