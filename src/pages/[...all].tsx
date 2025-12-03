export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-xl text-gray-600">找不到頁面</p>
      <Link to="/">
        <Button>返回首頁</Button>
      </Link>
    </div>
  );
}
