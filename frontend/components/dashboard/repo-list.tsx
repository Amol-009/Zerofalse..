export default function RepoList() {
  const repos = [
    { id: 1, name: 'my-repo', status: 'Scanned' },
    { id: 2, name: 'another-repo', status: 'Pending' },
  ];

  return (
    <div className="border p-4 rounded">
      <h3 className="text-lg font-bold">Repositories</h3>
      <ul>
        {repos.map(r => (
          <li key={r.id} className="flex justify-between">
            <span>{r.name}</span>
            <span>{r.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}