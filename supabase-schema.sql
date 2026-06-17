-- Spotify Clone Database Schema for Supabase

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX profiles_id_idx ON profiles(id);
CREATE INDEX profiles_email_idx ON profiles(email);

-- Playlists table
CREATE TABLE playlists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  cover_image TEXT,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX playlists_user_id_idx ON playlists(user_id);
CREATE INDEX playlists_is_public_idx ON playlists(is_public);

-- Tracks table
CREATE TABLE tracks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  album TEXT,
  duration INTEGER NOT NULL, -- in seconds
  cover_image TEXT,
  audio_url TEXT NOT NULL,
  preview_url TEXT,
  genre TEXT,
  release_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX tracks_title_idx ON tracks(title);
CREATE INDEX tracks_artist_idx ON tracks(artist);
CREATE INDEX tracks_album_idx ON tracks(album);
CREATE INDEX tracks_genre_idx ON tracks(genre);

-- Playlist tracks junction table
CREATE TABLE playlist_tracks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  playlist_id UUID REFERENCES playlists(id) ON DELETE CASCADE NOT NULL,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE NOT NULL,
  position INTEGER NOT NULL,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(playlist_id, track_id)
);

-- Create indexes
CREATE INDEX playlist_tracks_playlist_id_idx ON playlist_tracks(playlist_id);
CREATE INDEX playlist_tracks_track_id_idx ON playlist_tracks(track_id);
CREATE INDEX playlist_tracks_position_idx ON playlist_tracks(playlist_id, position);

-- Saved tracks table (user's liked songs)
CREATE TABLE saved_tracks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE NOT NULL,
  added_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, track_id)
);

-- Create indexes
CREATE INDEX saved_tracks_user_id_idx ON saved_tracks(user_id);
CREATE INDEX saved_tracks_track_id_idx ON saved_tracks(track_id);

-- Recently played table
CREATE TABLE recently_played (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE NOT NULL,
  played_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX recently_played_user_id_idx ON recently_played(user_id);
CREATE INDEX recently_played_track_id_idx ON recently_played(track_id);
CREATE INDEX recently_played_played_at_idx ON recently_played(user_id, played_at DESC);

-- Artists table
CREATE TABLE artists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  image_url TEXT,
  bio TEXT,
  genre TEXT,
  followers INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX artists_name_idx ON artists(name);
CREATE INDEX artists_genre_idx ON artists(genre);

-- Albums table
CREATE TABLE albums (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  artist_id UUID REFERENCES artists(id) ON DELETE SET NULL,
  cover_image TEXT,
  release_date DATE,
  genre TEXT,
  total_tracks INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create indexes
CREATE INDEX albums_title_idx ON albums(title);
CREATE INDEX albums_artist_id_idx ON albums(artist_id);
CREATE INDEX albums_genre_idx ON albums(genre);

-- Update tracks to reference albums
ALTER TABLE tracks ADD COLUMN album_id UUID REFERENCES albums(id) ON DELETE SET NULL;
CREATE INDEX tracks_album_id_idx ON tracks(album_id);

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE playlists ENABLE ROW LEVEL SECURITY;
ALTER TABLE playlist_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE recently_played ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Playlists policies
CREATE POLICY "Users can view own playlists" ON playlists
  FOR SELECT USING (user_id = auth.uid() OR is_public = true);

CREATE POLICY "Users can create own playlists" ON playlists
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own playlists" ON playlists
  FOR UPDATE USING (user_id = auth.uid());

CREATE POLICY "Users can delete own playlists" ON playlists
  FOR DELETE USING (user_id = auth.uid());

-- Playlist tracks policies
CREATE POLICY "Users can view playlist tracks" ON playlist_tracks
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM playlists 
      WHERE playlists.id = playlist_tracks.playlist_id 
      AND (playlists.user_id = auth.uid() OR playlists.is_public = true)
    )
  );

