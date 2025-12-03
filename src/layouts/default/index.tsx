import { Outlet } from "react-router-dom";
import Header from "./header";
import SiderBar from "./siderBar";

export default function DefaultLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-100">
      <Header />
      <div className="flex flex-1">
        <SiderBar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
