import { Icon } from "@iconify/react";

export default function Header() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "首頁", icon: "mdi:home" },
    { path: "/about", label: "關於", icon: "mdi:information" },
    { path: "/test", label: "測試", icon: "mdi:flask" },
  ];

  return (
    <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 shadow-lg">
      <div className="flex items-center gap-2">
        <Icon icon="mdi:rocket-launch" />
        <span className="text-xl font-bold">default Layout</span>
      </div>

      <nav className="flex items-center gap-1">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-md transition-colors",
              location.pathname === item.path
                ? "bg-slate-700 text-white"
                : "text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            <Icon icon={item.icon} />
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
