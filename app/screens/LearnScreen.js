import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Title, Paragraph, Button, Text, List, Divider } from 'react-native-paper';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';

const LearnScreen = ({ navigation }) => {
  // Mock data for educational content
  const berachainBasics = [
    {
      id: '1',
      title: 'What is Berachain?',
      content: 'berachain_basics',
      description: 'Learn about Berachain\'s EVM-identical architecture and unique features.'
    },
    {
      id: '2',
      title: 'Understanding PoL',
      content: 'proof_of_liquidity',
      description: 'Discover how Proof-of-Liquidity consensus works and why it matters.'
    },
    {
      id: '3',
      title: 'BERA, BGT, HONEY Token System',
      content: 'token_system',
      description: 'Explore Berachain\'s tri-token model and how each token functions.'
    }
  ];

  const yieldFarmingStrategies = [
    {
      id: '4',
      title: 'Beginner\'s Guide to Yield Farming',
      content: 'yield_farming_basics',
      description: 'Everything you need to know to start yield farming on Berachain.'
    },
    {
      id: '5',
      title: 'How to Earn BGT',
      content: 'earn_bgt',
      description: 'Strategies for maximizing your BGT earnings through liquidity provision.'
    },
    {
      id: '6',
      title: 'Risk Management in DeFi',
      content: 'risk_management',
      description: 'Learn how to assess and mitigate risks in yield farming.'
    },
    {
      id: '7',
      title: 'Advanced Strategies',
      content: 'advanced_strategies',
      description: 'Compound yields and optimize returns with these advanced techniques.'
    }
  ];

  const glossaryTerms = [
    { term: 'APY', definition: 'Annual Percentage Yield - The real rate of return earned on an investment, taking into account the effect of compounding interest.' },
    { term: 'BGT', definition: 'Berachain Governance Token - Non-transferable token earned through liquidity provision that gives voting rights on network proposals.' },
    { term: 'BERA', definition: 'Native token of Berachain used for transaction fees and staking.' },
    { term: 'HONEY', definition: 'Stablecoin on Berachain, loosely pegged to the U.S. dollar.' },
    { term: 'Impermanent Loss', definition: 'The temporary loss of funds experienced by liquidity providers due to price volatility in a trading pair.' },
    { term: 'Liquidity Pool', definition: 'A collection of funds locked in a smart contract to facilitate trading by providing liquidity.' },
    { term: 'PoL', definition: 'Proof-of-Liquidity - Berachain\'s consensus mechanism that requires validators to stake tokens by depositing them into liquidity pools.' },
    { term: 'TVL', definition: 'Total Value Locked - The total value of assets deposited in a protocol.' },
    { term: 'Yield Farming', definition: 'The practice of staking or lending crypto assets to generate returns or rewards in the form of additional cryptocurrency.' }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Berachain Basics Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>BERACHAIN BASICS</Text>
      </View>
      
      {berachainBasics.map((item) => (
        <Card 
          key={item.id} 
          style={styles.card}
          onPress={() => navigation.navigate('Article', { 
            title: item.title,
            content: item.content
          })}
        >
          <Card.Content>
            <Title style={styles.cardTitle}>{item.title}</Title>
            <Paragraph style={styles.cardDescription}>{item.description}</Paragraph>
          </Card.Content>
        </Card>
      ))}

      {/* Yield Farming Strategies Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>YIELD FARMING STRATEGIES</Text>
      </View>
      
      {yieldFarmingStrategies.map((item) => (
        <Card 
          key={item.id} 
          style={styles.card}
          onPress={() => navigation.navigate('Article', { 
            title: item.title,
            content: item.content
          })}
        >
          <Card.Content>
            <Title style={styles.cardTitle}>{item.title}</Title>
            <Paragraph style={styles.cardDescription}>{item.description}</Paragraph>
          </Card.Content>
        </Card>
      ))}

      {/* Glossary Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>DEFI GLOSSARY</Text>
      </View>
      
      <Card style={styles.glossaryCard}>
        <Card.Content>
          <List.Section>
            {glossaryTerms.map((item, index) => (
              <React.Fragment key={item.term}>
                <List.Item
                  title={item.term}
                  description={item.definition}
                  titleStyle={styles.glossaryTerm}
                  descriptionStyle={styles.glossaryDefinition}
                  descriptionNumberOfLines={3}
                />
                {index < glossaryTerms.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List.Section>
        </Card.Content>
      </Card>

      {/* Ask Questions Section */}
      <Card style={styles.askQuestionsCard}>
        <Card.Content>
          <Title style={styles.cardTitle}>Still Have Questions?</Title>
          <Paragraph style={styles.cardDescription}>
            Our AI assistant can help answer any questions you have about Berachain or yield farming.
          </Paragraph>
          <Button 
            mode="contained" 
            style={styles.askButton}
            contentStyle={styles.buttonContent}
            onPress={() => navigation.navigate('Chat')}
          >
            Ask Berabot
          </Button>
        </Card.Content>
      </Card>

      {/* Bottom spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  sectionHeader: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    ...TYPOGRAPHY.heading3,
    fontWeight: 'bold',
    color: COLORS.accent,
  },
  card: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  cardTitle: {
    ...TYPOGRAPHY.heading4,
  },
  cardDescription: {
    ...TYPOGRAPHY.body2,
    marginTop: SPACING.xs,
  },
  glossaryCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  glossaryTerm: {
    ...TYPOGRAPHY.heading4,
    fontWeight: 'bold',
  },
  glossaryDefinition: {
    ...TYPOGRAPHY.body2,
  },
  askQuestionsCard: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    ...SHADOWS.small,
  },
  askButton: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.buttonPrimary,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
  bottomSpacing: {
    height: SPACING.xxl,
  },
});

export default LearnScreen;
