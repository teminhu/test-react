import { createBrowserRouter } from "react-router-dom";
import DefaultLayout from "@/layouts/default";
import OthersLayout from "@/layouts/others";
import routes from "~react-pages"; // 移到最後避免 TypeScript 匯入相關錯誤提示

// 定義使用 OthersLayout 的路徑
const othersLayoutPaths = ["test"];

// 設定不同 layout 的路由
const defaultRoutes = routes.filter(
  (route) => !othersLayoutPaths.includes(route.path ?? "")
);
const othersRoutes = routes.filter((route) =>
  othersLayoutPaths.includes(route.path ?? "")
);

export const router = createBrowserRouter([
  {
    element: <DefaultLayout />,
    children: defaultRoutes,
  },
  {
    element: <OthersLayout />,
    children: othersRoutes,
  },
]);
