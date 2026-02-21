import { NavLink } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { useSidebar } from "../contexts/SidebarContext";
import { useMemo } from "react";

export const UserSidebar = () => {
  const { user, logout } = useAuth();
  const { isExpanded, toggleSidebar } = useSidebar();
  const apiBaseUrl = useMemo(
    () => (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, ""),
    []
  );

  const currentAvatarUrl = user?.avatarUrl ? `${apiBaseUrl}/media/${user.avatarUrl}` : null;

  const links = [
    { name: "Mis productos", path: "/my-products", icon: "📦" },
    { name: "Favoritos", path: "/favorites", icon: "❤️" },
    { name: "Compras", path: "/my-purchases", icon: "🛍️", disabled: true },
    { name: "Ventas", path: "/my-sales", icon: "💰", disabled: true },
    { name: "Valoraciones", path: "/reviews", icon: "⭐️", disabled: true },
    { name: "Perfil", path: "/profile", icon: "👤" },
  ];

  return (
    <aside
      className={`relative h-full shrink-0 border-r border-slate-100 bg-white transition-all duration-300 ease-in-out md:sticky md:top-0 ${
        isExpanded ? "w-full md:w-72" : "w-0 overflow-hidden md:w-20 md:overflow-visible"
      }`}
    >
      {/* Toggle Button - Desktop only */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-4 top-1/2 z-50 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition-transform hover:bg-slate-50 md:flex"
      >
        <span className={`text-xs text-slate-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
          ❯
        </span>
      </button>

      <div className="flex flex-col h-full py-8">
        {/* User Info Section */}
        <div className={`mb-8 flex flex-col items-center gap-4 px-4 text-center transition-all duration-300 ${!isExpanded && "md:px-2"}`}>
          <div
            className={`overflow-hidden rounded-full ring-4 ring-slate-50 shadow-md transition-all duration-300 ${
              isExpanded ? "h-24 w-24" : "md:h-12 md:w-12"
            }`}
          >
            {currentAvatarUrl ? (
              <img src={currentAvatarUrl} alt={user?.name} className="h-full w-full object-cover" />
            ) : (
              <div
                className={`flex h-full w-full items-center justify-center bg-[#00abe4]/10 font-bold text-[#00abe4] transition-all duration-300 ${
                  isExpanded ? "text-3xl" : "md:text-lg"
                }`}
              >
                {user?.name?.[0]?.toUpperCase() ?? "U"}
              </div>
            )}
          </div>
          
          <div className={`transition-all duration-300 ${!isExpanded ? "md:opacity-0 md:h-0 overflow-hidden" : "opacity-100"}`}>
            <h3 className="whitespace-nowrap text-lg font-bold text-slate-900">
              {user?.name} {user?.lastNames}
            </h3>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col gap-1 px-3">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.disabled ? "#" : link.path}
              onClick={(e) => link.disabled && e.preventDefault()}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium transition-all ${
                  isActive && !link.disabled
                    ? "bg-[#00abe4] text-white shadow-md shadow-[#00abe4]/20"
                    : "text-slate-600 hover:bg-slate-50 hover:text-[#00abe4]"
                } ${link.disabled ? "opacity-50 cursor-not-allowed" : ""}`
              }
            >
              <span className={`text-xl transition-all duration-300 ${!isExpanded && "md:mx-auto"}`}>
                {link.icon}
              </span>
              <span
                className={`whitespace-nowrap transition-all duration-300 ${
                  !isExpanded ? "md:w-0 md:opacity-0 overflow-hidden" : "w-auto opacity-100"
                }`}
              >
                {link.name}
              </span>
              {link.disabled && isExpanded && (
                <span className="ml-auto text-[10px] uppercase font-bold text-slate-400">Pronto</span>
              )}
            </NavLink>
          ))}

          <div className="mt-4 border-t border-slate-100 pt-4">
            <button
              onClick={() => void logout()}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[15px] font-medium text-red-500 transition-all hover:bg-red-50 hover:text-red-600"
            >
              <span className={`text-xl transition-all duration-300 ${!isExpanded && "md:mx-auto"}`}>
                🚪
              </span>
              <span
                className={`whitespace-nowrap transition-all duration-300 ${
                  !isExpanded ? "md:w-0 md:opacity-0 overflow-hidden" : "w-auto opacity-100"
                }`}
              >
                Cerrar sesión
              </span>
            </button>
          </div>
        </nav>
      </div>
    </aside>
  );
};
