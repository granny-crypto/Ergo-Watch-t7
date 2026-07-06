import express from "express";

const app = express();
app.use(express.json());

// Path translation and correction middleware for local and Vercel environments
app.use((req, res, next) => {
  let url = req.url;

  // 1. If running on Vercel, x-matched-path contains the original URL requested
  const matchedPath = req.headers["x-matched-path"];
  if (matchedPath && typeof matchedPath === "string") {
    const queryStart = req.url.indexOf("?");
    const query = queryStart !== -1 ? req.url.substring(queryStart) : "";
    url = matchedPath + query;
  }

  // 2. Strip Vercel serverless file paths if they got prepended (e.g. /api/index.ts/movies/popular)
  url = url.replace(/^\/api\/index\.(ts|js)/, "/api");
  url = url.replace(/^\/index\.(ts|js)/, "");

  // 3. Ensure API prefixing is intact for frontend matching
  if (!url.startsWith("/api/") && (url.startsWith("/movies/") || url.startsWith("/tv/") || url.startsWith("/debug-tmdb"))) {
    url = `/api${url}`;
  }

  req.url = url;
  next();
});

// The credentials supplied by the user with standard fallbacks
const DEFAULT_API_KEY = "e60640e48770b7fa9625a13c4fffb27c";
const DEFAULT_READ_ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlNjA2NDBlNDg3NzBiN2ZhOTYyNWExM2M0ZmZmYjI3YyIsIm5iZiI6MTc4MTgwNjMwMy40NTQwMDAyLCJzdWIiOiI2YTM0MzRkZjIyYjZmYmQwZTA1MmMxNzAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.640SWObNE5j7AIOq-Xqqd1_R0qq1XqNNJ6XXQ5wkldw";

const TMDB_API_KEY = process.env.TMDB_API_KEY || DEFAULT_API_KEY;
const TMDB_READ_ACCESS_TOKEN = process.env.TMDB_READ_ACCESS_TOKEN || DEFAULT_READ_ACCESS_TOKEN;

