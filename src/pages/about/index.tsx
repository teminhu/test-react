export default function About() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-slate-800">關於我們</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <p className="text-gray-600 mb-4">這是關於頁面的內容</p>
        <Link to="/">
          <Button variant="secondary">返回首頁</Button>
        </Link>
      </div>
    </div>
  );
}
