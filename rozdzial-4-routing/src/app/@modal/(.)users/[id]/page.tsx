import Link from "next/link";
import { notFound } from "next/navigation";
import { UserProfileCard } from "@/src/components/UserProfileCard";
import { MOCK_USERS } from "@/src/components/UserProfilesList";

export default async function UserModalPage({params,}: {params: Promise<{ id: string }>;}) {
  const { id } = await params;
  const user = MOCK_USERS.find((u) => u.id === id);

  if (!user) {
    notFound();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full relative text-gray-900">
        <div className="flex justify-end mb-2">
          <Link href="/users" className="text-gray-500 hover:text-gray-800 font-bold">
            ✕ Zamknij
          </Link>
        </div>
        <UserProfileCard user={user} />
      </div>
    </div>
  );
}