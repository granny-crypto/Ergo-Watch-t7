/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  tagline?: string;
  runtime?: number;
  media_type?: "movie" | "tv";
}

export interface TMDBVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface CapabilityCard {
  title: string;
  iconName: "image" | "movie" | "lightbulb";
  tags: string[];
  body: string;
}

export interface ContinueWatchingItem {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  media_type: "movie" | "tv";
  last_watched_at: number;
  currentSeason?: number;
  currentEpisode?: number;
  currentEpisodeName?: string;
  progressPercent: number;
}

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  pfpId: string; // preloaded pfp ID
  createdAt: number;
}

export interface UserAccount {
  username: string;
  passwordHash: string; // simple password stored securely in local storage
  displayName: string;
  pfpId: string;
}

export interface PreloadedPfp {
  id: string;
  name: string;
  emoji: string;
  gradient: string;
}


