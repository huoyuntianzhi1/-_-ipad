export type Mood = 'happy' | 'neutral' | 'sad';
export type Weather = 'sunny' | 'cloudy' | 'rainy' | 'snowy';

export interface DiaryEntry {
  id: string; // YYYY-MM-DD
  date: string; // YYYY-MM-DD
  mood: Mood;
  weather: Weather;
  event: string;
  imageUrl?: string; // User uploaded image (base64)
  infographicUrl?: string; // Generated cartoon image (base64)
  createdAt: number;
}
