import { PreloadedPfp } from "../types";

export const PRELOADED_PFPS: PreloadedPfp[] = [
  { id: "astronaut", name: "Astronaut", emoji: "👨‍🚀", gradient: "from-blue-600 via-indigo-600 to-violet-700" },
  { id: "desert", name: "Desert Seeker", emoji: "🏜️", gradient: "from-amber-500 via-orange-600 to-red-700" },
  { id: "neon", name: "Neon Rider", emoji: "👾", gradient: "from-pink-500 via-fuchsia-600 to-purple-700" },
  { id: "cinemaphile", name: "Cinephile", emoji: "📹", gradient: "from-emerald-500 via-teal-600 to-cyan-700" },
  { id: "popcorn", name: "Popcorn Guru", emoji: "🍿", gradient: "from-yellow-400 via-amber-500 to-orange-600" },
  { id: "alien", name: "Space Guest", emoji: "👽", gradient: "from-green-400 via-emerald-600 to-teal-700" },
  { id: "cyber", name: "Cyber Rebel", emoji: "🕶️", gradient: "from-slate-600 via-slate-800 to-neutral-900" },
  { id: "robot", name: "Sentient Bot", emoji: "🤖", gradient: "from-rose-500 via-red-600 to-orange-700" }
];

export function getPfpById(id: string): PreloadedPfp {
  return PRELOADED_PFPS.find(pfp => pfp.id === id) || PRELOADED_PFPS[0];
}
