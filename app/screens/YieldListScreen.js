import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Image, ActivityIndicator } from 'react-native';
import { Card, Title, Paragraph, Button, Text, Chip, Searchbar, Menu, Divider } from 'react-native-paper';
import { COLORS, TYPOGRAPHY, SPACING, SHADOWS } from '../theme';
import defiDataService from '../services/defiDataService';

const YieldListScreen = ({ navigation }) => {
  // State for filters and sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('APY');
  const [sortMenuVisible, setSortMenuVisible] = useState(false);
  
  // State for protocol data
  const [protocols, setProtocols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch protocol data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const rawProtocols = await defiDataService.fetchBerachainProtocols();
        const transformedProtocols = defiDataService.transformProtocolData(rawProtocols);
        setProtocols(transformedProtocols);
        setError(null);
      } catch (err) {
        console.error('Error fetching protocols:', err);
        setError('Failed to load protocols. Please try again later.');
        // Fall back to mock data if API fails
        setProtocols(mockProtocols);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mock data for fallback if API fails
  const mockProtocols = [
    {
      id: '1',
      name: 'Infrared Finance',
      category: 'Liquid Staking',
      apy: 48.34,
      tvl: '1.663B',
      tvlRaw: 1663000000,
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '2',
      name: 'Kodiak',
      category: 'DEX',
      apy: 29.12,
      tvl: '1.368B',
      tvlRaw: 1368000000,
      risk: 'Medium-High',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '3',
      name: 'Dolomite',
      category: 'Lending',
      apy: 18.75,
      tvl: '604.93M',
      tvlRaw: 604930000,
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '4',
      name: 'BEX',
      category: 'DEX',
      apy: 35.67,
      tvl: '574.59M',
      tvlRaw: 574590000,
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '5',
      name: 'Veda',
      category: 'Yield Optimizer',
      apy: 22.45,
      tvl: '514.38M',
      tvlRaw: 514380000,
      risk: 'Medium-High',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '6',
      name: 'Concrete',
      category: 'Yield Optimizer',
      apy: 19.82,
      tvl: '405.22M',
      tvlRaw: 405220000,
      risk: 'Medium',
      logo: require('../assets/placeholder-logo.png')
    },
    {
      id: '7',
      name: 'Beraborrow',
      category: 'CDP',
      apy: 15.33,
      tvl: '298.76M',
      tvlRaw: 298760000,
      risk: 'Low',
      logo: require('../assets/placeholder-logo.png')
    },
  ];

  // Extract unique categories from protocols
  const getCategories = () => {
    const categories = new Set(protocols.map(protocol => protocol.category));
    return ['All', ...Array.from(categories)];
  };
  
  // Filter and sort logic
  const filteredProtocols = protocols
    .filter(protocol => 
      (selectedCategory === 'All' || protocol.category === selectedCategory) &&
      (protocol.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
       protocol.category.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'APY') return b.apy - a.apy;
      if (sortBy === 'TVL') return b.tvlRaw - a.tvlRaw;
      if (sortBy === 'Risk') {
        const riskOrder = { 'Low': 1, 'Medium': 2, 'Medium-High': 3, 'High': 4 };
        return riskOrder[a.risk] - riskOrder[b.risk];
      }
      return 0;
    });

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <Searchbar
        placeholder="Search protocols..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />

      {/* Category Filter */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryContainer}
      >
        {getCategories().map(category => (
          <Chip
            key={category}
            selected={selectedCategory === category}
            onPress={() => setSelectedCategory(category)}
            style={[
              styles.categoryChip,
              selectedCategory === category && styles.selectedCategoryChip
            ]}
            textStyle={[
              styles.categoryChipText,
              selectedCategory === category && styles.selectedCategoryChipText
            ]}
          >
            {category}
          </Chip>
        ))}
      </ScrollView>

      {/* Sort Menu */}
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>Sort by:</Text>
        <Menu
          visible={sortMenuVisible}
          onDismiss={() => setSortMenuVisible(false)}
          anchor={
            <Button 
              mode="outlined" 
              onPress={() => setSortMenuVisible(true)}
              style={styles.sortButton}
            >
              {sortBy} ▼
            </Button>
          }
        >
          <Menu.Item onPress={() => {setSortBy('APY'); setSortMenuVisible(false);}} title="APY" />
          <Menu.Item onPress={() => {setSortBy('TVL'); setSortMenuVisible(false);}} title="TVL" />
          <Menu.Item onPress={() => {setSortBy('Risk'); setSortMenuVisible(false);}} title="Risk" />
        </Menu>
      </View>

      {/* Loading State */}
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
          <Text style={styles.loadingText}>Loading protocols...</Text>
        </View>
      )}

      {/* Error State */}
      {error && !loading && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <Button 
            mode="contained" 
            onPress={() => {
              setLoading(true);
              // Retry fetching data
              defiDataService.fetchBerachainProtocols()
                .then(rawProtocols => {
                  const transformedProtocols = defiDataService.transformProtocolData(rawProtocols);
                  setProtocols(transformedProtocols);
                  setError(null);
                })
                .catch(err => {
                  console.error('Error retrying fetch:', err);
                  setError('Failed to load protocols. Please try again later.');
                })
                .finally(() => setLoading(false));
            }}
            style={styles.retryButton}
          >
            Retry
          </Button>
        </View>
      )}

      {/* Protocol List */}
      {!loading && !error && (
        <ScrollView style={styles.listContainer}>
          {filteredProtocols.map((protocol) => (
            <Card 
              key={protocol.id} 
              style={styles.protocolCard}
              onPress={() => navigation.navigate('ProtocolDetail', { id: protocol.id, name: protocol.name })}
            >
              <Card.Content style={styles.protocolContent}>
                <View style={styles.protocolHeader}>
                  <Image 
                    source={protocol.logo ? { uri: protocol.logo } : require('../assets/placeholder-logo.png')} 
                    style={styles.protocolLogo} 
                  />
                  <View style={styles.protocolInfo}>
                    <Title style={styles.protocolName}>{protocol.name}</Title>
                    <Chip style={styles.categoryIndicator}>{protocol.category}</Chip>
                  </View>
                </View>
                
                <View style={styles.metricsContainer}>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>APY</Text>
                    <Text style={styles.metricValue}>{protocol.apy.toFixed(2)}%</Text>
                  </View>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>TVL</Text>
                    <Text style={styles.metricValue}>{protocol.tvl}</Text>
                  </View>
                  <View style={styles.metricItem}>
                    <Text style={styles.metricLabel}>Risk</Text>
                    <Text style={[
                      styles.metricValue,
                      protocol.risk === 'Low' && styles.riskLow,
                      protocol.risk === 'Medium' && styles.riskMedium,
                      protocol.risk === 'Medium-High' && styles.riskMediumHigh,
                      protocol.risk === 'High' && styles.riskHigh,
                    ]}>
                      {protocol.risk}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}

          {filteredProtocols.length === 0 && !loading && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No protocols match your filters</Text>
              <Button 
                mode="contained" 
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                style={styles.resetButton}
              >
                Reset Filters
              </Button>
            </View>
          )}

          {/* Bottom spacing */}
          <View style={styles.bottomSpacing} />
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  searchBar: {
    margin: SPACING.md,
    borderRadius: 12,
    backgroundColor: COLORS.surface,
    ...SHADOWS.small,
  },
  categoryContainer: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  categoryChip: {
    marginRight: SPACING.sm,
    backgroundColor: COLORS.surface,
  },
  selectedCategoryChip: {
    backgroundColor: COLORS.primary,
  },
  categoryChipText: {
    color: COLORS.text,
  },
  selectedCategoryChipText: {
    color: COLORS.textLight,
  },
  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.md,
  },
  sortLabel: {
    ...TYPOGRAPHY.body2,
    marginRight: SPACING.sm,
  },
  sortButton: {
    borderColor: COLORS.primary,
  },
  listContainer: {
    flex: 1,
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
  retryButton: {
    backgroundColor: COLORS.buttonPrimary,
  },
  protocolCard: {
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.md,
    borderRadius: 12,
    ...SHADOWS.small,
  },
  protocolContent: {
    padding: SPACING.sm,
  },
  protocolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  protocolLogo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SPACING.md,
    backgroundColor: COLORS.surface,
  },
  protocolInfo: {
    flex: 1,
  },
  protocolName: {
    ...TYPOGRAPHY.heading4,
    marginBottom: SPACING.xs,
  },
  categoryIndicator: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primary,
    height: 24,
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
  riskLow: {
    color: 'green',
  },
  riskMedium: {
    color: '#FFA500', // Orange
  },
  riskMediumHigh: {
    color: '#FF6347', // Tomato
  },
  riskHigh: {
    color: 'red',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl,
  },
  emptyStateText: {
    ...TYPOGRAPHY.body1,
    marginBottom: SPACING.md,
  },
  resetButton: {
    backgroundColor: COLORS.buttonPrimary,
  },
  bottomSpacing: {
    height: SPACING.xxl,
  },
});

export default YieldListScreen;
