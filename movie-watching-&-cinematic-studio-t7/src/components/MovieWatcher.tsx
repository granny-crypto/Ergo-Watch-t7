import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Movie, TMDBVideo, ContinueWatchingItem, UserAccount } from "../types";
import { Search, Play, X, Star, Calendar, Clock, Film, AlertCircle, ExternalLink, RotateCcw } from "lucide-react";

interface MovieWatcherProps {
  isOpen: boolean;
  onClose: () => void;
  initialMovie?: Movie | null;
  onProgressUpdate?: () => void;
  activeUser?: UserAccount | null;
}

export interface Episode {
  episode_number: number;
  name: string;
  overview: string;
  runtime: number;
  air_date?: string;
}

export interface Season {
  season_number: number;
  name: string;
  episodes: Episode[];
}

export function getSeasonsForMovie(movie: Movie): Season[] {
  const title = movie.title || "";
  const isInterstellar = title.toLowerCase().includes("interstellar");
  const isDune = title.toLowerCase().includes("dune");
  const isOppenheimer = title.toLowerCase().includes("oppenheimer");
  const isBladeRunner = title.toLowerCase().includes("blade runner") || title.toLowerCase().includes("2049");
  const isInception = title.toLowerCase().includes("inception");

  if (isInterstellar) {
    return [
      {
        season_number: 1,
        name: "Season 1: Gravity & Blight",
        episodes: [
          { episode_number: 1, name: "The Dust and the Farm", runtime: 48, overview: "In a dying world where blight threatens humanity's crops, Cooper unearths a gravity anomaly in his daughter's bedroom." },
          { episode_number: 2, name: "The Secret Installation", runtime: 52, overview: "Cooper and Murph are led to a classified underground facility, discovering that the remnants of NASA are preparing a voyage through a wormhole." },
          { episode_number: 3, name: "Lazarus Departures", runtime: 45, overview: "The crew of the Endurance bids painful farewells to their loved ones as they embark on an unprecedented interstellar journey." },
          { episode_number: 4, name: "Miller's Relativistic Waves", runtime: 58, overview: "On a water-logged world orbiting the massive black hole Gargantua, seconds cost years as the crew encounters massive tidal waves." },
          { episode_number: 5, name: "Mann's Ice Plateau", runtime: 55, overview: "Cooper and Brand land on a cold, desolate ice world to rescue Dr. Mann, unaware of the deception that lies ahead." },
          { episode_number: 6, name: "The Event Horizon Crossing", runtime: 50, overview: "As fuel runs critically low, Cooper makes a devastating choice to drop into the black hole to collect crucial quantum data." },
          { episode_number: 7, name: "The Tesseract Dimension", runtime: 62, overview: "Cooper finds himself inside a five-dimensional construct behind Murph's bookshelf, communicating across time with gravity." },
          { episode_number: 8, name: "The Ghost of the Past", runtime: 65, overview: "Murph solves the equation using the quantum data sent through the watch, leading to the evacuation of Earth and Cooper's rescue near Saturn." }
        ]
      },
      {
        season_number: 2,
        name: "Season 2: Gargantua's Echoes",
        episodes: [
          { episode_number: 1, name: "Echoes in the Void", runtime: 44, overview: "The narrative shifts to the aftermath of Cooper's rescue as researchers try to understand the message in the watch." },
          { episode_number: 2, name: "Saturn Station Diaries", runtime: 47, overview: "The struggles of building human civilisations inside orbital gravity rings near Saturn become painfully apparent." },
          { episode_number: 3, name: "Chasing Edmunds", runtime: 56, overview: "Amelia Brand begins her lone colonization effort on Edmunds' habitable planet, facing extreme solitude." },
          { episode_number: 4, name: "The Quantum Bridge", runtime: 51, overview: "Back on Earth, Cooper repairs a vintage ship, determined to return through the wormhole to find Amelia." }
        ]
      }
    ];
  }

  if (isDune) {
    return [
      {
        season_number: 1,
        name: "Season 1: Spice & Sand",
        episodes: [
          { episode_number: 1, name: "Leaving Caladan", runtime: 50, overview: "House Atreides prepares to depart their ocean homeworld Caladan for the desert planet Arrakis, also known as Dune." },
          { episode_number: 2, name: "The Spice Harvester", runtime: 48, overview: "Duke Leto learns the treacherous political landscape of Arrakis and observes the immense power and danger of the Spice." },
          { episode_number: 3, name: "The Hunter-Seeker", runtime: 44, overview: "A deadly assassin device infiltrates the Atreides residency, forcing Paul to rely on his emerging Bene Gesserit training." },
          { episode_number: 4, name: "Betrayal in the Night", runtime: 58, overview: "Dr. Yueh's tragic bargain with House Harkonnen compromises Arrakis' shields, plunging the residency into bloody conflict." },
          { episode_number: 5, name: "The Escape into the Storm", runtime: 52, overview: "Paul and Lady Jessica flee the Harkonnen forces, piloting an ornithopter directly into Arrakis' catastrophic sandstorms." },
          { episode_number: 6, name: "Meeting the Fremen", runtime: 49, overview: "Wandering deep in the desert sands, Paul and Jessica encounter Stilgar's troop, meeting the mysterious warrior girl Chani." },
          { episode_number: 7, name: "The Water of Life", runtime: 55, overview: "Lady Jessica faces a dangerous ritual to become the Fremen Reverend Mother, while Paul undergoes his own trials." },
          { episode_number: 8, name: "The Lisan al-Gaib", runtime: 60, overview: "Paul embraces his prophecy, rallying the Fremen legions to challenge the Harkonnen oppression and reclaim Arrakis." }
        ]
      }
    ];
  }

  if (isOppenheimer) {
    return [
      {
        season_number: 1,
        name: "Season 1: Fission Fields",
        episodes: [
          { episode_number: 1, name: "Göttingen Theory", runtime: 46, overview: "Young Robert Oppenheimer travels to Germany to study quantum physics, meeting the masterminds of a scientific revolution." },
          { episode_number: 2, name: "The Berkeley Circles", runtime: 50, overview: "Establishing the theoretical physics department at Berkeley, Oppenheimer becomes involved with leftist movements and complex romances." },
          { episode_number: 3, name: "General Groves' Mandate", runtime: 48, overview: "Colonel Leslie Groves recruits Oppenheimer to head the highly confidential Manhattan Project, scouting the remote desert of Los Alamos." },
          { episode_number: 4, name: "The Gadget Construction", runtime: 54, overview: "Scientists gather from across the globe in a race against Nazi Germany, navigating intense isolation and ethical crises." },
          { episode_number: 5, name: "Trinity Test Sunrise", runtime: 60, overview: "Tensions reach a boiling point as the team prepares the historic Trinity test detonation amid torrential desert storms." },
          { episode_number: 6, name: "The Atomic Flashback", runtime: 52, overview: "In the wake of Hiroshima and Nagasaki, Oppenheimer confronts the horrifying magnitude of his creation and meets President Truman." },
          { episode_number: 7, name: "The Gray Board Hearing", runtime: 55, overview: "At the height of the Red Scare, Lewis Strauss orchestrates a security hearing to strip Oppenheimer of his political influence." },
          { episode_number: 8, name: "The Eternal Flame", runtime: 58, overview: "Oppenheimer reflects on the scientific trigger of nuclear fire, wondering if his team started a chain reaction that will destroy the world." }
        ]
      }
    ];
  }

  if (isBladeRunner) {
    return [
      {
        season_number: 1,
        name: "Season 1: Synthetic Replicas",
        episodes: [
          { episode_number: 1, name: "K-9's Unearthing", runtime: 47, overview: "Officer K, a synthetic blade runner for the LAPD, retires an old replicant model and discovers a box buried beneath a dead tree." },
          { episode_number: 2, name: "The Wallace Archives", runtime: 51, overview: "Investigating the child's remains, K searches the database of Niander Wallace's massive corporate temple." },
          { episode_number: 3, name: "The Projection of Joi", runtime: 49, overview: "At home, K's holographic companion Joi tries to comfort him as he doubts his own artificial memories." },
          { episode_number: 4, name: "The Orphanage Search", runtime: 53, overview: "K travels to the desolate waste ruins of San Francisco's scrap yard orphanage to find matching records." },
          { episode_number: 5, name: "The Radioactive Casino", runtime: 55, overview: "Following radiation signatures, K enters the dusty, amber-hued remains of Las Vegas, encountering Rick Deckard." },
          { episode_number: 6, name: "Wallace's Capture", runtime: 50, overview: "Luv, Wallace's ruthless replicant enforcer, ambushes K and abducts Deckard to extract the child's identity." },
          { episode_number: 7, name: "The Memory Maker", runtime: 52, overview: "K learns the true identity of Deckard's daughter, realizing his memories were real, but they belonged to someone else." },
          { episode_number: 8, name: "Snowfall on the Steps", runtime: 58, overview: "K fights Luv on a drowning seawall to save Deckard, leading him to a scientific laboratory to reunite with his daughter." }
        ]
      }
    ];
  }

  if (isInception) {
    return [
      {
        season_number: 1,
        name: "Season 1: Dream Architectures",
        episodes: [
          { episode_number: 1, name: "The Extraction Standard", runtime: 48, overview: "Cobb and Arthur fail to extract secrets from Saito's subconscious, discovering that the target is testing their abilities." },
          { episode_number: 2, name: "Designing the Labyrinth", runtime: 52, overview: "Cobb recruits Ariadne, a brilliant young student, teaching her the rules of physics-bending dream physics." },
          { episode_number: 3, name: "The Chemist's Sedative", runtime: 46, overview: "The team unites with Yusuf and Eames to forge identities and formulate a multi-layered sleep sedative." },
          { episode_number: 4, name: "Layer 1: The Rainy City", runtime: 50, overview: "The team initiates inception on Robert Fischer, but are immediately attacked by his subconscious security details." },
          { episode_number: 5, name: "Layer 2: The Grand Hotel", runtime: 54, overview: "In Arthur's dream level, Cobb convinces Fischer that his mind is being infiltrated, leading him deeper down." },
          { episode_number: 6, name: "Layer 3: The Snowy Fortress", runtime: 52, overview: "Eames defends an alpine fortress while Cobb and Ariadne attempt to break Fischer into the vault." },
          { episode_number: 7, name: "The Limbo Collapse", runtime: 56, overview: "Cobb and Ariadne enter the infinite unformed city of Limbo to find Fischer and Saito before they rot forever." },
          { episode_number: 8, name: "The Spinning Totem", runtime: 58, overview: "Cobb awakens on an airplane, reunites with his children in America, and watches a spinning top on a table." }
        ]
      }
    ];
  }

  // Generic generator for other movies
  return [
    {
      season_number: 1,
      name: "Season 1: Origin Core",
      episodes: [
        { episode_number: 1, name: "The Setup Protocol", runtime: 45, overview: `An enigmatic introduction to the worlds of ${title}, establishing key characters and hidden conflicts.` },
        { episode_number: 2, name: "Expanding Horizons", runtime: 48, overview: `Unforeseen revelations shake the core foundation as characters in ${title} explore dangerous territory.` },
        { episode_number: 3, name: "The Rising Tension", runtime: 50, overview: `Secrets are compromised when a sudden event forces an alliance between previous rivals in ${title}.` },
        { episode_number: 4, name: "Middle Ground Crisis", runtime: 44, overview: "The stakes are raised to the absolute limit. A critical decision must be made before time runs out." },
        { episode_number: 5, name: "Turning the Tide", runtime: 52, overview: `A deep-dive backstory explains how the elements of ${title} collided to form this mysterious narrative.` },
        { episode_number: 6, name: "The Final Breakthrough", runtime: 56, overview: `Characters prepare for the ultimate confrontation, rallying resources and bracing for a heavy toll.` }
      ]
    },
    {
      season_number: 2,
      name: "Season 2: Re-Projection",
      episodes: [
        { episode_number: 1, name: "A New Chapter", runtime: 46, overview: `The aftermath of the major conflict opens up new possibilities and dangerous new paths for ${title}.` },
        { episode_number: 2, name: "Complex Alliances", runtime: 51, overview: "New entities arrive, putting the previous balance of power in jeopardy as rules are rewritten." },
        { episode_number: 3, name: "The Climax Arc", runtime: 55, overview: `The season wraps up with a high-fidelity confrontation that will forever alter the destiny of ${title}.` }
      ]
    }
  ];
}