const FALLBACK_MOVIES = [
  {
    id: 438631,
    title: "Dune: Part One",
    original_title: "Dune",
    overview: "Paul Atreides, a brilliant and gifted young man born into a great destiny beyond his understanding, must travel to the most dangerous planet in the universe to ensure the future of his family and his people. As malevolent forces explode into conflict over the planet's exclusive supply of the most precious resource in existence, only those who can conquer their own fear will survive.",
    poster_path: "/gDzOcq0pfeCeqMBwKIJlSmQpjkZ.jpg",
    backdrop_path: "/zRKQW58MBEY078AxkHxEJzUskCl.jpg",
    release_date: "2021-09-15",
    vote_average: 7.8,
    vote_count: 9812,
    genre_ids: [878, 12],
    popularity: 120.5,
    tagline: "Beyond fear, destiny awaits.",
    runtime: 155,
    videos: [
      {
        id: "dune_trailer",
        key: "n9xhJrPXop4",
        name: "Official Main Trailer",
        site: "YouTube",
        type: "Trailer",
        official: true
      },
      {
        id: "dune_imax",
        key: "8g18jFHCLsc",
        name: "Official IMAX Trailer",
        site: "YouTube",
        type: "Trailer",
        official: true
      }
    ]
  },
  {
    id: 157336,
    title: "Interstellar",
    original_title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage. A masterpiece of physics, sound design, and narrative scope.",
    poster_path: "/yQvGrMoipbRoddT0ZR8tPoR7NfX.jpg",
    backdrop_path: "/2ssWTSVklAEc98frZUQhgtGHx7s.jpg",
    release_date: "2014-11-05",
    vote_average: 8.4,
    vote_count: 32541,
    genre_ids: [12, 18, 878],
    popularity: 98.4,
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    runtime: 169,
    videos: [
      {
        id: "interstellar_trailer",
        key: "zSWdZAIBO0g",
        name: "Main Trailer #3",
        site: "YouTube",
        type: "Trailer",
        official: true
      },
      {
        id: "interstellar_anniversary",
        key: "2LqzF5WauAw",
        name: "10th Anniversary Trailer",
        site: "YouTube",
        type: "Teaser",
        official: true
      }
    ]
  },
  {
    id: 872585,
    title: "Oppenheimer",
    original_title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II. A high-contrast character study that was captured on large-format film, showcasing the dawn of the nuclear era and its subsequent political fallout.",
    poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop_path: "/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg",
    release_date: "2023-07-19",
    vote_average: 8.1,
    vote_count: 5621,
    genre_ids: [18, 36],
    popularity: 110.2,
    tagline: "The world forever changes.",
    runtime: 180,
    videos: [
      {
        id: "oppenheimer_trailer",
        key: "uYPbbksJxIg",
        name: "Official IMAX Trailer",
        site: "YouTube",
        type: "Trailer",
        official: true
      }
    ]
  },
  {
    id: 335984,
    title: "Blade Runner 2049",
    original_title: "Blade Runner 2049",
    overview: "Thirty years after the events of the first film, a new blade runner, LAPD Officer K, unearths a long-buried secret that has the potential to plunge what's left of society into chaos. Roger Deakins' cinematography shines on this sci-fi magnum opus.",
    poster_path: "/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    backdrop_path: "/mVr0UiqyltcfqxbAUcLl9zWL8ah.jpg",
    release_date: "2017-10-04",
    vote_average: 7.5,
    vote_count: 12590,
    genre_ids: [878, 18],
    popularity: 75.3,
    tagline: "There is still a page left.",
    runtime: 164,
    videos: [
      {
        id: "br_trailer",
        key: "gCcx85zLy_4",
        name: "Teaser Trailer",
        site: "YouTube",
        type: "Teaser",
        official: true
      },
      {
        id: "br_main_trailer",
        key: "dZOaI_Fn5o4",
        name: "Official Main Trailer",
        site: "YouTube",
        type: "Trailer",
        official: true
      }
    ]
  },
  {
    id: 27205,
    title: "Inception",
    original_title: "Inception",
    overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the sub-conscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    poster_path: "/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg",
    backdrop_path: "/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    release_date: "2010-07-15",
    vote_average: 8.3,
    vote_count: 34502,
    genre_ids: [28, 878, 12],
    popularity: 88.7,
    tagline: "Your mind is the scene of the crime.",
    runtime: 148,
    videos: [
      {
        id: "inception_trailer",
        key: "YoHD9XEInc0",
        name: "Main Trailer",
        site: "YouTube",
        type: "Trailer",
        official: true
      }
    ]
  }
];

const FALLBACK_TV_SERIES = [
  {
    id: 1396,
    title: "Breaking Bad",
    original_title: "Breaking Bad",
    overview: "Walter White, a chemistry teacher, discovers he has cancer and decides to get into the meth-making business to repay his medical debts. His priorities begin to change when he partners with Jesse Pinkman.",
    poster_path: "/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
    backdrop_path: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    release_date: "2008-01-20",
    vote_average: 8.9,
    vote_count: 14200,
    genre_ids: [18, 80],
    popularity: 150.4,
    tagline: "Remember my name.",
    media_type: "tv"
  },
  {
    id: 66732,
    title: "Stranger Things",
    original_title: "Stranger Things",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    poster_path: "/uOOtwVbSr4QDjAGIifLDwpb2Pdl.jpg",
    backdrop_path: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    release_date: "2016-07-15",
    vote_average: 8.6,
    vote_count: 16500,
    genre_ids: [18, 878, 9648],
    popularity: 140.2,
    tagline: "One summer can change everything.",
    media_type: "tv"
  },
  {
    id: 100088,
    title: "The Last of Us",
    original_title: "The Last of Us",
    overview: "Twenty years after modern civilization has been destroyed, Joel, a hardened survivor, is hired to smuggle Ellie, a 14-year-old girl, out of an oppressive quarantine zone.",
    poster_path: "/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg",
    backdrop_path: "/acevLdSl5I2MK5RYAm7gwAndt1w.jpg",
    release_date: "2023-01-15",
    vote_average: 8.7,
    vote_count: 4500,
    genre_ids: [18, 10759, 10765],
    popularity: 130.5,
    tagline: "When you're lost in the darkness, look for the light.",
    media_type: "tv"
  },
  {
    id: 1399,
    title: "Game of Thrones",
    original_title: "Game of Thrones",
    overview: "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war. All while a very ancient evil awakens in the farthest North.",
    poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    backdrop_path: "/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg",
    release_date: "2011-04-17",
    vote_average: 8.4,
    vote_count: 22000,
    genre_ids: [18, 10759, 10765],
    popularity: 180.1,
    tagline: "Winter is coming.",
    media_type: "tv"
  },
  {
    id: 70523,
    title: "Dark",
    original_title: "Dark",
    overview: "A missing child sets four families on a frantic hunt for answers as they unearth a mind-bending mystery that spans three generations.",
    poster_path: "/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    backdrop_path: "/3jDXL4Xvj3AzDOF6UH1xeyHW8MH.jpg",
    release_date: "2017-12-01",
    vote_average: 8.4,
    vote_count: 5000,
    genre_ids: [18, 9648, 878],
    popularity: 90.3,
    tagline: "The question is not where. But when.",
    media_type: "tv"
  }
];

