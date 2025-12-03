export default function Test() {
  const [name, setName] = useState("Hello");

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-slate-800">測試頁面</h1>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <p className="text-gray-600 mb-4">Name: {name}</p>
        <Button onClick={() => setName("World")}>Change Name</Button>
      </div>
    </div>
  );
}