CREATE POLICY "Users can add tracks to own playlists" ON playlist_tracks
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM playlists 
      WHERE playlists.id = playlist_tracks.playlist_id 
      AND playlists.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can remove tracks from own playlists" ON playlist_tracks
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM playlists 
      WHERE playlists.id = playlist_tracks.playlist_id 
      AND playlists.user_id = auth.uid()
    )
  );

-- Saved tracks policies
CREATE POLICY "Users can view own saved tracks" ON saved_tracks
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can save tracks" ON saved_tracks
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can remove saved tracks" ON saved_tracks
  FOR DELETE USING (user_id = auth.uid());

-- Recently played policies
CREATE POLICY "Users can view own recently played" ON recently_played
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert recently played" ON recently_played
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own recently played" ON recently_played
  FOR DELETE USING (user_id = auth.uid());

-- Public access for tracks, artists, albums (read-only)
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE artists ENABLE ROW LEVEL SECURITY;
ALTER TABLE albums ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view tracks" ON tracks
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view artists" ON artists
  FOR SELECT USING (true);

CREATE POLICY "Anyone can view albums" ON albums
  FOR SELECT USING (true);

-- Functions for automatic timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for automatic timestamps
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_playlists_updated_at BEFORE UPDATE ON playlists
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (NEW.id, NEW.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Sample data (optional - for testing)
-- Insert sample artists
INSERT INTO artists (name, image_url, bio, genre, followers) VALUES
  ('The Weeknd', 'https://picsum.photos/200/200?random=100', 'Canadian singer, songwriter, and record producer', 'R&B', 50000000),
  ('Drake', 'https://picsum.photos/200/200?random=101', 'Canadian rapper, singer, and songwriter', 'Hip-Hop', 60000000),
  ('Taylor Swift', 'https://picsum.photos/200/200?random=102', 'American singer-songwriter', 'Pop', 70000000),
  ('Ed Sheeran', 'https://picsum.photos/200/200?random=103', 'English singer-songwriter', 'Pop', 55000000);

-- Insert sample albums
INSERT INTO albums (title, artist_id, cover_image, release_date, genre, total_tracks) VALUES
  ('After Hours', (SELECT id FROM artists WHERE name = 'The Weeknd'), 'https://picsum.photos/300/300?random=200', '2020-03-20', 'R&B', 14),
  ('Scorpion', (SELECT id FROM artists WHERE name = 'Drake'), 'https://picsum.photos/300/300?random=201', '2018-06-29', 'Hip-Hop', 25),
  ('Lover', (SELECT id FROM artists WHERE name = 'Taylor Swift'), 'https://picsum.photos/300/300?random=202', '2019-08-23', 'Pop', 18),
  ('Divide', (SELECT id FROM artists WHERE name = 'Ed Sheeran'), 'https://picsum.photos/300/300?random=203', '2017-03-03', 'Pop', 12);

-- Insert sample tracks
INSERT INTO tracks (title, artist, album, album_id, duration, cover_image, audio_url, preview_url, genre, release_date) VALUES
  ('Blinding Lights', 'The Weeknd', 'After Hours', (SELECT id FROM albums WHERE title = 'After Hours'), 200, 'https://picsum.photos/400/400?random=300', 'https://example.com/audio1.mp3', 'https://example.com/preview1.mp3', 'R&B', '2020-03-20'),
  ('Gods Plan', 'Drake', 'Scorpion', (SELECT id FROM albums WHERE title = 'Scorpion'), 198, 'https://picsum.photos/400/400?random=301', 'https://example.com/audio2.mp3', 'https://example.com/preview2.mp3', 'Hip-Hop', '2018-06-29'),
  ('Lover', 'Taylor Swift', 'Lover', (SELECT id FROM albums WHERE title = 'Lover'), 210, 'https://picsum.photos/400/400?random=302', 'https://example.com/audio3.mp3', 'https://example.com/preview3.mp3', 'Pop', '2019-08-23'),
  ('Shape of You', 'Ed Sheeran', 'Divide', (SELECT id FROM albums WHERE title = 'Divide'), 234, 'https://picsum.photos/400/400?random=303', 'https://example.com/audio4.mp3', 'https://example.com/preview4.mp3', 'Pop', '2017-03-03');