const FALLBACK_TV_DETAILS: Record<number, any> = {
  1396: {
    id: 1396,
    name: "Breaking Bad",
    overview: "Walter White, a chemistry teacher, discovers he has cancer and decides to get into the meth-making business...",
    seasons: [
      { season_number: 1, name: "Season 1", episode_count: 7 },
      { season_number: 2, name: "Season 2", episode_count: 13 },
      { season_number: 3, name: "Season 3", episode_count: 13 }
    ]
  },
  66732: {
    id: 66732,
    name: "Stranger Things",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments...",
    seasons: [
      { season_number: 1, name: "Season 1", episode_count: 8 },
      { season_number: 2, name: "Season 2", episode_count: 9 }
    ]
  },
  100088: {
    id: 100088,
    name: "The Last of Us",
    overview: "Twenty years after modern civilization has been destroyed...",
    seasons: [
      { season_number: 1, name: "Season 1", episode_count: 9 }
    ]
  },
  1399: {
    id: 1399,
    name: "Game of Thrones",
    overview: "Seven noble families fight for control of the mythical land of Westeros...",
    seasons: [
      { season_number: 1, name: "Season 1", episode_count: 10 },
      { season_number: 2, name: "Season 2", episode_count: 10 }
    ]
  },
  70523: {
    id: 70523,
    name: "Dark",
    overview: "A missing child sets four families on a frantic hunt for answers...",
    seasons: [
      { season_number: 1, name: "Season 1", episode_count: 10 },
      { season_number: 2, name: "Season 2", episode_count: 10 }
    ]
  }
};