const highlightText = (text: string, query: string) => {
  const safeText = typeof text === "string" ? text : "";
  if (!query || !query.trim()) return <span>{safeText}</span>;
  const escapedQuery = query.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
  const regex = new RegExp(`(${escapedQuery})`, "gi");
  const parts = safeText.split(regex);
  return (
    <span>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <mark key={i} className="bg-amber-500/25 text-amber-400 rounded-sm font-semibold border-b border-amber-400/40 px-[2px] py-[0.5px]">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
};

export default function MovieWatcher({ isOpen, onClose, initialMovie, onProgressUpdate, activeUser }: MovieWatcherProps) {
  const storageKey = activeUser ? `ergowatch_continue_watching_${activeUser.username}` : "ergowatch_continue_watching";
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Selection
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedMovieVideos, setSelectedMovieVideos] = useState<TMDBVideo[]>([]);
  const [selectedVideoKey, setSelectedVideoKey] = useState<string | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [playerMode, setPlayerMode] = useState<"movie" | "trailer">("movie");
  const [movieSource, setMovieSource] = useState<string>("vidsrc-me");
  const [isSandboxActive, setIsSandboxActive] = useState<boolean>(false);
  const [isNestedIframe, setIsNestedIframe] = useState<boolean>(false);

  // Format selector and episodes
  const [isTvMode, setIsTvMode] = useState<boolean>(false);
  const [currentSeason, setCurrentSeason] = useState<number>(1);
  const [currentEpisode, setCurrentEpisode] = useState<number>(1);

  // Dynamic seasons and episodes from database
  const [seasonsList, setSeasonsList] = useState<any[]>([]);
  const [episodesList, setEpisodesList] = useState<any[]>([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState<boolean>(false);

  // Netflix-style Autoplay & Player state
  const [showAutoplayOverlay, setShowAutoplayOverlay] = useState<boolean>(false);
  const [autoplaySecondsLeft, setAutoplaySecondsLeft] = useState<number>(8);
  const [playerKey, setPlayerKey] = useState<number>(0);

  // Detect whether running in nested iframe environment (AI Studio sandbox preview widget)
  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsNestedIframe(window.self !== window.top);
    }
  }, []);

  // Fetch trending movies on open
  useEffect(() => {
    if (isOpen) {
      fetchTrending();
      if (initialMovie) {
        selectMovie(initialMovie);
      }
    } else {
      // Clear states on close
      setSearchQuery("");
      setSelectedMovie(null);
      setSelectedMovieVideos([]);
      setSelectedVideoKey(null);
      setPlayerMode("movie");
      setMovieSource("vidsrc-me");
      setIsTvMode(false);
      setCurrentSeason(1);
      setCurrentEpisode(1);
      setSeasonsList([]);
      setEpisodesList([]);
      setShowAutoplayOverlay(false);
      setAutoplaySecondsLeft(8);
    }
  }, [isOpen, initialMovie]);

  const fetchTrending = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/movies/trending");
      if (!res.ok) {
        throw new Error("Failed to load trending movies");
      }
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      fetchTrending();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/movies/search?query=${encodeURIComponent(searchQuery)}`);
      if (!res.ok) {
        throw new Error("No results found or server error");
      }
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err: any) {
      setError(err.message || "Search failed");
    } finally {
      setLoading(false);
    }
  };

  const saveProgress = (
    movie: Movie,
    isTv: boolean,
    seasonNum?: number,
    episodeNum?: number,
    episodes?: any[]
  ) => {
    if (!movie) return;
    try {
      const stored = localStorage.getItem(storageKey);
      let list: ContinueWatchingItem[] = stored ? JSON.parse(stored) : [];
      
      const existingIndex = list.findIndex((item) => item.id === movie.id);
      
      let progress = 15;
      if (existingIndex !== -1) {
        progress = list[existingIndex].progressPercent;
        if (isTv && (list[existingIndex].currentEpisode !== episodeNum || list[existingIndex].currentSeason !== seasonNum)) {
          progress = 15;
        }
      } else {
        progress = Math.floor(Math.random() * 15) + 10;
      }

      let epName = "";
      if (isTv && episodeNum && episodes && episodes.length > 0) {
        const ep = episodes.find((e) => e.episode_number === episodeNum);
        if (ep) {
          epName = ep.name;
        }
      }

      const item: ContinueWatchingItem = {
        id: movie.id,
        title: movie.title,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        media_type: isTv ? "tv" : "movie",
        last_watched_at: Date.now(),
        currentSeason: isTv ? seasonNum : undefined,
        currentEpisode: isTv ? episodeNum : undefined,
        currentEpisodeName: isTv && epName ? epName : undefined,
        progressPercent: progress,
      };

      if (existingIndex !== -1) {
        list.splice(existingIndex, 1);
      }
      list.unshift(item);

      if (list.length > 12) {
        list = list.slice(0, 12);
      }

      localStorage.setItem(storageKey, JSON.stringify(list));
      if (onProgressUpdate) {
        onProgressUpdate();
      }
    } catch (err) {
      console.error("Error saving progress:", err);
    }
  };

  const fetchEpisodes = async (
    tvId: number,
    seasonNum: number,
    activeEpisodeNum: number = currentEpisode,
    movieContext?: Movie
  ) => {
    setLoadingEpisodes(true);
    try {
      const res = await fetch(`/api/tv/${tvId}/season/${seasonNum}`);
      if (res.ok) {
        const data = await res.json();
        const eps = data.episodes || [];
        setEpisodesList(eps);
        
        const targetMovie = movieContext || selectedMovie;
        if (targetMovie) {
          saveProgress(targetMovie, true, seasonNum, activeEpisodeNum, eps);
        }
      }
    } catch (err) {
      console.error("Error fetching episodes:", err);
    } finally {
      setLoadingEpisodes(false);
    }
  };

  const handleSeasonChange = async (seasonNum: number) => {
    setCurrentSeason(seasonNum);
    setCurrentEpisode(1);
    if (selectedMovie) {
      await fetchEpisodes(selectedMovie.id, seasonNum, 1);
    }
  };

  const selectMovie = async (movie: Movie) => {
    setSelectedMovie(movie);
    setSelectedVideoKey(null);
    setLoadingDetails(true);
    setShowAutoplayOverlay(false);
    
    const isTv = movie.media_type === "tv";
    setIsTvMode(isTv);

    let savedSeason = 1;
    let savedEpisode = 1;
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const list: ContinueWatchingItem[] = JSON.parse(stored);
        const saved = list.find((item) => item.id === movie.id);
        if (saved && saved.media_type === "tv") {
          savedSeason = saved.currentSeason || 1;
          savedEpisode = saved.currentEpisode || 1;
        }
      }
    } catch (e) {
      console.error("Error reading saved progress for resume:", e);
    }

    setCurrentSeason(savedSeason);
    setCurrentEpisode(savedEpisode);
    setSeasonsList([]);
    setEpisodesList([]);

    try {
      if (isTv) {
        const tvDetailRes = await fetch(`/api/tv/${movie.id}`);
        if (tvDetailRes.ok) {
          const tvDetailData = await tvDetailRes.json();
          setSelectedMovie((prev) => (prev ? { ...prev, ...tvDetailData } : tvDetailData));
          
          const filteredSeasons = (tvDetailData.seasons || []).filter(
            (s: any) => s.season_number > 0
          );
          setSeasonsList(filteredSeasons);
          
          if (filteredSeasons.length > 0) {
            const hasSavedSeason = filteredSeasons.some((s: any) => s.season_number === savedSeason);
            const activeSeasonNum = hasSavedSeason ? savedSeason : filteredSeasons[0].season_number;
            setCurrentSeason(activeSeasonNum);
            await fetchEpisodes(movie.id, activeSeasonNum, savedEpisode, tvDetailData);
          }
        }
      } else {
        const detailRes = await fetch(`/api/movies/${movie.id}`);
        if (detailRes.ok) {
          const detailData = await detailRes.json();
          setSelectedMovie((prev) => (prev ? { ...prev, ...detailData } : detailData));
          saveProgress(detailData, false);
        }
      }

      const videoRes = await fetch(`/api/movies/${movie.id}/videos`);
      if (videoRes.ok) {
        const videoData = await videoRes.json();
        const trailers = (videoData.results || []).filter(
          (v: TMDBVideo) => v.site.toLowerCase() === "youtube"
        );
        setSelectedMovieVideos(trailers);

        const primaryTrailer = trailers.find(
          (v: TMDBVideo) => v.type.toLowerCase() === "trailer"
        ) || trailers[0];

        if (primaryTrailer) {
          setSelectedVideoKey(primaryTrailer.key);
        }
      }
    } catch (err) {
      console.error("Error loading movie/TV details/trailers", err);
    } finally {
      setLoadingDetails(false);
    }
  };

  // Increment progress percent of current movie/episode while watching
  useEffect(() => {
    if (!isOpen || !selectedMovie || playerMode !== "movie") return;

    const interval = setInterval(() => {
      try {
        const stored = localStorage.getItem(storageKey);
        if (!stored) return;
        let list: ContinueWatchingItem[] = JSON.parse(stored);
        const index = list.findIndex((item) => item.id === selectedMovie.id);
        if (index !== -1) {
          const currentItem = list[index];
          if (currentItem.progressPercent < 95) {
            currentItem.progressPercent = Math.min(95, currentItem.progressPercent + Math.floor(Math.random() * 2) + 1);
            localStorage.setItem(storageKey, JSON.stringify(list));
            if (onProgressUpdate) {
              onProgressUpdate();
            }
          }
        }
      } catch (err) {
        console.error("Error auto-incrementing progress:", err);
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [isOpen, selectedMovie, playerMode, currentSeason, currentEpisode]);

  // Autoplay Countdown Tick
  useEffect(() => {
    let timer: any = null;
    if (showAutoplayOverlay && autoplaySecondsLeft > 0) {
      timer = setTimeout(() => {
        setAutoplaySecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (showAutoplayOverlay && autoplaySecondsLeft === 0) {
      handlePlayNextEpisode();
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [showAutoplayOverlay, autoplaySecondsLeft]);

  const handlePlayNextEpisode = async () => {
    setShowAutoplayOverlay(false);
    if (!selectedMovie) return;

    const nextEpNum = currentEpisode + 1;
    const nextEpExists = episodesList.some((e) => e.episode_number === nextEpNum);

    if (nextEpExists) {
      setCurrentEpisode(nextEpNum);
      saveProgress(selectedMovie, true, currentSeason, nextEpNum, episodesList);
    } else {
      const nextSeasonNum = currentSeason + 1;
      const nextSeasonExists = seasonsList.some((s) => s.season_number === nextSeasonNum);
      if (nextSeasonExists) {
        setCurrentSeason(nextSeasonNum);
        setCurrentEpisode(1);
        await fetchEpisodes(selectedMovie.id, nextSeasonNum, 1);
      } else {
        setShowAutoplayOverlay(false);
      }
    }
  };

  const handleRewatchEpisode = () => {
    setShowAutoplayOverlay(false);
    setPlayerKey((prev) => prev + 1);
    if (selectedMovie) {
      saveProgress(selectedMovie, isTvMode, currentSeason, currentEpisode, episodesList);
    }
  };

  const handleCancelAutoplay = () => {
    setShowAutoplayOverlay(false);
  };

  const getMovieStreamUrl = () => {
    if (!selectedMovie) return "";
    if (isTvMode) {
      switch (movieSource) {
        case "vidlink":
          return `https://vidlink.pro/embed/tv/${selectedMovie.id}/${currentSeason}/${currentEpisode}`;
        case "vidsrc-me":
        default:
          return `https://vidsrc.me/embed/tv?tmdb=${selectedMovie.id}&season=${currentSeason}&episode=${currentEpisode}`;
      }
    } else {
      switch (movieSource) {
        case "vidlink":
          return `https://vidlink.pro/embed/movie/${selectedMovie.id}`;
        case "vidsrc-me":
        default:
          return `https://vidsrc.me/embed/movie?tmdb=${selectedMovie.id}`;
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="movie-watcher-overlay"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 bg-[#09090b]/98 backdrop-blur-2xl flex flex-col pt-8 sm:pt-16 pb-8 px-4 sm:px-8 md:px-12 lg:px-16 overflow-y-auto font-sans text-neutral-200"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between gap-4 mb-6 border-b border-white/[0.04] pb-5">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-start gap-0.5 select-none">
                <h1 className="text-white font-display font-semibold text-lg sm:text-xl tracking-[0.18em]">
                  E R G O - W A T C H
                </h1>
                <span className="text-[7px] font-mono tracking-[0.3em] text-neutral-400 font-medium uppercase">
                  SCREENING STATION
                </span>
              </div>
              <span className="text-[9px] font-mono tracking-wider text-amber-500 uppercase bg-neutral-900 border border-white/[0.04] px-2.5 py-1 rounded inline-block ml-3">
                HUB ACCESS
              </span>
            </div>
            
            <div className="flex items-center gap-3">
              <a
                href={window.location.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-white/[0.06] hover:bg-neutral-850 active:scale-95 transition-all text-xs font-semibold rounded-full text-neutral-300 hover:text-white"
              >
                Open Standalone Theater <ExternalLink size={12} />
              </a>
              <button
                id="close-watcher-button"
                onClick={onClose}
                className="h-10 w-10 bg-neutral-900 border border-white/[0.06] hover:border-amber-500/45 rounded-full flex items-center justify-center text-neutral-400 hover:text-white transition-all outline-none cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>
          </div>
 
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start flex-1">
            {/* Left Side: Search & Browser (order-2 so it is below player on mobile screens) */}
            <div className="lg:col-span-4 flex flex-col gap-4 h-full order-2 lg:order-1 min-h-0 lg:min-h-[400px]">
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="relative z-10 flex gap-2">
                <input
                  id="movie-search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, people, genres..."
                  className="flex-1 bg-neutral-900/60 border border-white/[0.05] focus:border-amber-500/40 rounded-lg px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none transition-all font-medium"
                />
                <button
                  id="movie-search-submit"
                  type="submit"
                  className="h-10 w-10 bg-neutral-900/80 border border-white/[0.05] rounded-lg flex items-center justify-center text-neutral-400 hover:text-white hover:border-amber-500/40 transition-all cursor-pointer"
                >
                  <Search size={15} />
                </button>
              </form>
 
              {/* Scrollable Movie List (responsive height limit to avoid mobile screen stretch) */}
              <div 
                id="movie-list"
                className="bg-neutral-950/60 border border-white/[0.04] rounded-lg flex-1 h-[250px] lg:h-auto max-h-[350px] lg:max-h-[550px] overflow-y-auto p-3 flex flex-col gap-2 relative scrollbar-thin"
              >
                {loading ? (
                  <div className="flex flex-col items-center justify-center py-24 text-neutral-500 gap-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-2 border-amber-500 border-t-transparent"></div>
                    <span className="text-xs font-mono uppercase text-neutral-400 tracking-wider">Loading Archive...</span>
                  </div>
                ) : error ? (
                  <div className="flex flex-col items-center justify-center py-20 text-red-400 gap-2">
                    <AlertCircle size={20} />
                    <span className="text-xs font-mono text-center">{error}</span>
                    <button 
                      onClick={fetchTrending}
                      className="mt-2 text-xs text-neutral-300 underline hover:text-white"
                    >
                      Reload Archive
                    </button>
                  </div>
                ) : movies.length === 0 ? (
                  <div className="text-center py-20 text-neutral-500 text-sm font-medium">
                    No results found for "{searchQuery}"
                  </div>
                ) : (
                  movies.map((movie, idx) => (
                    <button
                      id={`movie-item-${movie.media_type || "movie"}-${movie.id}-${idx}`}
                      key={`${movie.media_type || "movie"}-${movie.id}-${idx}`}
                      onClick={() => selectMovie(movie)}
                      className={`w-full text-left p-2.5 rounded-lg transition-all duration-300 flex gap-3.5 items-center border group ${
                        selectedMovie?.id === movie.id
                          ? "bg-gradient-to-r from-amber-500/10 to-neutral-900/10 border-amber-500/30 font-semibold"
                          : "bg-transparent border-transparent hover:bg-neutral-900/40 hover:border-white/[0.04]"
                      }`}
                    >
                      {movie.poster_path ? (
                        <img
                          src={movie.poster_path.startsWith("http") ? movie.poster_path : `https://image.tmdb.org/t/p/w92${movie.poster_path}`}
                          alt={movie.title}
                          onError={(e) => {
                            e.currentTarget.src = "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&w=200&q=80";
                          }}
                          className="w-10 h-14 rounded object-cover flex-shrink-0 bg-neutral-900"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-10 h-14 rounded bg-neutral-900 flex items-center justify-center text-neutral-600 flex-shrink-0">
                          <Film size={15} />
                        </div>
                      )}
                      
                      <div className="min-w-0 flex-1">
                        <div className={`text-xs font-medium truncate transition-colors ${
                          selectedMovie?.id === movie.id ? "text-amber-400" : "text-neutral-300 group-hover:text-white"
                        }`}>
                          {highlightText(movie.title, searchQuery)}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5 text-[10px] text-neutral-500 font-mono">
                          <span>{movie.release_date ? movie.release_date.split("-")[0] : "—"}</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
                            ★ {movie.vote_average ? movie.vote_average.toFixed(1) : "—"}
                          </span>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
 
            {/* Right Side: Showcase Player & Information (order-1 so it is displayed on top on mobile) */}
            <div className="lg:col-span-8 flex flex-col gap-5 h-full order-1 lg:order-2">
              {selectedMovie ? (
                <div id="movie-detail-showcase" className="flex flex-col gap-5">
                  {/* Streaming & Preview Mode Switcher */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-neutral-950/60 border border-white/[0.04] rounded-lg p-3">
                    <div className="flex bg-neutral-900 border border-white/[0.04] p-0.5 rounded-full w-full sm:w-auto">
                      <button
                        onClick={() => setPlayerMode("movie")}
                        className={`flex-1 py-1.5 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                          playerMode === "movie"
                            ? "bg-white text-black font-semibold shadow-lg"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        Play Cinema
                      </button>
                      <button
                        onClick={() => setPlayerMode("trailer")}
                        className={`flex-1 py-1.5 px-4 rounded-full text-xs font-medium transition-all duration-300 cursor-pointer ${
                          playerMode === "trailer"
                            ? "bg-white text-black font-semibold shadow-lg"
                            : "text-neutral-400 hover:text-white"
                        }`}
                      >
                        Behind Scenes
                      </button>
                    </div>
 
                    {playerMode === "movie" ? (
                      <div className="flex flex-wrap items-center gap-4 text-xs w-full sm:w-auto justify-between sm:justify-start">
                        <div className="flex items-center gap-2">
                          <span className="text-neutral-400 text-[10px] font-mono tracking-wider uppercase">Route:</span>
                          <select
                            value={movieSource}
                            onChange={(e) => setMovieSource(e.target.value)}
                            className="bg-neutral-900 border border-white/[0.05] rounded-full text-xs text-neutral-200 px-3 py-1.5 outline-none focus:border-amber-500/50 transition-all cursor-pointer font-medium"
                          >
                            <option value="vidsrc-me">VidSrc.me (Default Stream)</option>
                            <option value="vidlink">VidLink.pro (Ad-Free link 🌟)</option>
                          </select>
                        </div>
 
                        <div className="flex items-center gap-2">
                          <span className="text-neutral-400 text-[10px] font-mono tracking-wider uppercase">Shield:</span>
                          <select
                            value={isSandboxActive ? "on" : "off"}
                            onChange={(e) => setIsSandboxActive(e.target.value === "on")}
                            className="bg-neutral-900 border border-white/[0.05] rounded-full text-xs text-neutral-200 px-3 py-1.5 outline-none focus:border-amber-500/50 transition-all cursor-pointer font-medium"
                          >
                            <option value="off">Off (Standard)</option>
                            <option value="on">On (Block ads)</option>
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest text-right">
                        Official Broadcast Trailer
                      </div>
                    )}
                  </div>
 
                  {/* Sandboxed play helper tip (Obsidian Amber styling) */}
                  {playerMode === "movie" && (
                    <div className="flex flex-col gap-3">
                      {isNestedIframe && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-amber-500/[0.02] border border-amber-500/20 rounded-lg p-4 text-left text-amber-300">
                          <div className="flex gap-3">
                            <AlertCircle className="text-amber-500 shrink-0 mt-0.5" size={18} />
                            <div className="text-xs">
                              <span className="font-semibold block text-white mb-0.5">Sandbox Enclosure Warning</span>
                              Your browser may refuse third-party player handshakes inside nested iframes. Open Ergo-Watch Cinema in its standalone tab for optimal stream resolution!
                            </div>
                          </div>
                          <button
                            onClick={() => window.open(window.location.href, '_blank')}
                            className="w-full sm:w-auto text-center shrink-0 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs rounded-full transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            Open Standalone Tab ↗
                          </button>
                        </div>
                      )}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-neutral-900/60 border border-white/[0.04] rounded-lg p-3.5 text-left text-neutral-300">
                        <div className="flex items-center gap-3 flex-1">
                          <AlertCircle className="text-amber-500/70 shrink-0" size={16} />
                          <p className="text-xs font-normal leading-relaxed text-neutral-400">
                            Failing to stream? Switch the <span className="text-amber-500 font-semibold">Ad Shield OFF</span> to enable proper host connections, or project the link directly below.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto justify-end">
                          {isTvMode && playerMode === "movie" && (
                            <button
                              type="button"
                              onClick={() => {
                                setAutoplaySecondsLeft(8);
                                setShowAutoplayOverlay(true);
                              }}
                              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-semibold rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-105 active:scale-95"
                            >
                              <span>📺 End Episode</span>
                            </button>
                          )}
                          <a
                            href={getMovieStreamUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-center px-4 py-2 bg-neutral-800 hover:bg-neutral-750 text-white text-xs font-medium rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            Direct Live link ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Player Stage */}
                  <div className="relative aspect-video w-full rounded-lg overflow-hidden bg-black border border-white/[0.04] shadow-2xl">
                    {loadingDetails ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-neutral-400 gap-3 bg-black z-20">
                        <div className="animate-spin rounded-full h-6 w-6 border-2 border-amber-500 border-t-transparent"></div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">Constructing Cinema Stream...</span>
                      </div>
                    ) : playerMode === "movie" ? (
                      <>
                        <iframe
                          key={playerKey}
                          id="movie-stream-iframe"
                          src={getMovieStreamUrl()}
                          title={`Streaming - ${selectedMovie.title}`}
                          className="w-full h-full border-0 absolute inset-0 bg-black"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          sandbox={isSandboxActive ? "allow-forms allow-pointer-lock allow-same-origin allow-scripts allow-top-navigation-by-user-activation allow-popups" : undefined}
                          allowFullScreen
                        ></iframe>

                        {/* Netflix-style Autoplay Countdown Overlay */}
                        {showAutoplayOverlay && (
                          <div className="absolute inset-0 bg-neutral-950/95 flex flex-col items-center justify-center p-6 text-center z-30 animate-fade-in border border-amber-500/10 rounded-lg">
                            <div className="max-w-md w-full flex flex-col items-center gap-4">
                              <span className="text-[10px] font-mono tracking-[0.25em] text-amber-500 uppercase font-semibold">
                                Netflix Autoplay
                              </span>
                              
                              {(() => {
                                const nextEpNum = currentEpisode + 1;
                                const nextEp = episodesList.find((e) => e.episode_number === nextEpNum);
                                if (nextEp) {
                                  return (
                                    <div className="flex flex-col items-center gap-2">
                                      <h3 className="text-xs text-neutral-400 font-medium font-mono uppercase">Up Next</h3>
                                      <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                                        S{currentSeason} E{nextEpNum}: {nextEp.name}
                                      </h2>
                                      <p className="text-xs text-neutral-400 line-clamp-2 max-w-sm px-4 mt-1 leading-relaxed">
                                        {nextEp.overview || "Prepare for the next chapter in this thrilling saga..."}
                                      </p>
                                    </div>
                                  );
                                } else {
                                  const nextSeasonNum = currentSeason + 1;
                                  const nextSeasonExists = seasonsList.some((s) => s.season_number === nextSeasonNum);
                                  if (nextSeasonExists) {
                                    return (
                                      <div className="flex flex-col items-center gap-2">
                                        <h3 className="text-xs text-neutral-400 font-medium font-mono uppercase">Up Next</h3>
                                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                                          Season {nextSeasonNum} Premiere
                                        </h2>
                                        <p className="text-xs text-neutral-400 max-w-sm mt-1">
                                          Unlock the next season of {selectedMovie.title}!
                                        </p>
                                      </div>
                                    );
                                  } else {
                                    return (
                                      <div className="flex flex-col items-center gap-2">
                                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                                          Series Completed!
                                        </h2>
                                        <p className="text-xs text-neutral-400 max-w-sm mt-1">
                                          You've watched every cataloged episode of {selectedMovie.title}.
                                        </p>
                                      </div>
                                    );
                                  }
                                }
                              })()}

                              {/* Autoplay loading bar */}
                              {(currentEpisode < episodesList.length || seasonsList.some((s) => s.season_number === currentSeason + 1)) ? (
                                <div className="flex flex-col items-center gap-2 mt-4 w-full">
                                  <div className="w-64 h-1.5 bg-neutral-900 border border-white/[0.04] rounded-full overflow-hidden">
                                    <div 
                                      className="h-full bg-amber-500 rounded-full transition-all duration-1000 ease-linear"
                                      style={{ width: `${((8 - autoplaySecondsLeft) / 8) * 100}%` }}
                                    ></div>
                                  </div>
                                  <span className="text-[10px] font-mono text-neutral-500">
                                    Buffering next stream...
                                  </span>
                                </div>
                              ) : null}

                              {/* Controls */}
                              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                                {(currentEpisode < episodesList.length || seasonsList.some((s) => s.season_number === currentSeason + 1)) ? (
                                  <button
                                    onClick={handlePlayNextEpisode}
                                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-semibold text-xs rounded-full transition-all cursor-pointer flex items-center gap-1.5 shadow-[0_4px_12px_rgba(245,158,11,0.2)] hover:scale-105 active:scale-95"
                                  >
                                    <Play size={13} className="fill-current" />
                                    <span>Next Episode ({autoplaySecondsLeft}s)</span>
                                  </button>
                                ) : null}

                                <button
                                  onClick={handleRewatchEpisode}
                                  className="px-5 py-2.5 bg-neutral-900 hover:bg-neutral-850 border border-white/[0.05] hover:border-white/[0.1] text-white text-xs font-semibold rounded-full transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105 active:scale-95"
                                >
                                  <RotateCcw size={13} />
                                  <span>Rewatch Episode</span>
                                </button>
                                
                                <button
                                  onClick={handleCancelAutoplay}
                                  className="px-4 py-2 text-neutral-400 hover:text-white text-xs font-medium transition-all hover:underline cursor-pointer"
                                >
                                  Stay on Episode
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </>
                    ) : selectedVideoKey ? (
                      <iframe
                        id="trailer-iframe"
                        src={`https://www.youtube.com/embed/${selectedVideoKey}?autoplay=1&modestbranding=1&rel=0&iv_load_policy=3&color=white`}
                        title="Official Movie Preview"
                        className="w-full h-full border-0 absolute inset-0 bg-black"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-neutral-950 p-12 text-center text-neutral-400">
                        <Play size={36} className="text-neutral-700 mb-3" />
                        <h4 className="text-sm font-semibold mb-1 text-neutral-200">Broadcast Trailer Unavailable</h4>
                        <p className="text-xs text-neutral-500 max-w-sm">No official YouTube broadcast previews are registered inside TMDB catalogs for this curation.</p>
                      </div>
                    )}
                  </div>

                  {/* Seasons & Episodes Section - Rendered only for TV Series */}
                  {playerMode === "movie" && isTvMode && (
                    <div className="bg-neutral-950/80 border border-white/[0.04] rounded-lg p-5 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.04] pb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-bold">Select Season:</span>
                          <select
                            value={currentSeason}
                            onChange={(e) => handleSeasonChange(Number(e.target.value))}
                            className="bg-neutral-900 border border-white/[0.06] rounded-lg text-xs text-neutral-200 px-3 py-2 outline-none focus:border-amber-500/50 transition-all font-medium cursor-pointer"
                          >
                            {seasonsList.length > 0 ? (
                              seasonsList.map((s) => (
                                <option key={s.season_number} value={s.season_number}>
                                  {s.name || `Season ${s.season_number}`}
                                </option>
                              ))
                            ) : (
                              <option value={1}>Season 1</option>
                            )}
                          </select>
                        </div>
                        <div className="text-xs font-mono text-neutral-400">
                          Playing: <span className="text-amber-500 font-semibold">Season {currentSeason}, Episode {currentEpisode}</span>
                        </div>
                      </div>

                      {/* Episode List */}
                      {loadingEpisodes ? (
                        <div className="flex items-center justify-center py-10 text-xs text-neutral-500 font-mono">
                          <span className="animate-pulse">Retrieving Episode Log...</span>
                        </div>
                      ) : (
                        <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto scrollbar-thin pr-1">
                          {episodesList.length > 0 ? (
                            episodesList.map((ep) => {
                              const isCurrent = currentEpisode === ep.episode_number;
                              return (
                                <div
                                  id={`episode-card-${ep.episode_number}`}
                                  key={ep.episode_number}
                                  onClick={() => {
                                    setCurrentEpisode(ep.episode_number);
                                    if (selectedMovie) {
                                      saveProgress(selectedMovie, true, currentSeason, ep.episode_number, episodesList);
                                    }
                                  }}
                                  className={`p-3.5 rounded-lg border text-left cursor-pointer transition-all duration-300 flex flex-col sm:flex-row sm:items-start gap-3.5 group ${
                                    isCurrent
                                      ? "bg-amber-500/[0.03] border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.05)]"
                                      : "bg-neutral-900/30 border-white/[0.02] hover:bg-neutral-900/60 hover:border-white/[0.06]"
                                  }`}
                                >
                                  {/* Play/Index Button */}
                                  <div className="flex items-center gap-2 sm:mt-0.5 shrink-0 select-none">
                                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-mono font-bold ${isCurrent ? 'bg-amber-500 text-neutral-950 shadow-md' : 'bg-neutral-900 text-neutral-400 group-hover:text-white'}`}>
                                      {isCurrent ? "▶" : ep.episode_number}
                                    </span>
                                  </div>

                                  {/* Episode Details */}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-4 mb-1">
                                      <h5 className={`text-xs font-semibold truncate transition-colors ${isCurrent ? 'text-amber-400' : 'text-neutral-200 group-hover:text-white'}`}>
                                        Episode {ep.episode_number}: {ep.name || `Episode ${ep.episode_number}`}
                                      </h5>
                                      <span className="text-[10px] font-mono text-neutral-500 shrink-0 bg-neutral-900 border border-white/[0.04] px-1.5 py-0.5 rounded">
                                        {ep.runtime || 45}m
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-neutral-400 leading-relaxed font-normal">
                                      {ep.overview || "No overview compiled for this episode."}
                                    </p>
                                  </div>
                                </div>
                              );
                            })
                          ) : (
                            <div className="text-center py-8 text-neutral-500 text-xs font-mono">
                              No episodes compiled for this season.
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Metadata and Details */}
                  <div className="bg-neutral-950/60 border border-white/[0.04] rounded-lg p-5 sm:p-6 flex flex-col gap-5">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        {isTvMode ? (
                          <div className="text-xs font-semibold text-amber-500 font-mono uppercase tracking-wider mb-1.5">
                            Now Playing: Season {currentSeason}, Episode {currentEpisode}
                          </div>
                        ) : selectedMovie.tagline ? (
                          <div className="text-xs font-bold text-amber-500 font-display uppercase tracking-wider mb-1.5">
                            {selectedMovie.tagline}
                          </div>
                        ) : null}
                        <h1 className="text-2xl sm:text-3xl font-semibold leading-tight text-white font-display">
                          {selectedMovie.title} {isTvMode && <span className="text-neutral-400 font-normal text-lg sm:text-xl block sm:inline-block sm:ml-2">(S{currentSeason}:E{currentEpisode})</span>}
                        </h1>
                      </div>
                      
                      {/* Curation rating tag */}
                      <div className="flex items-center gap-3 self-start">
                        <span className="text-emerald-500 text-sm font-semibold">
                          98% Curate Match
                        </span>
                        <span className="border border-white/10 px-1.5 py-0.5 rounded text-[10px] font-mono text-neutral-300">
                          HD
                        </span>
                        <span className="border border-white/10 text-[10px] px-1.5 py-0.5 rounded text-neutral-300 font-mono">
                          UHD 4K
                        </span>
                      </div>
                    </div>
 
                    {/* Meta pills list */}
                    <div className="flex flex-wrap gap-2.5 text-xs text-neutral-400 font-mono">
                      <span className="bg-neutral-900 border border-white/[0.04] px-3 py-1 rounded-full">
                        Released: {selectedMovie.release_date || "—"}
                      </span>
                      {selectedMovie.runtime && (
                        <span className="bg-neutral-900 border border-white/[0.04] px-3 py-1 rounded-full">
                          {Math.floor(selectedMovie.runtime / 60)}h {selectedMovie.runtime % 60}m
                        </span>
                      )}
                      <span className="bg-amber-500/15 border border-amber-500/25 text-amber-500 px-3 py-1 rounded-full font-bold">
                        ★ {selectedMovie.vote_average ? selectedMovie.vote_average.toFixed(1) : "—"} Curation Score
                      </span>
                    </div>
 
                    <p className="text-sm font-normal text-neutral-300 leading-relaxed mt-1 border-t border-white/[0.04] pt-4">
                      {selectedMovie.overview}
                    </p>
 
                    {/* Previews List */}
                    {selectedMovieVideos.length > 1 && (
                      <div className="mt-2 border-t border-white/[0.04] pt-4">
                        <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2.5 font-mono">Archive Media Select</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedMovieVideos.map((video) => (
                            <button
                              id={`video-cut-${video.id}`}
                              key={video.id}
                              onClick={() => {
                                setSelectedVideoKey(video.key);
                                setPlayerMode("trailer");
                              }}
                              className={`text-[11px] px-3 py-1.5 rounded-full transition-all flex items-center gap-2 border ${
                                selectedVideoKey === video.key && playerMode === "trailer"
                                  ? "bg-white text-black font-semibold border-white"
                                  : "bg-neutral-900 border-white/[0.04] text-neutral-400 hover:text-white hover:border-neutral-700"
                              }`}
                            >
                              <Play size={9} className={selectedVideoKey === video.key && playerMode === "trailer" ? "fill-current" : ""} />
                              {video.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div 
                  id="movie-watcher-placeholder"
                  className="flex-1 flex flex-col items-center justify-center border border-dashed border-white/[0.06] rounded-lg p-12 text-center text-neutral-500 min-h-[450px]"
                >
                  <Film size={36} strokeWidth={1} className="text-neutral-700 mb-3 animate-pulse" />
                  <h3 className="text-lg font-medium text-neutral-300 mb-1">Station Connection Complete</h3>
                  <p className="text-xs text-neutral-500 max-w-sm leading-relaxed">
                    Select any classical projection broadcast on the left catalogue to activate ad-free pipeline streaming.
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
