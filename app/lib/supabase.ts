import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database schema (for reference):
/*
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  username TEXT UNIQUE,
  avatar_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE progress (
  user_id UUID REFERENCES profiles(id),
  completed_situations INT[],
  known_words TEXT[],
  game_scores JSONB,
  streak INT DEFAULT 0,
  last_study_date DATE,
  total_words_learned INT DEFAULT 0,
  voice_attempts INT DEFAULT 0,
  confidence_level INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE community_posts (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  category TEXT,
  title TEXT,
  content TEXT,
  tags TEXT[],
  likes INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE daily_challenge_completions (
  user_id UUID REFERENCES profiles(id),
  challenge_day DATE,
  response TEXT,
  completed_at TIMESTAMP DEFAULT NOW(),
  PRIMARY KEY (user_id, challenge_day)
);
*/
