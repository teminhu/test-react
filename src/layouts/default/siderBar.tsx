import { Icon } from "@iconify/react";

export default function SiderBar() {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "首頁", icon: "mdi:home" },
    { path: "/about", label: "關於我們", icon: "mdi:information-outline" },
    { path: "/test", label: "測試頁面", icon: "mdi:flask-outline" },
  ];

  return (
    <aside className="w-64 bg-slate-800 text-white min-h-full">
      <div className="p-4">
        <nav className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                location.pathname === item.path
                  ? "bg-slate-700 text-white"
                  : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
              )}
            >
              <Icon icon={item.icon} className="text-xl" />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}
