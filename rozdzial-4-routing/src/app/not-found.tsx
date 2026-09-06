import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="p-4 text-center">
      Page not found
      <Link href="/users"> Powrót do listy użytkowników </Link>
    </div>
  );
}