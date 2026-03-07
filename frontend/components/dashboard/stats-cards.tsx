export default function StatsCards() {
  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="border p-4 rounded">
        <h3>Total Scans</h3>
        <p>123</p>
      </div>
      <div className="border p-4 rounded">
        <h3>Vulnerabilities Found</h3>
        <p>45</p>
      </div>
      <div className="border p-4 rounded">
        <h3>Fixed</h3>
        <p>30</p>
      </div>
      <div className="border p-4 rounded">
        <h3>Security Score</h3>
        <p>85%</p>
      </div>
    </div>
  );
}