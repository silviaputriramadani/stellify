export type UserProfile = {
  id: string;
  username: string;
  email: string;
  created_at: string;
};

export type Message = {
  id: string;
  target_username: string;
  text: string | null;
  flower: string | null;
  song_title: string | null;
  song_file: string | null;
  lyrics: string | null;
  created_at: string;
};

export type Song = {
  id: number;
  title: string;
  artist: string;
  file: string;
  emoji: string;
};

export type Flower = {
  id: string;
  label: string;
  emoji: string;
  color: string;
  svgFile: string;
};