const FALLBACK_TV_SEASON_DETAILS: Record<string, any> = {
  "1396-1": {
    season_number: 1,
    episodes: [
      { episode_number: 1, name: "Pilot", runtime: 58, overview: "Diagnosed with terminal lung cancer, chemistry teacher Walter White teams up with former student Jesse Pinkman to cook and sell crystal meth." },
      { episode_number: 2, name: "Cat's in the Bag...", runtime: 48, overview: "Walt and Jesse clean up after the chemical mishap in the desert and face a dilemma regarding the survivors." },
      { episode_number: 3, name: "...And the Bag's in the River", runtime: 53, overview: "Walter struggles to decide whether to kill the captive Krazy-8, while Jesse tries to dispose of Emilio's body." },
      { episode_number: 4, name: "Cancer Man", runtime: 48, overview: "Walt tells his family about his cancer, and Jesse visits his parents, only to find himself in trouble again." },
      { episode_number: 5, name: "Gray Matter", runtime: 48, overview: "Walt rejects financial help from former partners Elliott and Gretchen, deciding instead to continue cooking meth." },
      { episode_number: 6, name: "Crazy Handful of Nothin'", runtime: 48, overview: "Walt adopts the persona 'Heisenberg' and confronts the ruthless drug lord Tuco Salamanca." },
      { episode_number: 7, name: "A No-Rough-Stuff-Type Deal", runtime: 47, overview: "Walt and Jesse strike a deal with Tuco but realize they need to steal a chemical precursor to meet production demands." }
    ]
  },
  "66732-1": {
    season_number: 1,
    episodes: [
      { episode_number: 1, name: "Chapter One: The Vanishing of Will Byers", runtime: 48, overview: "On his way home from a friend's house, young Will Byers encounters a terrifying creature and vanishes into thin air." },
      { episode_number: 2, name: "Chapter Two: The Weirdo on Maple Street", runtime: 55, overview: "A mysterious young girl with a shaved head wanders into a local diner. Lucas, Dustin, and Mike start searching for Will." },
      { episode_number: 3, name: "Chapter Three: Holly, Jolly", runtime: 51, overview: "An anxious Joyce tries to communicate with Will via Christmas lights, while Eleven has flashbacks of her captivity." },
      { episode_number: 4, name: "Chapter Four: The Body", runtime: 50, overview: "Refusing to believe Will is dead, Joyce searches for more clues, while the boys give Eleven a makeover." }
    ]
  },
  "100088-1": {
    season_number: 1,
    episodes: [
      { episode_number: 1, name: "When You're Lost in the Darkness", runtime: 81, overview: "In 2003, a parasitic fungal outbreak devastates the world. Twenty years later, Joel and Tess are tasked with a vital smuggling run." },
      { episode_number: 2, name: "Infected", runtime: 52, overview: "Joel, Tess, and Ellie navigate the ruins of Boston, facing mutated infected as they head to the state house." },
      { episode_number: 3, name: "Long, Long Time", runtime: 75, overview: "The story of survivalists Bill and Frank, who build an isolated sanctuary in a deserted town over several years." }
    ]
  },
  "1399-1": {
    season_number: 1,
    episodes: [
      { episode_number: 1, name: "Winter Is Coming", runtime: 62, overview: "King Robert Baratheon travels to Winterfell to ask his old friend Ned Stark to become his Hand of the King." },
      { episode_number: 2, name: "The Kingsroad", runtime: 55, overview: "Ned leaves Winterfell with his daughters, while Jon Snow heads north to join the Night's Watch at the Wall." },
      { episode_number: 3, name: "Lord Snow", runtime: 58, overview: "Ned Stark arrives in King's Landing to find a corrupt and bankrupt court, while Catelyn travels in secret." }
    ]
  },
  "70523-1": {
    season_number: 1,
    episodes: [
      { episode_number: 1, name: "Secrets", runtime: 51, overview: "The disappearance of a local teenager in Winden triggers fear and recalls similar mysterious events from 1986." },
      { episode_number: 2, name: "Lies", runtime: 44, overview: "When a body is found in the woods, police discover strange relics, and Jonas uncovers a hidden map in his father's room." },
      { episode_number: 3, name: "Past and Present", runtime: 46, overview: "In 1986, young Mads Nielsen has been missing for a month, and a young Ulrich is arrested by police." }
    ]
  }
};

function generateDynamicFallbackSeasons(tvShowId: number, title: string) {
  return {
    id: tvShowId,
    name: title,
    overview: `An intriguing multi-season narrative following the events and characters of ${title}.`,
    seasons: [
      { season_number: 1, name: "Season 1: Discovery", episode_count: 6 },
      { season_number: 2, name: "Season 2: Escalation", episode_count: 6 }
    ]
  };
}

function generateDynamicFallbackEpisodes(tvShowId: number, seasonNumber: number, title: string) {
  return {
    season_number: seasonNumber,
    episodes: [
      { episode_number: 1, name: "The Setup Protocol", runtime: 45, overview: `An enigmatic introduction to the worlds of ${title}, establishing key characters and hidden conflicts.` },
      { episode_number: 2, name: "Expanding Horizons", runtime: 48, overview: `Unforeseen revelations shake the core foundation as characters in ${title} explore dangerous territory.` },
      { episode_number: 3, name: "The Rising Tension", runtime: 50, overview: `Secrets are compromised when a sudden event forces an alliance between previous rivals in ${title}.` },
      { episode_number: 4, name: "Middle Ground Crisis", runtime: 44, overview: "The stakes are raised to the absolute limit. A critical decision must be made before time runs out." },
      { episode_number: 5, name: "Turning the Tide", runtime: 52, overview: `A deep-dive backstory explains how the elements of ${title} collided to form this mysterious narrative.` },
      { episode_number: 6, name: "The Final Breakthrough", runtime: 56, overview: `Characters prepare for the ultimate confrontation, rallying resources and bracing for a heavy toll.` }
    ]
  };
}

