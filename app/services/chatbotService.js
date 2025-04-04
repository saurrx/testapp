import axios from 'axios';

// Base URL for OpenAI API
const OPENAI_API_BASE_URL = 'https://api.openai.com/v1';

/**
 * Generate a response to a user question using a language model
 * @param {string} question - The user's question
 * @param {Array} chatHistory - Previous chat messages for context
 * @returns {Promise<string>} The generated response
 */
export const generateResponse = async (question, chatHistory = []) => {
  try {
    // In a real implementation, this would call an actual LLM API
    // For this demo, we'll use a pattern matching approach
    
    // Convert question to lowercase for easier matching
    const lowerQuestion = question.toLowerCase();
    
    // Check for common questions about Berachain and yield farming
    if (containsAny(lowerQuestion, ['what is berachain', 'berachain basics', 'about berachain'])) {
      return "Berachain is a high-performance EVM-Identical Layer 1 blockchain utilizing Proof-of-Liquidity (PoL) consensus mechanism. It's built on top of the modular EVM-focused consensus client framework called BeaconKit.";
    } 
    
    if (containsAny(lowerQuestion, ['proof of liquidity', 'pol', 'consensus mechanism'])) {
      return "Proof-of-Liquidity (PoL) is Berachain's consensus mechanism that requires validators to stake tokens by depositing them into liquidity pools. Unlike traditional Proof-of-Stake systems where tokens are locked up, Berachain's PoL model keeps capital active and available for DeFi activities while still securing the network.";
    }
    
    if (containsAny(lowerQuestion, ['bgt', 'governance token', 'berachain governance'])) {
      return "BGT (Berachain Governance Token) is earned by participating in liquidity activities. It is non-transferable and gives holders the right to vote on network proposals. BGT can be burned at a 1:1 ratio to mint more BERA, creating a balance between network security and liquidity.";
    }
    
    if (containsAny(lowerQuestion, ['bera', 'native token'])) {
      return "BERA is the native token of Berachain, used for paying transaction fees and staking. With a supply of 500 million tokens, BERA is the network's gas token.";
    }
    
    if (containsAny(lowerQuestion, ['honey', 'stablecoin'])) {
      return "HONEY acts as a stable medium of exchange on Berachain, pegged loosely to the U.S. dollar. It is designed for use in lending, trading, and other DeFi operations. Users mint HONEY by depositing approved collateral, which helps maintain its peg and stability within the ecosystem.";
    }
    
    if (containsAny(lowerQuestion, ['yield farm', 'farming', 'earn yield'])) {
      return "Yield farming on Berachain involves providing liquidity to protocols and staking the received LP tokens in reward vaults to earn BGT. The amount of BGT rewards depends on your share of total assets staked and the amount of BGT emissions directed to that vault. Strategic delegation to validators who direct BGT to the same vaults you're staked in can maximize your rewards.";
    }
    
    if (containsAny(lowerQuestion, ['best apy', 'highest yield', 'top protocol'])) {
      return "Currently, Infrared Finance offers one of the highest APYs at around 48% for liquid staking. However, yield rates change frequently, so it's important to check the latest data in the Yield Opportunities section of this app. Remember that higher yields often come with higher risks.";
    }
    
    if (containsAny(lowerQuestion, ['risk', 'safe', 'security'])) {
      return "When assessing risk in yield farming, consider factors like smart contract security (audit status), protocol TVL (higher is generally safer), protocol age and team reputation, impermanent loss potential for liquidity provision, and token price volatility. Our app provides risk ratings from Low to High to help you make informed decisions.";
    }
    
    if (containsAny(lowerQuestion, ['infrared', 'liquid staking'])) {
      return "Infrared Finance provides liquid staking solutions for BERA tokens. Users receive liquid tokens that can be used in other DeFi protocols while still earning staking rewards. It currently has one of the highest TVLs on Berachain at over $1.6 billion.";
    }
    
    if (containsAny(lowerQuestion, ['kodiak', 'bex', 'dex'])) {
      return "Kodiak and BEX are decentralized exchanges (DEXs) on Berachain. They facilitate token swaps with low fees and high liquidity. Liquidity providers on these platforms earn rewards in BGT, which they can use to influence network governance.";
    }
    
    if (containsAny(lowerQuestion, ['dolomite', 'lending', 'borrow'])) {
      return "Dolomite is a lending platform on Berachain with over $600 million in TVL. Users can lend assets to earn interest or borrow against their collateral. The platform offers competitive rates and contributes to the liquidity-friendly environment that Berachain promotes.";
    }
    
    if (containsAny(lowerQuestion, ['impermanent loss', 'il'])) {
      return "Impermanent loss occurs when the price of your tokens changes compared to when you deposited them in a liquidity pool. The more volatile the assets and the larger the price change, the greater the impermanent loss. This is a risk specific to providing liquidity in AMMs (Automated Market Makers) like Kodiak or BEX.";
    }
    
    if (containsAny(lowerQuestion, ['how to start', 'begin', 'getting started'])) {
      return "To start yield farming on Berachain: 1) Acquire BERA tokens, 2) Choose a protocol based on your risk tolerance and desired APY, 3) Provide liquidity or stake your assets according to the protocol's requirements, 4) Stake any LP tokens you receive into reward vaults to earn BGT, 5) Consider delegating your BGT to validators who direct emissions to the same vaults you're staked in.";
    }
    
    // If no specific match is found, provide a general response
    return "I don't have specific information about that yet. For detailed information about yield farming opportunities on Berachain, please check the Yield section of the app or ask a more specific question about Berachain, its tokens (BERA, BGT, HONEY), or particular protocols.";
    
  } catch (error) {
    console.error('Error generating response:', error);
    return "I'm sorry, I'm having trouble processing your question right now. Please try again later.";
  }
};

/**
 * Helper function to check if a string contains any of the given keywords
 * @param {string} text - The text to search in
 * @param {Array} keywords - Array of keywords to search for
 * @returns {boolean} True if any keyword is found
 */
const containsAny = (text, keywords) => {
  return keywords.some(keyword => text.includes(keyword));
};

/**
 * Get suggested questions for the chatbot
 * @returns {Array} Array of suggested questions
 */
export const getSuggestedQuestions = () => {
  return [
    "What is Proof-of-Liquidity?",
    "How do I earn BGT?",
    "What are the best yield farming opportunities?",
    "How do I assess risk in yield farming?",
    "What is impermanent loss?",
    "How do I start yield farming on Berachain?"
  ];
};

export default {
  generateResponse,
  getSuggestedQuestions
};
