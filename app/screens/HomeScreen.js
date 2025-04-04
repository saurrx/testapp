import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Card, Title, Paragraph, Button, Text, ActivityIndicator as PaperActivityIndicator } from 'react-native-paper';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';
import defiDataService from '../services/defiDataService';

const HomeScreen = ({ navigation }) => {
  // State for data
  const [marketData, setMarketData] = useState({
    beraPrice: 0,
    beraPriceChange: 0,
    totalTVL: '0',
  });
  const [topOpportunities, setTopOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch BERA token price
        const priceData = await defiDataService.fetchBeraTokenPrice();
        
        // Fetch Berachain overview for TVL
        const chainData = await defiDataService.fetchBerachainOverview();
        
        // Fetch protocols for top opportunities
        const rawProtocols = await defiDataService.fetchBerachainProtocols();
        const transformedProtocols = defiDataService.transformProtocolData(rawProtocols);
        
        // Sort by APY and take top 3
        const topProtocols = transformedProtocols
          .sort((a, b) => b.apy - a.apy)
          .slice(0, 3);
        
        // Update state with fetched data
        setMarketData({
          beraPrice: priceData.price,
          beraPriceChange: priceData.change_24h,
          totalTVL: chainData?.tvl ? defiDataService.formatTVL(chainData.tvl) : '$3.018B',
        });
        
        setTopOpportunities(topProtocols);
        setError(null);
      } catch (err) {
        console.error('Error fetching home data:', err);
        setError('Failed to load data. Using cached information.');
        
        // Fall back to mock data
        setMarketData({
          beraPrice: 5.57,
          beraPriceChange: 2.3,
          totalTVL: '3.018B',
        });
        
        setTopOpportunities(mockOpportunities);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mock data for fallback
  const mockOpportunities = [
    {
      id: '1',
      name: 'Infrared Finance',
      category: 'Liquid Staking',
      apy: 48.34,
      tvl: '1.663B',
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '2',
      name: 'Kodiak',
      category: 'DEX',
      apy: 29.12,
      tvl: '1.368B',
      risk: 'Medium-High',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '3',
      name: 'BEX',
      category: 'DEX',
      apy: 35.67,
      tvl: '574.59M',
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header with Bear Logo */}
      <View style={styles.header}>
        <Image 
          source={require('../assets/icon.png')} 
          style={styles.logo} 
          resizeMode="contain"
        />
        <Text style={styles.welcomeText}>Welcome to Berachain Yield</Text>
      </View>

      {/* Market Overview Card */}
      <Card style={styles.overviewCard}>
        <Card.Content>
          <Title style={styles.cardTitle}>Market Overview</Title>
          {loading ? (
            <View style={styles.loadingContainer}>
              <PaperActivityIndicator animating={true} color={COLORS.primary} />
              <Text style={styles.loadingText}>Loading market data...</Text>
            </View>
          ) : (
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>BERA Price</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.statValue}>${marketData.beraPrice.toFixed(2)}</Text>
                  <Text style={marketData.beraPriceChange >= 0 ? styles.positiveChange : styles.negativeChange}>
                    {marketData.beraPriceChange >= 0 ? '↑' : '↓'} {Math.abs(marketData.beraPriceChange).toFixed(1)}%
                  </Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Total TVL</Text>
                <Text style={styles.statValue}>${marketData.totalTVL}</Text>
              </View>
            </View>
          )}
        </Card.Content>
      </Card>

      {/* Top Yield Opportunities Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Yield Opportunities</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading opportunities...</Text>
        </View>
      ) : (
        <>
          {topOpportunities.map((item) => (
            <Card 
              key={item.id} 
              style={styles.opportunityCard}
              onPress={() => navigation.navigate('ProtocolDetail', { id: item.id, name: item.name })}
            >
              <Card.Content style={styles.opportunityContent}>
                <View style={styles.opportunityHeader}>
                  <Image 
                    source={typeof item.logo === 'string' ? { uri: item.logo } : item.logo} 
                    style={styles.protocolLogo} 
                  />
                  <View>
                    <Title style={styles.protocolName}>{item.name}</Title>
                    <Paragraph style={styles.protocolCategory}>{item.category}</Paragraph>
                  </View>
                </View>
                
                <View style={styles.metricsContainer}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>APY</Text>
                    <Text style={styles.metricValue}>{item.apy.toFixed(2)}%</Text>
                  </View>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>TVL</Text>
                    <Text style={styles.metricValue}>${item.tvl}</Text>
                  </View>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>Risk</Text>
                    <Text style={styles.metricValue}>{item.risk}</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}

          {/* View All Button */}
          <Button 
            mode="contained" 
            style={styles.viewAllButton}
            contentStyle={styles.buttonContent}
            onPress={() => navigation.navigate('Yield')}
          >
            View All Opportunities
          </Button>
        </>
      )}

      {/* Educational Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Learn About Berachain</Text>
      </View>

      <Card 
        style={styles.educationCard}
        onPress={() => navigation.navigate('Article', { 
          title: 'What is Berachain?',
          content: 'berachain_basics'
        })}
      >
        <Card.Content>
          <Title style={styles.cardTitle}>What is Berachain?</Title>
          <Paragraph style={styles.cardDescription}>
            Learn about Berachain's EVM-identical architecture and Proof-of-Liquidity consensus mechanism.
          </Paragraph>
        </Card.Content>
      </Card>

      <Card 
        style={styles.educationCard}
        onPress={() => navigation.navigate('Article', { 
          title: 'Yield Farming Basics',
          content: 'yield_farming_basics'
        })}
      >
        <Card.Content>
          <Title style={styles.cardTitle}>Yield Farming Basics</Title>
          <Paragraph style={styles.cardDescription}>
            Understand the fundamentals of yield farming and how to earn rewards on Berachain.
          </Paragraph>
        </Card.Content>
      </Card>

      {/* Need Help Section */}
      <Card style={styles.helpCard}>
        <Card.Content>
          <Title style={styles.cardTitle}>Need Help?</Title>
          <Paragraph style={styles.cardDescription}>
            Have questions about Berachain or yield farming? Our AI assistant can help!
          </Paragraph>
          <Button 
            mode="contained" 
            style={styles.chatButton}
            contentStyle={styles.buttonContent}
            onPress={() => navigation.navigate('Chat')}
          >
            Chat with Berabot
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
  header: {
    alignItems: 'center',
    paddingVertical: SPACING.lg,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    ...SHADOWS.medium,
  },
  logo: {
    width: 80,
    height: 80,
  },
  welcomeText: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
  },
  overviewCard: {
    margin: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  cardTitle: {
    ...TYPOGRAPHY.heading3,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  loadingText: {
    ...TYPOGRAPHY.body2,
    marginTop: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.md,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    ...TYPOGRAPHY.caption,
  },
  statValue: {
    ...TYPOGRAPHY.heading3,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  positiveChange: {
    color: 'green',
    marginLeft: SPACING.xs,
    ...TYPOGRAPHY.body2,
  },
  negativeChange: {
    color: 'red',
    marginLeft: SPACING.xs,
    ...TYPOGRAPHY.body2,
  },
  sectionHeader: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.lg,
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    ...TYPOGRAPHY.heading2,
  },
  opportunityCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  opportunityContent: {
    padding: SPACING.sm,
  },
  opportunityHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  protocolLogo: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  protocolName: {
    ...TYPOGRAPHY.heading4,
    marginBottom: 0,
  },
  protocolCategory: {
    ...TYPOGRAPHY.caption,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    ...TYPOGRAPHY.caption,
  },
  metricValue: {
    ...TYPOGRAPHY.body1,
    fontWeight: 'bold',
  },
  viewAllButton: {
    marginHorizontal: SPACING.md,
    marginVertical: SPACING.md,
    backgroundColor: COLORS.buttonPrimary,
  },
  buttonContent: {
    paddingVertical: SPACING.sm,
  },
  educationCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  cardDescription: {
    ...TYPOGRAPHY.body2,
    marginTop: SPACING.xs,
  },
  helpCard: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    ...SHADOWS.small,
  },
  chatButton: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.accent,
  },
  bottomSpacing: {
    height: SPACING.xxl,
  },
});

export default HomeScreen;