function mapTvToMovie(tv: any) {
  return {
    id: tv.id,
    title: tv.name || tv.title || "Untitled Series",
    original_title: tv.original_name || tv.original_title || "Untitled Series",
    overview: tv.overview || "",
    poster_path: tv.poster_path || null,
    backdrop_path: tv.backdrop_path || null,
    release_date: tv.first_air_date || tv.release_date || "N/A",
    vote_average: tv.vote_average || 0,
    vote_count: tv.vote_count || 0,
    genre_ids: tv.genre_ids || [],
    popularity: tv.popularity || 0,
    tagline: tv.tagline || "",
    media_type: "tv" as const
  };
}

function mapMovieToMovie(m: any) {
  return {
    ...m,
    media_type: "movie" as const
  };
}

// Reusable fetch model with auto-try logic
async function tmdbFetch(endpoint: string, params: Record<string, string> = {}) {
  const buildUrl = (useToken: boolean, customKey?: string) => {
    const urlObj = new URL(`https://api.themoviedb.org/3${endpoint}`);
    Object.entries(params).forEach(([k, v]) => urlObj.searchParams.set(k, v));
    const apiKeyToUse = customKey || process.env.TMDB_API_KEY || DEFAULT_API_KEY;
    if (!useToken && apiKeyToUse) {
      urlObj.searchParams.set("api_key", apiKeyToUse);
    }
    return urlObj.toString();
  };

  // List of attempts we want to try in order of preference
  const attempts: Array<{
    name: string;
    action: () => Promise<any>;
    applicable: boolean;
  }> = [
    // 1. User's own Read Access Token (if defined in env)
    {
      name: "User Read Access Token",
      applicable: !!process.env.TMDB_READ_ACCESS_TOKEN,
      action: async () => {
        const url = buildUrl(true);
        const res = await fetch(url, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`
          }
        });
        if (res.ok) return await res.json();
        throw new Error(`User Read Token status: ${res.status}`);
      }
    },
    // 2. User's own API Key (if defined in env)
    {
      name: "User API Key",
      applicable: !!process.env.TMDB_API_KEY,
      action: async () => {
        const url = buildUrl(false, process.env.TMDB_API_KEY);
        const res = await fetch(url, {
          headers: { Accept: "application/json" }
        });
        if (res.ok) return await res.json();
        throw new Error(`User API Key status: ${res.status}`);
      }
    },
    // 3. Fallback Read Access Token
    {
      name: "Fallback Read Access Token",
      applicable: !!DEFAULT_READ_ACCESS_TOKEN,
      action: async () => {
        const url = buildUrl(true);
        const res = await fetch(url, {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${DEFAULT_READ_ACCESS_TOKEN}`
          }
        });
        if (res.ok) return await res.json();
        throw new Error(`Fallback Read Token status: ${res.status}`);
      }
    },
    // 4. Fallback API Key
    {
      name: "Fallback API Key",
      applicable: !!DEFAULT_API_KEY,
      action: async () => {
        const url = buildUrl(false, DEFAULT_API_KEY);
        const res = await fetch(url, {
          headers: { Accept: "application/json" }
        });
        if (res.ok) return await res.json();
        throw new Error(`Fallback API Key status: ${res.status}`);
      }
    }
  ];

  for (const attempt of attempts) {
    if (attempt.applicable) {
      try {
        return await attempt.action();
      } catch (err: any) {
        console.warn(`TMDB fetch attempt [${attempt.name}] failed:`, err.message || err);
      }
    }
  }

  throw new Error("All TMDB credential attempts failed or were unauthorized.");
}

