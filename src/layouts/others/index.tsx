import { Outlet } from "react-router-dom";
import { Icon } from "@iconify/react";

export default function OthersLayout() {
  return (
    <div className="min-h-screen flex flex-col ">
      <header className="h-16 bg-black/30 text-white flex items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold">測試OthersLayout</span>
        </div>
        <Link
          to="/"
          className="text-white hover:text-gray-600 transition-colors"
        >
          <Icon icon="mdi:arrow-left" className="inline mr-1" />
          返回首頁
        </Link>
      </header>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
