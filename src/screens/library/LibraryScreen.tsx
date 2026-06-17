import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {theme} from '../../theme';

const LibraryScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState<'playlists' | 'artists' | 'albums'>('playlists');

  const playlists = [
    {id: '1', title: 'Liked Songs', type: 'Playlist', owner: 'You', image: 'https://picsum.photos/100/100?random=40'},
    {id: '2', title: 'Daily Mix 1', type: 'Playlist', owner: 'Spotify', image: 'https://picsum.photos/100/100?random=41'},
    {id: '3', title: 'Discover Weekly', type: 'Playlist', owner: 'Spotify', image: 'https://picsum.photos/100/100?random=42'},
    {id: '4', title: 'Summer Vibes', type: 'Playlist', owner: 'You', image: 'https://picsum.photos/100/100?random=43'},
    {id: '5', title: 'Workout Mix', type: 'Playlist', owner: 'You', image: 'https://picsum.photos/100/100?random=44'},
    {id: '6', title: 'Chill Beats', type: 'Playlist', owner: 'You', image: 'https://picsum.photos/100/100?random=45'},
  ];

  const artists = [
    {id: '1', name: 'Drake', type: 'Artist', image: 'https://picsum.photos/100/100?random=50'},
    {id: '2', name: 'The Weeknd', type: 'Artist', image: 'https://picsum.photos/100/100?random=51'},
    {id: '3', name: 'Taylor Swift', type: 'Artist', image: 'https://picsum.photos/100/100?random=52'},
    {id: '4', name: 'Ed Sheeran', type: 'Artist', image: 'https://picsum.photos/100/100?random=53'},
  ];

  const albums = [
    {id: '1', title: 'Scorpion', artist: 'Drake', type: 'Album', image: 'https://picsum.photos/100/100?random=60'},
    {id: '2', title: 'After Hours', artist: 'The Weeknd', type: 'Album', image: 'https://picsum.photos/100/100?random=61'},
    {id: '3', title: 'Lover', artist: 'Taylor Swift', type: 'Album', image: 'https://picsum.photos/100/100?random=62'},
    {id: '4', title: 'Divide', artist: 'Ed Sheeran', type: 'Album', image: 'https://picsum.photos/100/100?random=63'},
  ];

  const renderLibraryItem = (item: any) => (
    <TouchableOpacity
      key={item.id}
      style={styles.libraryItem}
      onPress={() => {}}>
      <Image source={{uri: item.image}} style={styles.libraryItemImage} />
      <View style={styles.libraryItemInfo}>
        <Text style={styles.libraryItemTitle}>{item.title || item.name}</Text>
        <Text style={styles.libraryItemSubtitle}>
          {item.type} • {item.owner || item.artist}
        </Text>
      </View>
      <TouchableOpacity style={styles.libraryItemMenu}>
        <Icon name="dots-vertical" size={24} color={theme.colors.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderContent = () => {
    switch (selectedTab) {
      case 'playlists':
        return playlists.map(renderLibraryItem);
      case 'artists':
        return artists.map(renderLibraryItem);
      case 'albums':
        return albums.map(renderLibraryItem);
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="arrow-left" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.searchBar}>
          <Icon
            name="magnify"
            size={20}
            color={theme.colors.textPrimary}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search in Your Library"
            placeholderTextColor={theme.colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="plus" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'playlists' && styles.activeTab]}
          onPress={() => setSelectedTab('playlists')}>
          <Text
            style={[
              styles.tabText,
              selectedTab === 'playlists' && styles.activeTabText,
            ]}>
            Playlists
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'artists' && styles.activeTab]}
          onPress={() => setSelectedTab('artists')}>
          <Text
            style={[
              styles.tabText,
              selectedTab === 'artists' && styles.activeTabText,
            ]}>
            Artists
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, selectedTab === 'albums' && styles.activeTab]}
          onPress={() => setSelectedTab('albums')}>
          <Text
            style={[
              styles.tabText,
              selectedTab === 'albums' && styles.activeTabText,
            ]}>
            Albums
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderContent()}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  iconButton: {
    padding: theme.spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceHighlight,
    borderRadius: 4,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginHorizontal: theme.spacing.md,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.sm,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    backgroundColor: theme.colors.background,
  },
  tab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.md,
    borderRadius: 16,
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: theme.colors.surfaceHighlight,
  },
  tabText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
  },
  activeTabText: {
    color: theme.colors.textPrimary,
  },
  content: {
    flex: 1,
    padding: theme.spacing.md,
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  libraryItemImage: {
    width: 56,
    height: 56,
    borderRadius: 4,
  },
  libraryItemInfo: {
    flex: 1,
    marginLeft: theme.spacing.md,
  },
  libraryItemTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.bold,
  },
  libraryItemSubtitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    marginTop: 2,
  },
  libraryItemMenu: {
    padding: theme.spacing.sm,
  },
  spacer: {
    height: 100,
  },
});

export default LibraryScreen;