// API Route: Get popular movies
app.get("/api/movies/popular", async (req, res) => {
  try {
    const data = await tmdbFetch("/movie/popular", { language: "en-US", page: "1" });
    const results = (data.results || []).map(mapMovieToMovie);
    res.json({ ...data, results, demo_mode: false });
  } catch (error: any) {
    console.warn("Falling back to fallback popular movies collection");
    res.json({ results: FALLBACK_MOVIES.map(mapMovieToMovie), demo_mode: true });
  }
});

// API Route: Get trending movies
app.get("/api/movies/trending", async (req, res) => {
  try {
    const data = await tmdbFetch("/trending/movie/week", { language: "en-US" });
    const results = (data.results || []).map(mapMovieToMovie);
    res.json({ ...data, results, demo_mode: false });
  } catch (error: any) {
    console.warn("Falling back to fallback trending movies collection");
    res.json({ results: FALLBACK_MOVIES.map(mapMovieToMovie), demo_mode: true });
  }
});

// API Route: Get dynamic recommendations based on list of IDs from My List
app.get("/api/movies/recommendations", async (req, res) => {
  const idsQuery = req.query.ids;
  if (!idsQuery) {
    return res.json({ results: [] });
  }

  const ids = String(idsQuery).split(",").map(Number).filter(id => !isNaN(id));
  if (ids.length === 0) {
    return res.json({ results: [] });
  }

  try {
    // Fetch up to the last 4 items added to the list to prevent request flooding
    const selectedIds = ids.slice(-4);
    const allRecommendations: any[] = [];
    const seenIds = new Set<number>();

    const fetchPromises = selectedIds.map(async (id) => {
      try {
        // Attempt movie recommendations first
        try {
          const data = await tmdbFetch(`/movie/${id}/recommendations`, { language: "en-US", page: "1" });
          if (data && data.results && data.results.length > 0) {
            return (data.results || []).map(mapMovieToMovie);
          }
        } catch (e) {
          // Silence & fallback to tv
        }

        // Attempt TV recommendations next
        try {
          const data = await tmdbFetch(`/tv/${id}/recommendations`, { language: "en-US", page: "1" });
          if (data && data.results && data.results.length > 0) {
            return (data.results || []).map(mapTvToMovie);
          }
        } catch (e) {
          // Silence
        }
        return [];
      } catch (err) {
        console.error(`Failed to fetch recommendations for ID ${id}`, err);
        return [];
      }
    });

    const resultsArray = await Promise.all(fetchPromises);
    for (const list of resultsArray) {
      for (const item of list) {
        if (item && !seenIds.has(item.id)) {
          seenIds.add(item.id);
          allRecommendations.push(item);
        }
      }
    }

    if (allRecommendations.length === 0) {
      // Simple fallback
      const fallbacks = [...FALLBACK_MOVIES.map(mapMovieToMovie), ...FALLBACK_TV_SERIES];
      res.json({ results: fallbacks.slice(0, 12) });
    } else {
      // Sort by popularity and slice
      allRecommendations.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
      res.json({ results: allRecommendations.slice(0, 24) });
    }
  } catch (error: any) {
    console.warn("Falling back to fallback curated list for recommendations:", error.message || error);
    const fallbacks = [...FALLBACK_MOVIES.map(mapMovieToMovie), ...FALLBACK_TV_SERIES];
    res.json({ results: fallbacks.slice(0, 12) });
  }
});

