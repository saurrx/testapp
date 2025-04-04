import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Card, Title, Paragraph, Button, Text, Chip, Divider } from 'react-native-paper';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';
import defiDataService from '../services/defiDataService';

const ProtocolDetailScreen = ({ route, navigation }) => {
  // Get protocol ID from route params
  const { id, name } = route.params;
  
  // State for protocol data
  const [protocolDetails, setProtocolDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch protocol details on component mount
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        // In a real implementation, we would fetch detailed data for this specific protocol
        // For now, we'll simulate this by filtering our mock data or fetching from API
        const rawProtocols = await defiDataService.fetchBerachainProtocols();
        const transformedProtocols = defiDataService.transformProtocolData(rawProtocols);
        const protocol = transformedProtocols.find(p => p.id === id);
        
        if (protocol) {
          // Enhance with additional mock data for demonstration
          setProtocolDetails({
            ...protocol,
            performance: {
              currentAPY: protocol.apy,
              sevenDayChange: (Math.random() * 6) - 3, // Random between -3 and +3
              thirtyDayChange: (Math.random() * 8) - 4, // Random between -4 and +4
              apyHistory: generateRandomAPYHistory(protocol.apy),
            },
            metrics: {
              tvl: protocol.tvl,
              riskLevel: protocol.risk,
              auditStatus: protocol.audit || 'Unknown',
              bgtEmissions: getBGTEmissionLevel(protocol.tvlRaw),
            },
            strategies: generateStrategies(protocol),
          });
          setError(null);
        } else {
          throw new Error('Protocol not found');
        }
      } catch (err) {
        console.error('Error fetching protocol details:', err);
        setError('Failed to load protocol details. Please try again later.');
        // Fall back to mock data
        setProtocolDetails(getMockProtocolDetails(id, name));
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id, name]);

  // Helper function to generate random APY history
  const generateRandomAPYHistory = (currentAPY) => {
    const history = [];
    for (let i = 0; i < 6; i++) {
      // Generate values that trend toward the current APY
      const variance = Math.random() * 10 - 5; // Random between -5 and +5
      const historicalAPY = Math.max(5, currentAPY + variance * (i / 6));
      history.push(historicalAPY);
    }
    history.push(currentAPY); // Add current APY as the last point
    return history;
  };

  // Helper function to determine BGT emission level based on TVL
  const getBGTEmissionLevel = (tvl) => {
    if (tvl > 1000000000) return 'Very High';
    if (tvl > 500000000) return 'High';
    if (tvl > 100000000) return 'Medium';
    return 'Low';
  };

  // Helper function to generate strategies based on protocol type
  const generateStrategies = (protocol) => {
    const strategies = [];
    
    if (protocol.category === 'Liquid Staking') {
      strategies.push({
        name: 'Liquid Staking',
        description: 'Stake your BERA tokens and receive liquid staking tokens in return. These tokens can be used in other DeFi protocols while still earning staking rewards.',
        apy: protocol.apy,
      });
      strategies.push({
        name: 'Liquidity Provision',
        description: `Provide liquidity to the ${protocol.name}-BERA pool on BEX to earn additional rewards in BGT tokens.`,
        apy: protocol.apy * 0.7,
      });
    } else if (protocol.category === 'DEX') {
      strategies.push({
        name: 'Liquidity Provision',
        description: 'Provide liquidity to trading pairs and earn fees from trades plus BGT rewards.',
        apy: protocol.apy,
      });
      strategies.push({
        name: 'Stable Pair Farming',
        description: 'Provide liquidity to stablecoin pairs for lower risk but still attractive yields.',
        apy: protocol.apy * 0.6,
      });
    } else if (protocol.category === 'Lending') {
      strategies.push({
        name: 'Asset Lending',
        description: 'Lend your assets to earn interest plus BGT rewards.',
        apy: protocol.apy,
      });
      strategies.push({
        name: 'Leveraged Lending',
        description: 'Use borrowed assets to lend again, increasing your exposure and potential returns.',
        apy: protocol.apy * 1.5,
      });
    } else if (protocol.category === 'Yield Optimizer') {
      strategies.push({
        name: 'Auto-compounding',
        description: 'Automatically reinvest your yields to maximize returns through the power of compounding.',
        apy: protocol.apy,
      });
      strategies.push({
        name: 'Multi-protocol Strategy',
        description: 'Spread assets across multiple protocols to optimize for the highest yields.',
        apy: protocol.apy * 1.1,
      });
    } else {
      strategies.push({
        name: 'Basic Strategy',
        description: `Participate in ${protocol.name} to earn yields through BGT rewards.`,
        apy: protocol.apy,
      });
    }
    
    return strategies;
  };

  // Mock data for fallback
  const getMockProtocolDetails = (id, name) => {
    return {
      id: id,
      name: name,
      logo: require('../assets/placeholder-logo.png'),
      category: 'Liquid Staking',
      description: `${name} provides liquid staking solutions for BERA tokens. Users receive liquid tokens that can be used in other DeFi protocols while still earning staking rewards.`,
      website: `https://${name.toLowerCase().replace(/\s/g, '')}.finance`,
      performance: {
        currentAPY: 48.34,
        sevenDayChange: 2.1,
        thirtyDayChange: -0.8,
        apyHistory: [42.1, 43.5, 45.2, 46.8, 47.9, 48.1, 48.34],
      },
      metrics: {
        tvl: '$1.663B',
        riskLevel: 'Medium',
        auditStatus: 'Audited',
        bgtEmissions: 'High',
      },
      strategies: [
        {
          name: 'Liquid Staking',
          description: 'Stake your BERA tokens and receive liquid staking tokens in return. These tokens can be used in other DeFi protocols while still earning staking rewards.',
          apy: 48.34,
        },
        {
          name: 'Liquidity Provision',
          description: 'Provide liquidity to the irBERA-BERA pool on BEX to earn additional rewards in BGT tokens.',
          apy: 32.15,
        }
      ],
    };
  };

  // Chart configuration
  const screenWidth = Dimensions.get('window').width - (SPACING.md * 2);
  const chartConfig = {
    backgroundGradientFrom: COLORS.surface,
    backgroundGradientTo: COLORS.surface,
    decimalPlaces: 2,
    color: (opacity = 1) => `rgba(46, 139, 87, ${opacity})`, // Green color
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: COLORS.primary,
    },
  };

  // Loading state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Loading protocol details...</Text>
      </View>
    );
  }

  // Error state
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <Button 
          mode="contained" 
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          Go Back
        </Button>
      </View>
    );
  }

  // Prepare chart data
  const chartData = {
    labels: ['6d ago', '5d ago', '4d ago', '3d ago', '2d ago', 'Yesterday', 'Today'],
    datasets: [
      {
        data: protocolDetails.performance.apyHistory,
        color: (opacity = 1) => `rgba(46, 139, 87, ${opacity})`, // Green color
        strokeWidth: 2,
      },
    ],
  };

  return (
    <ScrollView style={styles.container}>
      {/* Protocol Header */}
      <View style={styles.header}>
        <Image 
          source={
            typeof protocolDetails.logo === 'string' 
              ? { uri: protocolDetails.logo } 
              : protocolDetails.logo
          } 
          style={styles.logo} 
        />
        <View style={styles.headerInfo}>
          <Title style={styles.protocolName}>{protocolDetails.name}</Title>
          <Chip style={styles.categoryChip}>{protocolDetails.category}</Chip>
        </View>
      </View>

      {/* Performance Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Performance</Title>
          <View style={styles.performanceMetrics}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Current APY</Text>
              <Text style={styles.metricValue}>{protocolDetails.performance.currentAPY.toFixed(2)}%</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>7-day change</Text>
              <Text style={[
                styles.metricValue,
                protocolDetails.performance.sevenDayChange >= 0 ? styles.positiveChange : styles.negativeChange
              ]}>
                {protocolDetails.performance.sevenDayChange >= 0 ? '↑' : '↓'} {Math.abs(protocolDetails.performance.sevenDayChange).toFixed(1)}%
              </Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>30-day change</Text>
              <Text style={[
                styles.metricValue,
                protocolDetails.performance.thirtyDayChange >= 0 ? styles.positiveChange : styles.negativeChange
              ]}>
                {protocolDetails.performance.thirtyDayChange >= 0 ? '↑' : '↓'} {Math.abs(protocolDetails.performance.thirtyDayChange).toFixed(1)}%
              </Text>
            </View>
          </View>

          {/* APY Chart */}
          <View style={styles.chartContainer}>
            <Text style={styles.chartTitle}>APY History</Text>
            <LineChart
              data={chartData}
              width={screenWidth}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
          </View>
        </Card.Content>
      </Card>

      {/* Metrics Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Metrics</Title>
          <View style={styles.metricsGrid}>
            <View style={styles.metricGridItem}>
              <Text style={styles.metricGridLabel}>TVL</Text>
              <Text style={styles.metricGridValue}>{protocolDetails.metrics.tvl}</Text>
            </View>
            <View style={styles.metricGridItem}>
              <Text style={styles.metricGridLabel}>Risk Level</Text>
              <Text style={styles.metricGridValue}>{protocolDetails.metrics.riskLevel}</Text>
            </View>
            <View style={styles.metricGridItem}>
              <Text style={styles.metricGridLabel}>Audit Status</Text>
              <Text style={styles.metricGridValue}>{protocolDetails.metrics.auditStatus}</Text>
            </View>
            <View style={styles.metricGridItem}>
              <Text style={styles.metricGridLabel}>BGT Emissions</Text>
              <Text style={styles.metricGridValue}>{protocolDetails.metrics.bgtEmissions}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Description Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>About</Title>
          <Paragraph style={styles.description}>
            {protocolDetails.description}
          </Paragraph>
        </Card.Content>
      </Card>

      {/* Strategies Card */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.cardTitle}>Strategies</Title>
          
          {protocolDetails.strategies.map((strategy, index) => (
            <View key={index} style={styles.strategyItem}>
              <View style={styles.strategyHeader}>
                <Text style={styles.strategyName}>{strategy.name}</Text>
                <Chip style={styles.apyChip}>{strategy.apy.toFixed(2)}% APY</Chip>
              </View>
              <Paragraph style={styles.strategyDescription}>
                {strategy.description}
              </Paragraph>
              {index < protocolDetails.strategies.length - 1 && <Divider style={styles.divider} />}
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button 
          mode="contained" 
          style={[styles.actionButton, styles.primaryButton]}
          icon="web"
          onPress={() => {
            // In a real app, this would open the website in a browser
            alert(`Opening ${protocolDetails.website || 'protocol website'}`);
          }}
        >
          Visit Website
        </Button>
        
        <Button 
          mode="outlined" 
          style={styles.actionButton}
          icon="help-circle"
          onPress={() => navigation.navigate('Chat', {
            initialQuestion: `Tell me more about ${protocolDetails.name}`
          })}
        >
          Ask Questions
        </Button>
      </View>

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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  loadingText: {
    ...TYPOGRAPHY.body1,
    marginTop: SPACING.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  errorText: {
    ...TYPOGRAPHY.body1,
    color: COLORS.error,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: COLORS.buttonPrimary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    backgroundColor: COLORS.primary,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    ...SHADOWS.medium,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  headerInfo: {
    flex: 1,
  },
  protocolName: {
    ...TYPOGRAPHY.heading2,
    color: COLORS.textLight,
    marginBottom: SPACING.xs,
  },
  categoryChip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.accent,
    height: 24,
  },
  card: {
    margin: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  cardTitle: {
    ...TYPOGRAPHY.heading3,
    marginBottom: SPACING.sm,
  },
  performanceMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    ...TYPOGRAPHY.caption,
  },
  metricValue: {
    ...TYPOGRAPHY.heading4,
  },
  positiveChange: {
    color: 'green',
  },
  negativeChange: {
    color: 'red',
  },
  chartContainer: {
    marginTop: SPACING.md,
  },
  chartTitle: {
    ...TYPOGRAPHY.body1,
    fontWeight: 'bold',
    marginBottom: SPACING.sm,
  },
  chart: {
    marginVertical: SPACING.sm,
    borderRadius: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metricGridItem: {
    width: '50%',
    padding: SPACING.sm,
  },
  metricGridLabel: {
    ...TYPOGRAPHY.caption,
  },
  metricGridValue: {
    ...TYPOGRAPHY.body1,
    fontWeight: 'bold',
  },
  description: {
    ...TYPOGRAPHY.body1,
  },
  strategyItem: {
    marginBottom: SPACING.md,
  },
  strategyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  strategyName: {
    ...TYPOGRAPHY.heading4,
  },
  apyChip: {
    backgroundColor: COLORS.primary,
  },
  strategyDescription: {
    ...TYPOGRAPHY.body2,
  },
  divider: {
    marginVertical: SPACING.md,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: SPACING.md,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: SPACING.xs,
  },
  primaryButton: {
    backgroundColor: COLORS.buttonPrimary,
  },
  bottomSpacing: {
    height: SPACING.xxl,
  },
});

export default ProtocolDetailScreen;
