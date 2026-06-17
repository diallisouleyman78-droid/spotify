import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {theme} from '../../theme';

const {width} = Dimensions.get('window');

const SearchScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories] = useState([
    {id: '1', name: 'Podcasts', color: '#E13300', image: 'https://picsum.photos/100/100?random=20'},
    {id: '2', name: 'Live Events', color: '#7358FF', image: 'https://picsum.photos/100/100?random=21'},
    {id: '3', name: 'Made For You', color: '#1E3264', image: 'https://picsum.photos/100/100?random=22'},
    {id: '4', name: 'New Releases', color: '#E8115B', image: 'https://picsum.photos/100/100?random=23'},
    {id: '5', name: 'Pop', color: '#148A08', image: 'https://picsum.photos/100/100?random=24'},
    {id: '6', name: 'Hip-Hop', color: '#BC5900', image: 'https://picsum.photos/100/100?random=25'},
    {id: '7', name: 'Rock', color: '#E91429', image: 'https://picsum.photos/100/100?random=26'},
    {id: '8', name: 'Latin', color: '#E1118C', image: 'https://picsum.photos/100/100?random=27'},
    {id: '9', name: 'R&B', color: '#503750', image: 'https://picsum.photos/100/100?random=28'},
    {id: '10', name: 'K-Pop', color: '#8400E7', image: 'https://picsum.photos/100/100?random=29'},
    {id: '11', name: 'Country', color: '#D84000', image: 'https://picsum.photos/100/100?random=30'},
    {id: '12', name: 'Indie', color: '#27856A', image: 'https://picsum.photos/100/100?random=31'},
  ]);

  const browseAll = [
    {id: '1', name: 'Podcasts', color: '#E13300'},
    {id: '2', name: 'Live Events', color: '#7358FF'},
    {id: '3', name: 'Made For You', color: '#1E3264'},
    {id: '4', name: 'New Releases', color: '#E8115B'},
    {id: '5', name: 'Pop', color: '#148A08'},
    {id: '6', name: 'Hip-Hop', color: '#BC5900'},
    {id: '7', name: 'Rock', color: '#E91429'},
    {id: '8', name: 'Latin', color: '#E1118C'},
    {id: '9', name: 'R&B', color: '#503750'},
    {id: '10', name: 'K-Pop', color: '#8400E7'},
    {id: '11', name: 'Country', color: '#D84000'},
    {id: '12', name: 'Indie', color: '#27856A'},
    {id: '13', name: 'Electronic', color: '#DC148C'},
    {id: '14', name: 'Classical', color: '#BA5D07'},
    {id: '15', name: 'Jazz', color: '#1E3264'},
    {id: '16', name: 'Workout', color: '#E61E32'},
  ];

  const renderCategory = (item: any, index: number) => {
    const isEven = index % 2 === 0;
    return (
      <TouchableOpacity
        key={item.id}
        style={[
          styles.categoryCard,
          {
            backgroundColor: item.color,
            marginRight: isEven ? theme.spacing.md : 0,
          },
        ]}
        onPress={() => {}}>
        <Text style={styles.categoryName}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <View style={styles.searchBar}>
          <Icon
            name="magnify"
            size={24}
            color={theme.colors.textPrimary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Artists, songs, or podcasts"
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Browse all</Text>
        <View style={styles.categoriesGrid}>
          {browseAll.map((item, index) => renderCategory(item, index))}
        </View>
        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchBarContainer: {
    padding: theme.spacing.md,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.textPrimary,
    borderRadius: 4,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
  },
  searchIcon: {
    marginRight: theme.spacing.md,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.md,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.md,
  },
  categoryCard: {
    width: (width - theme.spacing.xl * 2 - theme.spacing.md) / 2,
    height: 120,
    borderRadius: 4,
    marginBottom: theme.spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  categoryName: {
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  spacer: {
    height: 100,
  },
});

export default SearchScreen;