// API Route: Search movies and TV series unified (multi-search)
app.get("/api/movies/search", async (req, res) => {
  const query = req.query.query;
  if (!query) {
     return res.status(400).json({ error: "Query parameter is required" });
  }
  try {
    const data = await tmdbFetch("/search/multi", {
      query: String(query),
      language: "en-US",
      page: "1"
    });
    
    const results = (data.results || [])
      .map((item: any) => {
        if (item.media_type === "tv") {
          return mapTvToMovie(item);
        } else if (item.media_type === "movie") {
          return mapMovieToMovie(item);
        }
        return null;
      })
      .filter((item: any) => item !== null);

    res.json({ ...data, results });
  } catch (error: any) {
    console.warn("Falling back to unified local filter search");
    const cleanQuery = String(query).toLowerCase();
    
    const filteredMovies = FALLBACK_MOVIES.filter(
      (m) =>
        m.title.toLowerCase().includes(cleanQuery) ||
        m.overview.toLowerCase().includes(cleanQuery)
    ).map(mapMovieToMovie);

    const filteredTv = FALLBACK_TV_SERIES.filter(
      (t) =>
        t.title.toLowerCase().includes(cleanQuery) ||
        t.overview.toLowerCase().includes(cleanQuery)
    );

    res.json({ results: [...filteredMovies, ...filteredTv] });
  }
});

// API Route: Get specific movie details
app.get("/api/movies/:id", async (req, res) => {
  const movieId = req.params.id;
  try {
    const data = await tmdbFetch(`/movie/${movieId}`, { language: "en-US" });
    res.json(mapMovieToMovie(data));
  } catch (error: any) {
    // Find inside fallback list
    const mock = FALLBACK_MOVIES.find((m) => m.id === Number(movieId));
    if (mock) {
      res.json(mapMovieToMovie(mock));
    } else {
      res.status(404).json({ error: "Cinematic material not found" });
    }
  }
});

// API Route: Get specific movie videos (trailers, etc.)
app.get("/api/movies/:id/videos", async (req, res) => {
  const movieId = req.params.id;
  try {
    const data = await tmdbFetch(`/movie/${movieId}/videos`, { language: "en-US" });
    res.json(data);
  } catch (error: any) {
    const mock = FALLBACK_MOVIES.find((m) => m.id === Number(movieId));
    if (mock) {
      res.json({ results: mock.videos });
    } else {
      res.json({ results: [] });
    }
  }
});

// API Route: Get popular TV Series
app.get("/api/tv/popular", async (req, res) => {
  try {
    const data = await tmdbFetch("/tv/popular", { language: "en-US", page: "1" });
    const results = (data.results || []).map(mapTvToMovie);
    res.json({ ...data, results, demo_mode: false });
  } catch (error: any) {
    console.warn("Falling back to fallback popular TV collection");
    res.json({ results: FALLBACK_TV_SERIES, demo_mode: true });
  }
});

// API Route: Get trending TV Series
app.get("/api/tv/trending", async (req, res) => {
  try {
    const data = await tmdbFetch("/trending/tv/week", { language: "en-US" });
    const results = (data.results || []).map(mapTvToMovie);
    res.json({ ...data, results, demo_mode: false });
  } catch (error: any) {
    console.warn("Falling back to fallback trending TV collection");
    res.json({ results: FALLBACK_TV_SERIES, demo_mode: true });
  }
});

// API Route: Get specific TV Show details (including seasons list)
app.get("/api/tv/:id", async (req, res) => {
  const tvId = req.params.id;
  try {
    const data = await tmdbFetch(`/tv/${tvId}`, { language: "en-US" });
    res.json(data);
  } catch (error: any) {
    console.warn(`Falling back for TV details of ID: ${tvId}`);
    const mock = FALLBACK_TV_DETAILS[Number(tvId)];
    if (mock) {
      res.json(mock);
    } else {
      // Find TV show name in fallback series list
      const tvShow = FALLBACK_TV_SERIES.find((t) => t.id === Number(tvId));
      const title = tvShow ? tvShow.title : "Series";
      res.json(generateDynamicFallbackSeasons(Number(tvId), title));
    }
  }
});

// API Route: Get specific TV Show season details (episodes list)
app.get("/api/tv/:id/season/:season_number", async (req, res) => {
  const tvId = req.params.id;
  const seasonNum = req.params.season_number;
  try {
    const data = await tmdbFetch(`/tv/${tvId}/season/${seasonNum}`, { language: "en-US" });
    res.json(data);
  } catch (error: any) {
    console.warn(`Falling back for TV season details of ID: ${tvId}, Season: ${seasonNum}`);
    const key = `${tvId}-${seasonNum}`;
    const mock = FALLBACK_TV_SEASON_DETAILS[key];
    if (mock) {
      res.json(mock);
    } else {
      const tvShow = FALLBACK_TV_SERIES.find((t) => t.id === Number(tvId));
      const title = tvShow ? tvShow.title : "Series";
      res.json(generateDynamicFallbackEpisodes(Number(tvId), Number(seasonNum), title));
    }
  }
});

