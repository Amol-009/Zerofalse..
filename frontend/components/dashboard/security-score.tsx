export default function SecurityScore() {
  return (
    <div className="border p-4 rounded">
      <h3 className="text-lg font-bold">Security Score</h3>
      <div className="w-full bg-gray-200 rounded-full h-4">
        <div className="bg-green-600 h-4 rounded-full" style={{ width: '85%' }}></div>
      </div>
      <p>85%</p>
    </div>
  );
}