import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Moon,
  Sun,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

interface TopbarProps {
  onMenu?: () => void;
}

function Topbar({ onMenu }: TopbarProps) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const displayName = user?.name || "John Doe";
  const avatarUrl = `https://i.pravatar.cc/100?u=${encodeURIComponent(user?.email || "smart-leads")}`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#050816]/95 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 md:h-[72px] md:px-8">
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={onMenu}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#0c1024] text-white transition hover:border-white/20 hover:bg-[#121830] lg:hidden"
        >
          <Menu size={22} strokeWidth={2} />
        </button>

        <div className="hidden flex-1 lg:block" aria-hidden />

        <div className="ml-auto flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--input-bg)] text-primary transition hover:opacity-80"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun size={20} />
            ) : (
              <Moon size={20} />
            )}
          </button>

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--input-bg)] text-primary transition hover:opacity-80"
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white ring-2 ring-[#050816]">
              3
            </span>
          </button>

          <button
            type="button"
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0c1024] py-2 pl-2 pr-3 transition hover:border-white/20 hover:bg-[#121830] sm:pl-2 sm:pr-4"
          >
            <img
              src={avatarUrl}
              alt=""
              className="h-10 w-10 rounded-full object-cover ring-2 ring-violet-500/30"
            />
            <div className="hidden text-left leading-tight sm:block">
              <p className="text-sm font-semibold text-white">
                {displayName}
              </p>
              <p className="text-xs capitalize text-gray-400">
                {user?.role || "Admin"}
              </p>
            </div>
            <ChevronDown
              size={16}
              className="hidden text-gray-400 sm:block"
            />
          </button>

          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-xl border border-red-500/50 bg-transparent px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">
              Logout
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