// API Route: Debug TMDB connectivity and environment variables
app.get("/api/debug-tmdb", async (req, res) => {
  const maskString = (str: string | undefined) => {
    if (!str) return "NOT_SET";
    if (str.length <= 8) return "*".repeat(str.length);
    return `${str.substring(0, 4)}...${str.substring(str.length - 4)}`;
  };

  const info = {
    env: {
      TMDB_API_KEY_configured: !!process.env.TMDB_API_KEY,
      TMDB_API_KEY_value: maskString(process.env.TMDB_API_KEY),
      TMDB_READ_ACCESS_TOKEN_configured: !!process.env.TMDB_READ_ACCESS_TOKEN,
      TMDB_READ_ACCESS_TOKEN_value: maskString(process.env.TMDB_READ_ACCESS_TOKEN),
      NODE_ENV: process.env.NODE_ENV
    },
    attempts: [] as any[]
  };

  // Test 1: Custom User Read Token
  if (process.env.TMDB_READ_ACCESS_TOKEN) {
    try {
      const url = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
      const start = Date.now();
      const testRes = await fetch(url, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${process.env.TMDB_READ_ACCESS_TOKEN}`
        }
      });
      const duration = Date.now() - start;
      const json = await testRes.json().catch(() => ({}));
      info.attempts.push({
        name: "User Read Access Token",
        status: testRes.status,
        ok: testRes.ok,
        responseTimeMs: duration,
        error_code: json.status_code,
        error_message: json.status_message
      });
    } catch (err: any) {
      info.attempts.push({
        name: "User Read Access Token",
        error: err.message || err
      });
    }
  }

  // Test 2: Custom User API Key
  if (process.env.TMDB_API_KEY) {
    try {
      const url = `https://api.themoviedb.org/3/movie/popular?api_key=${process.env.TMDB_API_KEY}&language=en-US&page=1`;
      const start = Date.now();
      const testRes = await fetch(url);
      const duration = Date.now() - start;
      const json = await testRes.json().catch(() => ({}));
      info.attempts.push({
        name: "User API Key",
        status: testRes.status,
        ok: testRes.ok,
        responseTimeMs: duration,
        error_code: json.status_code,
        error_message: json.status_message
      });
    } catch (err: any) {
      info.attempts.push({
        name: "User API Key",
        error: err.message || err
      });
    }
  }

  // Test 3: Fallback Read Token
  try {
    const url = "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1";
    const start = Date.now();
    const testRes = await fetch(url, {
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${DEFAULT_READ_ACCESS_TOKEN}`
      }
    });
    const duration = Date.now() - start;
    const json = await testRes.json().catch(() => ({}));
    info.attempts.push({
      name: "Fallback Read Access Token",
      status: testRes.status,
      ok: testRes.ok,
      responseTimeMs: duration,
      error_code: json.status_code,
      error_message: json.status_message
    });
  } catch (err: any) {
    info.attempts.push({
      name: "Fallback Read Access Token",
      error: err.message || err
    });
  }

  // Test 4: Fallback API Key
  try {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${DEFAULT_API_KEY}&language=en-US&page=1`;
    const start = Date.now();
    const testRes = await fetch(url);
    const duration = Date.now() - start;
    const json = await testRes.json().catch(() => ({}));
    info.attempts.push({
      name: "Fallback API Key",
      status: testRes.status,
      ok: testRes.ok,
      responseTimeMs: duration,
      error_code: json.status_code,
      error_message: json.status_message
    });
  } catch (err: any) {
    info.attempts.push({
      name: "Fallback API Key",
      error: err.message || err
    });
  }

  res.json(info);
});

export default app;
