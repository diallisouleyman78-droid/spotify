import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import Slider from '@react-native-community/slider';
import {useNavigation} from '@react-navigation/native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import LinearGradient from 'react-native-linear-gradient';

import {theme} from '../../theme';

const {width, height} = Dimensions.get('window');

const PlayerScreen: React.FC = () => {
  const navigation = useNavigation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.3);
  const [isLiked, setIsLiked] = useState(false);

  // Mock track data
  const track = {
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    coverImage: 'https://picsum.photos/400/400?random=100',
    duration: '3:20',
    currentTime: '1:02',
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f0f23']}
      style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}>
          <Icon name="chevron-down" size={32} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>PLAYING FROM PLAYLIST</Text>
          <Text style={styles.headerSubtitle}>Discover Weekly</Text>
        </View>
        <TouchableOpacity style={styles.headerButton}>
          <Icon name="dots-horizontal" size={24} color={theme.colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.albumArtContainer}>
        <Image source={{uri: track.coverImage}} style={styles.albumArt} />
      </View>

      <View style={styles.trackInfo}>
        <View style={styles.trackInfoLeft}>
          <Text style={styles.trackTitle}>{track.title}</Text>
          <Text style={styles.trackArtist}>{track.artist}</Text>
        </View>
        <TouchableOpacity onPress={handleLike}>
          <Icon
            name={isLiked ? 'heart' : 'heart-outline'}
            size={32}
            color={isLiked ? theme.colors.spotifyGreen : theme.colors.textPrimary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.progressContainer}>
        <Slider
          style={styles.progressBar}
          minimumValue={0}
          maximumValue={1}
          value={progress}
          onValueChange={setProgress}
          minimumTrackTintColor={theme.colors.textPrimary}
          maximumTrackTintColor={theme.colors.textSecondary}
          thumbTintColor={theme.colors.textPrimary}
        />
        <View style={styles.timeLabels}>
          <Text style={styles.timeText}>{track.currentTime}</Text>
          <Text style={styles.timeText}>{track.duration}</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="shuffle-variant" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="skip-previous" size={40} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.playButton}
          onPress={handlePlayPause}>
          <Icon
            name={isPlaying ? 'pause' : 'play'}
            size={40}
            color={theme.colors.background}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="skip-next" size={40} color={theme.colors.textPrimary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.controlButton}>
          <Icon name="repeat" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomControls}>
        <TouchableOpacity style={styles.bottomButton}>
          <Icon name="share-variant" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomButton}>
          <Icon name="playlist-play" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bottomButton}>
          <Icon name="speaker" size={24} color={theme.colors.textSecondary} />
        </TouchableOpacity>
      </View>
    </LinearGradient>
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
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.lg,
  },
  headerButton: {
    padding: theme.spacing.sm,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
  },
  headerSubtitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
    marginTop: 2,
  },
  albumArtContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.xl,
    marginVertical: theme.spacing.xxl,
  },
  albumArt: {
    width: width - theme.spacing.xxl * 2,
    height: width - theme.spacing.xxl * 2,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  trackInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  trackInfoLeft: {
    flex: 1,
  },
  trackTitle: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
  },
  trackArtist: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
    marginTop: 4,
  },
  progressContainer: {
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xl,
  },
  progressBar: {
    width: '100%',
    height: 4,
  },
  timeLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.sm,
  },
  timeText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.medium,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
    marginBottom: theme.spacing.xxl,
  },
  controlButton: {
    padding: theme.spacing.sm,
  },
  playButton: {
    backgroundColor: theme.colors.textPrimary,
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  bottomButton: {
    padding: theme.spacing.sm,
  },
});

export default PlayerScreen;
