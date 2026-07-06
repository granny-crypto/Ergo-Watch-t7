import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { PRELOADED_PFPS, getPfpById } from "../lib/pfps";
import { UserAccount } from "../types";
import { 
  User, 
  Lock, 
  Key, 
  Check, 
  LogOut, 
  Edit3, 
  AlertTriangle,
  UserCheck
} from "lucide-react";

interface UserPortalProps {
  onLoginSuccess: (account: UserAccount) => void;
  activeUser: UserAccount | null;
  onLogout: () => void;
  onUpdateProfile?: (updated: UserAccount) => void;
  isEditModalOnly?: boolean;
  onCloseEditModal?: () => void;
}

export default function UserPortal({
  onLoginSuccess,
  activeUser,
  onLogout,
  onUpdateProfile,
  isEditModalOnly = false,
  onCloseEditModal
}: UserPortalProps) {
  // Mode: "login" | "signup" | "edit"
  const [mode, setMode] = useState<"login" | "signup" | "edit">("login");
  
  // Form inputs
  const [usernameInput, setUsernameInput] = useState("");
  const [displayNameInput, setDisplayNameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [selectedPfpId, setSelectedPfpId] = useState(PRELOADED_PFPS[0].id);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (isEditModalOnly) {
      setMode("edit");
    } else if (!activeUser) {
      // If there are no accounts in DB yet, direct them to signup, otherwise show login
      const stored = localStorage.getItem("ergowatch_accounts_db");
      if (stored) {
        const parsed: UserAccount[] = JSON.parse(stored);
        if (parsed.length > 0) {
          setMode("login");
        } else {
          setMode("signup");
        }
      } else {
        setMode("signup");
      }
    }
  }, [activeUser, isEditModalOnly]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const cleanUsername = usernameInput.trim().toLowerCase();
    const cleanDisplayName = displayNameInput.trim();

    if (!cleanUsername || !cleanDisplayName || !passwordInput) {
      setErrorMessage("Please fill out all credential details.");
      return;
    }

    if (cleanUsername.length < 3) {
      setErrorMessage("Username must be at least 3 characters.");
      return;
    }

    if (passwordInput.length < 4) {
      setErrorMessage("Password must be at least 4 characters.");
      return;
    }

    // Check uniqueness
    const stored = localStorage.getItem("ergowatch_accounts_db");
    const db: UserAccount[] = stored ? JSON.parse(stored) : [];

    if (db.some(acc => acc.username === cleanUsername)) {
      setErrorMessage(`Username "${cleanUsername}" is already taken.`);
      return;
    }

    const newAccount: UserAccount = {
      username: cleanUsername,
      displayName: cleanDisplayName,
      passwordHash: passwordInput,
      pfpId: selectedPfpId
    };

    const updatedDb = [...db, newAccount];
    localStorage.setItem("ergowatch_accounts_db", JSON.stringify(updatedDb));

    setSuccessMessage("Account created successfully!");
    setTimeout(() => {
      onLoginSuccess(newAccount);
      setUsernameInput("");
      setDisplayNameInput("");
      setPasswordInput("");
    }, 800);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    const cleanUsername = usernameInput.trim().toLowerCase();
    if (!cleanUsername || !passwordInput) {
      setErrorMessage("Please enter both username and password.");
      return;
    }

    const stored = localStorage.getItem("ergowatch_accounts_db");
    const db: UserAccount[] = stored ? JSON.parse(stored) : [];

    const matched = db.find(acc => acc.username === cleanUsername && acc.passwordHash === passwordInput);
    if (!matched) {
      setErrorMessage("Invalid username or password. Please verify your credentials.");
      return;
    }

    setSuccessMessage(`Welcome back, ${matched.displayName}!`);
    setTimeout(() => {
      onLoginSuccess(matched);
      setPasswordInput("");
      setUsernameInput("");
    }, 800);
  };

  const handleUpdateProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (!activeUser) return;

    const cleanDisplayName = displayNameInput.trim() || activeUser.displayName;

    const stored = localStorage.getItem("ergowatch_accounts_db");
    let db: UserAccount[] = stored ? JSON.parse(stored) : [];

    const updatedAccount: UserAccount = {
      ...activeUser,
      displayName: cleanDisplayName,
      pfpId: selectedPfpId
    };

    db = db.map(acc => acc.username === activeUser.username ? updatedAccount : acc);
    localStorage.setItem("ergowatch_accounts_db", JSON.stringify(db));

    if (onUpdateProfile) {
      onUpdateProfile(updatedAccount);
    }

    setSuccessMessage("Profile updated successfully!");
    setTimeout(() => {
      if (onCloseEditModal) {
        onCloseEditModal();
      }
    }, 800);
  };

  // Populate form fields when entering edit mode
  useEffect(() => {
    if (mode === "edit" && activeUser) {
      setDisplayNameInput(activeUser.displayName);
      setSelectedPfpId(activeUser.pfpId);
    }
  }, [mode, activeUser]);

  if (isEditModalOnly && mode === "edit") {
    return (
      <div className="text-left">
        <h3 className="text-xl font-display font-semibold tracking-wide text-white mb-2 flex items-center gap-2">
          <Edit3 className="w-5 h-5 text-amber-500" /> Customize Profile
        </h3>
        <p className="text-xs text-neutral-400 mb-6">
          Tailor your display name and choice of high-contrast visual icon.
        </p>

        {errorMessage && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs px-4 py-3 rounded-lg mb-4 flex items-center gap-2.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-3 rounded-lg mb-4 flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 shrink-0" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleUpdateProfileSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1.5">
              Display Name
            </label>
            <input
              type="text"
              value={displayNameInput}
              onChange={(e) => setDisplayNameInput(e.target.value)}
              placeholder="e.g. Neo, Cooper, Ranger..."
              className="w-full bg-neutral-900 border border-white/[0.08] focus:border-amber-500/50 rounded-lg px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-2.5">
              Select Pre-Loaded Avatar
            </label>
            <div className="grid grid-cols-4 gap-3">
              {PRELOADED_PFPS.map((pfp) => {
                const isSelected = selectedPfpId === pfp.id;
                return (
                  <button
                    key={pfp.id}
                    type="button"
                    onClick={() => setSelectedPfpId(pfp.id)}
                    className={`relative aspect-square rounded-xl bg-gradient-to-tr ${pfp.gradient} flex items-center justify-center text-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-lg group ${
                      isSelected ? "ring-2 ring-amber-500 ring-offset-2 ring-offset-neutral-950 scale-105" : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <span>{pfp.emoji}</span>
                    <span className="absolute bottom-1 text-[8px] font-mono tracking-wider opacity-0 group-hover:opacity-100 bg-black/60 px-1 py-0.5 rounded text-white transition-opacity truncate max-w-full">
                      {pfp.name}
                    </span>
                    {isSelected && (
                      <div className="absolute top-1 right-1 bg-amber-500 text-black rounded-full p-0.5 shadow-md">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-white/[0.04]">
            <button
              type="button"
              onClick={onCloseEditModal}
              className="flex-1 bg-neutral-900 border border-white/[0.06] hover:bg-neutral-800 transition-colors py-2.5 rounded-lg text-xs font-semibold text-neutral-400 uppercase tracking-wider"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 transition-all text-neutral-950 py-2.5 rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#09090b] flex items-center justify-center p-4 overflow-y-auto no-scrollbar">
      {/* Absolute background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.04)_0%,transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-md bg-neutral-950/40 border border-white/[0.03] rounded-2xl p-6 sm:p-8 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
        {/* Subtle decorative top brand glowing strip */}
        <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-amber-500/20 via-amber-500 to-amber-500/20" />

        {/* Brand Name */}
        <div className="text-center mb-8">
          <h1 className="text-xl sm:text-2xl font-display font-bold tracking-[0.2em] text-white">
            E R G O - W A T C H
          </h1>
          <p className="text-[9px] font-mono tracking-[0.25em] text-amber-500/80 uppercase mt-1">
            Cinema Account Gateway
          </p>
        </div>

        {/* Login Mode */}
        {mode === "login" && (
          <div className="space-y-5">
            <h2 className="text-base font-display font-semibold text-white tracking-wide text-center">
              Sign In to Your Account
            </h2>

            {errorMessage && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs px-4 py-3 rounded-lg flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-3 rounded-lg flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                  Username
                </label>
                <div className="relative flex items-center">
                  <User className="absolute left-3.5 text-neutral-500 w-4 h-4" />
                  <input
                    type="text"
                    value={usernameInput}
                    onChange={(e) => setUsernameInput(e.target.value)}
                    placeholder="Your username"
                    className="w-full bg-neutral-900 border border-white/[0.06] focus:border-amber-500/40 rounded-lg pl-10 pr-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 transition-all lowercase"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                  Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 text-neutral-500 w-4 h-4" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-neutral-900 border border-white/[0.06] focus:border-amber-500/40 rounded-lg pl-10 pr-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 py-3 rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2"
              >
                Authenticate
              </button>
            </form>

            <div className="text-center pt-3 border-t border-white/[0.03]">
              <button
                onClick={() => {
                  setMode("signup");
                  setErrorMessage("");
                  setSuccessMessage("");
                  setUsernameInput("");
                  setDisplayNameInput("");
                  setPasswordInput("");
                }}
                className="text-xs text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                Don't have an account? <span className="font-semibold underline">Register here</span>
              </button>
            </div>
          </div>
        )}

        {/* Signup / Account Creation Mode */}
        {mode === "signup" && (
          <div className="space-y-5">
            <h2 className="text-base font-display font-semibold text-white tracking-wide text-center">
              Create Unique Streamer Account
            </h2>

            {errorMessage && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs px-4 py-3 rounded-lg flex items-center gap-2.5">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {successMessage && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs px-4 py-3 rounded-lg flex items-center gap-2.5">
                <UserCheck className="w-4 h-4 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                    Username ID
                  </label>
                  <div className="relative flex items-center">
                    <User className="absolute left-3.5 text-neutral-500 w-4 h-4" />
                    <input
                      type="text"
                      value={usernameInput}
                      onChange={(e) => setUsernameInput(e.target.value)}
                      placeholder="e.g. cooper"
                      className="w-full bg-neutral-900 border border-white/[0.06] focus:border-amber-500/40 rounded-lg pl-10 pr-4 py-2.5 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 transition-all lowercase"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                    Display Name
                  </label>
                  <div className="relative flex items-center">
                    <Key className="absolute left-3.5 text-neutral-500 w-4 h-4" />
                    <input
                      type="text"
                      value={displayNameInput}
                      onChange={(e) => setDisplayNameInput(e.target.value)}
                      placeholder="e.g. Cooper"
                      className="w-full bg-neutral-900 border border-white/[0.06] focus:border-amber-500/40 rounded-lg pl-10 pr-4 py-2.5 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 transition-all"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-1">
                  Secure Password
                </label>
                <div className="relative flex items-center">
                  <Lock className="absolute left-3.5 text-neutral-500 w-4 h-4" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="At least 4 characters"
                    className="w-full bg-neutral-900 border border-white/[0.06] focus:border-amber-500/40 rounded-lg pl-10 pr-4 py-2.5 text-xs text-neutral-200 placeholder-neutral-600 focus:outline-none focus:bg-neutral-950 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-2">
                  Select Preloaded Avatar
                </label>
                <div className="grid grid-cols-4 gap-2.5">
                  {PRELOADED_PFPS.map((pfp) => {
                    const isSelected = selectedPfpId === pfp.id;
                    return (
                      <button
                        key={pfp.id}
                        type="button"
                        onClick={() => setSelectedPfpId(pfp.id)}
                        className={`relative aspect-square rounded-xl bg-gradient-to-tr ${pfp.gradient} flex items-center justify-center text-xl hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md group ${
                          isSelected ? "ring-2 ring-amber-500 ring-offset-2 ring-offset-neutral-950 scale-105" : "opacity-50 hover:opacity-100"
                        }`}
                      >
                        <span>{pfp.emoji}</span>
                        {isSelected && (
                          <div className="absolute top-0.5 right-0.5 bg-amber-500 text-black rounded-full p-0.5 shadow">
                            <Check className="w-2 h-2 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 py-3 rounded-lg text-xs font-bold uppercase tracking-widest shadow-lg transition-all transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2"
              >
                Register & Initialize
              </button>
            </form>

            <div className="text-center pt-3 border-t border-white/[0.03]">
              <button
                onClick={() => {
                  setMode("login");
                  setErrorMessage("");
                  setSuccessMessage("");
                  setUsernameInput("");
                  setDisplayNameInput("");
                  setPasswordInput("");
                }}
                className="text-xs text-neutral-400 hover:text-amber-400 transition-colors cursor-pointer"
              >
                Already have an account? <span className="font-semibold underline">Log in here</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
