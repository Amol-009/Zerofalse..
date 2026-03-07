import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <nav className="space-y-2">
        <Link href="/(dashboard)" className="block">Dashboard</Link>
        <Link href="/(dashboard)/vulnerabilities" className="block">Vulnerabilities</Link>
        <Link href="/(dashboard)/settings" className="block">Settings</Link>
      </nav>
    </aside>
  );
}