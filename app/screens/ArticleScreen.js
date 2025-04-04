import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Text } from 'react-native-paper';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';

const ArticleScreen = ({ route }) => {
  const { title, content } = route.params;
  
  // Mock article content based on the content parameter
  const getArticleContent = () => {
    switch(content) {
      case 'berachain_basics':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Berachain is a high-performance EVM-Identical Layer 1 blockchain built on top of the modular EVM-focused consensus client framework called BeaconKit. It combines the best aspects of existing blockchains while addressing their limitations.
            </Paragraph>
            
            <Title style={styles.subTitle}>Key Features</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>EVM-Identical:</Text> Berachain is fully compatible with Ethereum's Virtual Machine, allowing developers to deploy Ethereum smart contracts without modification.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Proof-of-Liquidity Consensus:</Text> Unlike traditional Proof-of-Stake systems where tokens are locked up, Berachain's PoL model keeps capital active and available for DeFi activities while still securing the network.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Tri-Token Model:</Text> Berachain utilizes three native tokens - BERA (gas token), BGT (governance token), and HONEY (stablecoin) - each with specific functions in the ecosystem.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>High Performance:</Text> Berachain achieves high throughput and low transaction fees while maintaining security and decentralization.
            </Paragraph>
            
            <Title style={styles.subTitle}>Architecture</Title>
            <Paragraph style={styles.paragraph}>
              Berachain is built on BeaconKit, a modular consensus client framework that separates consensus from execution. This design allows for greater flexibility and scalability while maintaining compatibility with existing Ethereum tools and infrastructure.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              The network is secured by validators who participate in the Proof-of-Liquidity consensus mechanism, providing liquidity to the ecosystem while validating transactions and producing blocks.
            </Paragraph>
          </>
        );
        
      case 'proof_of_liquidity':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Proof-of-Liquidity (PoL) is Berachain's innovative consensus mechanism that fundamentally changes how blockchain networks are secured and how capital is utilized.
            </Paragraph>
            
            <Title style={styles.subTitle}>How PoL Works</Title>
            <Paragraph style={styles.paragraph}>
              In traditional Proof-of-Stake (PoS) systems, validators lock up tokens as collateral, effectively removing that capital from the ecosystem. In contrast, PoL requires validators to stake tokens by depositing them into liquidity pools, keeping capital active and available for DeFi activities.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              Validators earn BGT (Berachain Governance Token) when they build blocks. They can direct a portion of these BGT emissions to various reward vaults, incentivizing users to provide liquidity to specific pools.
            </Paragraph>
            
            <Title style={styles.subTitle}>Benefits of PoL</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Capital Efficiency:</Text> Capital remains active in the ecosystem, contributing to liquidity and DeFi activities rather than being locked up.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Aligned Incentives:</Text> Validators and liquidity providers have aligned incentives, as validators direct rewards to the same pools they're staked in.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Sustainable Yield:</Text> The system creates sustainable yield opportunities without relying on excessive token emissions or unsustainable tokenomics.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Network Security:</Text> The network remains secure through economic incentives and the stake provided by validators.
            </Paragraph>
          </>
        );
        
      case 'token_system':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Berachain utilizes a tri-token model, with each token serving a specific purpose in the ecosystem. This design creates a balanced and sustainable economic system.
            </Paragraph>
            
            <Title style={styles.subTitle}>BERA</Title>
            <Paragraph style={styles.paragraph}>
              BERA is the native token of Berachain, used for paying transaction fees and staking. With a supply of 500 million tokens, BERA is the network's gas token.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              Key characteristics:
              • Used for transaction fees
              • Required for staking by validators
              • Transferable and tradeable
              • Fixed supply of 500 million tokens
            </Paragraph>
            
            <Title style={styles.subTitle}>BGT (Berachain Governance Token)</Title>
            <Paragraph style={styles.paragraph}>
              BGT is earned by participating in liquidity activities. It is non-transferable and gives holders the right to vote on network proposals.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              Key characteristics:
              • Earned through liquidity provision and validation
              • Non-transferable (cannot be bought or sold)
              • Used for governance voting
              • Can be burned at a 1:1 ratio to mint more BERA
            </Paragraph>
            
            <Title style={styles.subTitle}>HONEY</Title>
            <Paragraph style={styles.paragraph}>
              HONEY acts as a stable medium of exchange on Berachain, pegged loosely to the U.S. dollar. It is designed for use in lending, trading, and other DeFi operations.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              Key characteristics:
              • Stablecoin pegged loosely to USD
              • Minted by depositing approved collateral
              • Used in lending and trading operations
              • Facilitates stable value transfer within the ecosystem
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              This tri-token model creates a balanced ecosystem where each token serves a specific purpose, contributing to the overall stability and functionality of the network.
            </Paragraph>
          </>
        );
        
      case 'yield_farming_basics':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Yield farming on Berachain involves providing liquidity to protocols and earning rewards in return. Thanks to Berachain's Proof-of-Liquidity consensus mechanism, yield farming is a core activity in the ecosystem.
            </Paragraph>
            
            <Title style={styles.subTitle}>What is Yield Farming?</Title>
            <Paragraph style={styles.paragraph}>
              Yield farming is the practice of staking or lending crypto assets to generate returns or rewards in the form of additional cryptocurrency. On Berachain, yield farming primarily involves providing liquidity to protocols and earning BGT rewards.
            </Paragraph>
            
            <Title style={styles.subTitle}>Getting Started</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>1. Acquire BERA tokens:</Text> You'll need BERA tokens to participate in yield farming on Berachain.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>2. Choose a protocol:</Text> Research different protocols based on your risk tolerance and desired APY. Options include DEXs like Kodiak and BEX, lending platforms like Dolomite, and liquid staking solutions like Infrared Finance.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>3. Provide liquidity:</Text> Deposit your tokens into the chosen protocol's liquidity pools. You'll typically receive LP tokens in return.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>4. Stake LP tokens:</Text> Stake your LP tokens in reward vaults to earn BGT rewards.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>5. Monitor and adjust:</Text> Regularly check your positions and adjust as needed based on changing APYs and market conditions.
            </Paragraph>
            
            <Title style={styles.subTitle}>Types of Yield Farming on Berachain</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Liquidity Provision:</Text> Providing token pairs to DEXs like Kodiak and BEX.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Lending:</Text> Depositing assets into lending platforms like Dolomite to earn interest.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Liquid Staking:</Text> Staking BERA through Infrared Finance to receive liquid staking tokens.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Yield Optimization:</Text> Using platforms like Veda and Concrete to automatically compound yields.
            </Paragraph>
          </>
        );
        
      case 'earn_bgt':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              BGT (Berachain Governance Token) is a non-transferable token that gives holders the right to vote on network proposals. It can only be earned through active participation in the ecosystem.
            </Paragraph>
            
            <Title style={styles.subTitle}>How to Earn BGT</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>1. Provide Liquidity and Stake LP Tokens:</Text>
            </Paragraph>
            <Paragraph style={styles.paragraph}>
              • Provide liquidity to whitelisted pools
              • Stake the received LP tokens in reward vaults
              • Rewards are based on your share of total assets staked and the amount of BGT emissions directed to that vault
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>2. Delegate to Strategic Validators:</Text>
            </Paragraph>
            <Paragraph style={styles.paragraph}>
              • Validators earn BGT when they build blocks
              • They distribute a portion of their BGT earnings to reward vaults
              • Strategic delegation involves choosing validators who direct BGT to the same vaults you're staked in
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>3. Align with Incentives:</Text>
            </Paragraph>
            <Paragraph style={styles.paragraph}>
              • Validators can accept incentives from protocols in exchange for directing BGT emissions
              • As a delegator, you receive a portion of these incentives
              • Choose validators with reasonable commission rates and aligned risk tolerance
            </Paragraph>
            
            <Title style={styles.subTitle}>Maximizing BGT Earnings</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Research Reward Vaults:</Text> Different vaults receive different amounts of BGT emissions. Research which vaults currently have the highest emissions.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Diversify Across Protocols:</Text> Spread your liquidity across multiple protocols to reduce risk and capture different opportunities.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Monitor Validator Performance:</Text> Regularly check your validators' performance and consider redelegating if they're not directing emissions to your preferred vaults.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Stay Informed:</Text> Keep up with governance proposals and protocol changes that might affect BGT emissions and reward structures.
            </Paragraph>
          </>
        );
        
      case 'risk_management':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Yield farming, while potentially lucrative, comes with various risks that must be understood and managed. This guide will help you assess and mitigate risks in your yield farming activities on Berachain.
            </Paragraph>
            
            <Title style={styles.subTitle}>Types of Risks</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Smart Contract Risk:</Text> The risk of bugs or vulnerabilities in the protocol's smart contracts that could lead to loss of funds.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Impermanent Loss:</Text> The temporary loss of funds experienced by liquidity providers due to price volatility in a trading pair.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Market Risk:</Text> The risk of token prices declining, affecting the value of your staked assets.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Liquidation Risk:</Text> For lending platforms, the risk of your collateral being liquidated if its value falls below required thresholds.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Protocol Risk:</Text> The risk of the protocol changing its reward structure, governance, or other parameters that affect your yield.
            </Paragraph>
            
            <Title style={styles.subTitle}>Risk Assessment Strategies</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Check Audit Status:</Text> Prioritize protocols that have been audited by reputable security firms.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Evaluate TVL:</Text> Higher TVL (Total Value Locked) generally indicates more trust in the protocol, though it's not a guarantee of safety.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Research Team and History:</Text> Look into the team behind the protocol and their track record.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Understand Tokenomics:</Text> Evaluate the sustainability of the reward structure and token emissions.
            </Paragraph>
            
            <Title style={styles.subTitle}>Risk Mitigation Strategies</Title>
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Diversification:</Text> Spread your assets across multiple protocols and strategies to reduce exposure to any single point of failure.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Start Small:</Text> Begin with smaller amounts to test protocols before committing larger sums.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Regular Monitoring:</Text> Keep track of your positions and the health of the protocols you're using.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Set Stop-Loss Levels:</Text> Decide in advance at what point you'll exit a position if values decline.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Stay Informed:</Text> Follow protocol updates, governance proposals, and community discussions.
            </Paragraph>
          </>
        );
        
      case 'advanced_strategies':
        return (
          <>
            <Paragraph style={styles.paragraph}>
              Once you're comfortable with basic yield farming, you can explore advanced strategies to optimize your returns on Berachain.
            </Paragraph>
            
            <Title style={styles.subTitle}>Yield Stacking</Title>
            <Paragraph style={styles.paragraph}>
              Yield stacking involves using the tokens received from one yield farming activity as inputs for another, creating multiple layers of yield.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Example:</Text> Stake BERA with Infrared Finance to receive irBERA tokens, then provide irBERA-BERA liquidity on BEX, and finally stake those LP tokens in a reward vault.
            </Paragraph>
            
            <Title style={styles.subTitle}>Validator Alignment Strategy</Title>
            <Paragraph style={styles.paragraph}>
              This strategy involves aligning your liquidity provision with validator incentives to maximize BGT earnings.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Steps:</Text>
              • Identify which reward vaults have the highest BGT emissions
              • Provide liquidity to those pools
              • Delegate BGT to validators directing emissions to the same vaults
            </Paragraph>
            
            <Title style={styles.subTitle}>Delta-Neutral Strategies</Title>
            <Paragraph style={styles.paragraph}>
              Delta-neutral strategies aim to minimize exposure to price volatility while still earning yield.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Example:</Text> Borrow BERA against your collateral on Dolomite, then provide liquidity with the borrowed BERA. If BERA price falls, your debt value decreases, offsetting some of the impermanent loss.
            </Paragraph>
            
            <Title style={styles.subTitle}>Yield Aggregators</Title>
            <Paragraph style={styles.paragraph}>
              Yield aggregators like Veda and Concrete automatically optimize your yield farming strategy by moving your assets between different protocols based on current APYs.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Benefits:</Text>
              • Automatic compounding
              • Reduced gas fees
              • Professional strategy management
              • Time savings
            </Paragraph>
            
            <Title style={styles.subTitle}>Governance Participation</Title>
            <Paragraph style={styles.paragraph}>
              Active participation in governance can lead to better yield opportunities by influencing BGT emissions and protocol parameters.
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              <Text style={styles.bold}>Strategy:</Text>
              • Use earned BGT to vote on proposals
              • Join governance forums and discussions
              • Propose changes that could benefit your yield farming strategy
            </Paragraph>
            
            <Paragraph style={styles.paragraph}>
              Remember that advanced strategies often come with increased complexity and potentially higher risks. Always do thorough research and consider starting with smaller amounts when trying new strategies.
            </Paragraph>
          </>
        );
        
      default:
        return (
          <Paragraph style={styles.paragraph}>
            Content for this article is not available yet. Please check back later.
          </Paragraph>
        );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Title style={styles.title}>{title}</Title>
        {getArticleContent()}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
  },
  title: {
    ...TYPOGRAPHY.heading1,
    marginBottom: SPACING.md,
    color: COLORS.accent,
  },
  subTitle: {
    ...TYPOGRAPHY.heading3,
    marginTop: SPACING.md,
    marginBottom: SPACING.sm,
    color: COLORS.secondary,
  },
  paragraph: {
    ...TYPOGRAPHY.body1,
    marginBottom: SPACING.md,
    lineHeight: 24,
  },
  bold: {
    fontWeight: 'bold',
  },
});

export default ArticleScreen;
