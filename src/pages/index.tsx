export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-slate-800">首頁</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <p className="text-gray-600 mb-4">歡迎來到 React Router 範例</p>
        <p className="text-2xl mb-4">計數: {count}</p>
        <div className="flex gap-4">
          <Button onClick={() => setCount(count + 1)}>+1</Button>
          <Link to="/about">
            <Button variant="outline">前往關於頁面</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
