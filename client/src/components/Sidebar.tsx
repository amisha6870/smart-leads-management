import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { canManageUsers } from "../utils/roles";
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  BarChart3,
  CheckSquare,
  Settings,
  UserCircle,
  Target,
  Rocket,
} from "lucide-react";

const nav = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    to: "/dashboard/leads",
    label: "Leads",
    icon: Users,
  },
  {
    to: "/dashboard/add-lead",
    label: "Add Lead",
    icon: PlusCircle,
  },
  {
    to: "/dashboard/reports",
    label: "Reports",
    icon: BarChart3,
  },
  {
    to: "/dashboard/tasks",
    label: "Tasks",
    icon: CheckSquare,
  },
  {
    to: "/dashboard/settings",
    label: "Settings",
    icon: Settings,
  },
  {
    to: "/dashboard/users",
    label: "Users",
    icon: UserCircle,
  },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

function Sidebar({
  mobileOpen = false,
  onClose,
}: SidebarProps) {
  const { user } = useAuth();
  const items = canManageUsers(user?.role)
    ? nav
    : nav.filter((n) => n.to !== "/dashboard/users");

  return (
    <>
      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      ) : null}

      <aside
        className={`sidebar-surface fixed z-50 flex h-full w-72 flex-col border-r transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className="border-b border-indigo-500/20 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-lg shadow-indigo-900/50">
                <Target
                  className="h-6 w-6 text-white"
                  aria-hidden
                />
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  Smart Leads
                </h1>
                <p className="text-xs text-gray-400">
                  Lead Management System
                </p>
              </div>
            </div>
          </div>

          <nav className="space-y-1 p-4">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[15px] font-medium transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-900/40"
                        : "text-gray-300 hover:bg-indigo-500/10 hover:text-white"
                    }`
                  }
                >
                  <Icon size={20} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mx-4 mb-6 mt-auto rounded-2xl border border-violet-500/25 bg-gradient-to-b from-violet-950/80 to-indigo-950/50 p-6 shadow-inner">
            <div className="flex items-center gap-2 text-lg font-bold text-white">
              <Rocket className="h-6 w-6 text-violet-300" />
              Manage Leads Smarter
            </div>
            <p className="mt-2 text-sm text-gray-300">
              Close deals faster with Smart Leads.
            </p>
            <div className="mt-4 flex justify-center py-2">
              <Rocket
                className="h-28 w-28 text-violet-400/90 drop-shadow-[0_0_24px_rgba(139,92,246,0.45)]"
                strokeWidth={1}
              />
            </div>
            <button
              type="button"
              className="mt-2 w-full rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
