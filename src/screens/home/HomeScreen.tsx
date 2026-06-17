import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

import {theme} from '../../theme';

const {width} = Dimensions.get('window');

const HomeScreen: React.FC = () => {
  const navigation = useNavigation();

  // Mock data - will be replaced with Supabase data
  const recentlyPlayed = [
    {id: '1', title: 'Liked Songs', image: 'https://picsum.photos/200/200?random=1', type: 'Playlist'},
    {id: '2', title: 'Daily Mix 1', image: 'https://picsum.photos/200/200?random=2', type: 'Playlist'},
    {id: '3', title: 'Discover Weekly', image: 'https://picsum.photos/200/200?random=3', type: 'Playlist'},
    {id: '4', title: 'Release Radar', image: 'https://picsum.photos/200/200?random=4', type: 'Playlist'},
    {id: '5', title: 'On Repeat', image: 'https://picsum.photos/200/200?random=5', type: 'Playlist'},
    {id: '6', title: 'Repeat Rewind', image: 'https://picsum.photos/200/200?random=6', type: 'Playlist'},
  ];

  const madeForYou = [
    {id: '1', title: 'Daily Mix 1', description: 'Drake, Post Malone, The Weeknd', image: 'https://picsum.photos/300/300?random=7'},
    {id: '2', title: 'Daily Mix 2', description: 'Ed Sheeran, Justin Bieber, Shawn Mendes', image: 'https://picsum.photos/300/300?random=8'},
    {id: '3', title: 'Daily Mix 3', description: 'Taylor Swift, Adele, Sam Smith', image: 'https://picsum.photos/300/300?random=9'},
    {id: '4', title: 'Daily Mix 4', description: 'Coldplay, Imagine Dragons, OneRepublic', image: 'https://picsum.photos/300/300?random=10'},
  ];

  const popularPlaylists = [
    {id: '1', title: 'Today\'s Top Hits', description: 'The hottest 50 right now', image: 'https://picsum.photos/300/300?random=11'},
    {id: '2', title: 'RapCaviar', description: 'New music from Drake, Travis Scott', image: 'https://picsum.photos/300/300?random=12'},
    {id: '3', title: 'All Out 2010s', description: 'The biggest songs of the 2010s', image: 'https://picsum.photos/300/300?random=13'},
    {id: '4', title: 'Rock Classics', description: 'Rock legends & epic songs', image: 'https://picsum.photos/300/300?random=14'},
  ];

  const renderRecentlyPlayed = () => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Recently played</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {recentlyPlayed.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.recentlyPlayedItem}
            onPress={() => {}}>
            <Image source={{uri: item.image}} style={styles.recentlyPlayedImage} />
            <Text style={styles.recentlyPlayedTitle}>{item.title}</Text>
            <Text style={styles.recentlyPlayedType}>{item.type}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderPlaylistCard = (item: any, index: number) => (
    <TouchableOpacity
      key={item.id}
      style={styles.playlistCard}
      onPress={() => {}}>
      <Image source={{uri: item.image}} style={styles.playlistImage} />
      <Text style={styles.playlistTitle}>{item.title}</Text>
      <Text style={styles.playlistDescription} numberOfLines={2}>
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="cog-outline" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="bell-outline" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="clock-outline" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Icon name="account-circle-outline" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.greetingSection}>
        <Text style={styles.greeting}>Good evening</Text>
        <View style={styles.quickAccessGrid}>
          {recentlyPlayed.slice(0, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.quickAccessItem}
              onPress={() => {}}>
              <Image source={{uri: item.image}} style={styles.quickAccessImage} />
              <Text style={styles.quickAccessTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {renderRecentlyPlayed()}

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Made for you</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Show all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {madeForYou.map((item, index) => renderPlaylistCard(item, index))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular playlists</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>Show all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {popularPlaylists.map((item, index) => renderPlaylistCard(item, index))}
        </ScrollView>
      </View>

      <View style={styles.spacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  iconButton: {
    marginLeft: theme.spacing.lg,
  },
  greetingSection: {
    padding: theme.spacing.md,
  },
  greeting: {
    fontSize: theme.typography.fontSize.xxl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.lg,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickAccessItem: {
    width: (width - theme.spacing.xl * 2) / 2,
    marginBottom: theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceHighlight,
    borderRadius: 4,
    padding: theme.spacing.sm,
  },
  quickAccessImage: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  quickAccessTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
    marginLeft: theme.spacing.sm,
    flex: 1,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    paddingHorizontal: theme.spacing.md,
  },
  seeAll: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
  },
  recentlyPlayedItem: {
    marginRight: theme.spacing.md,
    width: 150,
  },
  recentlyPlayedImage: {
    width: 150,
    height: 150,
    borderRadius: 4,
  },
  recentlyPlayedTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
    marginTop: theme.spacing.sm,
  },
  recentlyPlayedType: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    marginTop: theme.spacing.xs,
  },
  playlistCard: {
    width: 160,
    marginRight: theme.spacing.md,
  },
  playlistImage: {
    width: 160,
    height: 160,
    borderRadius: 4,
  },
  playlistTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.md,
    fontWeight: theme.typography.fontWeight.bold,
    marginTop: theme.spacing.sm,
  },
  playlistDescription: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.sm,
    marginTop: theme.spacing.xs,
  },
  spacer: {
    height: 100,
  },
});

export default HomeScreen;
