import {createClient} from '@supabase/supabase-js';

const supabaseUrl = 'https://hfasoucojpcdssjocerq.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhmYXNvdWNvanBjZHNzam9jZXJxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE3MTM0OTAsImV4cCI6MjA5NzI4OTQ5MH0.JGESphL9bedRr0k5L0Ehabku_LIJS0JXiKsXi64Jxgs';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface Playlist {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  cover_image: string | null;
  created_at: string;
  updated_at: string;
}

export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: number;
  cover_image: string;
  audio_url: string;
  preview_url: string | null;
}

export interface PlaylistTrack {
  id: string;
  playlist_id: string;
  track_id: string;
  position: number;
  added_at: string;
}

export interface SavedTrack {
  id: string;
  user_id: string;
  track_id: string;
  added_at: string;
}
