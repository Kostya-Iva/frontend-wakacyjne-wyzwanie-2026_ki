import { notFound } from "next/navigation";
import { UserProfileCard } from "@/src/components/UserProfileCard";
import { MOCK_USERS } from "@/src/components/UserProfilesList";

export default async function UserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = MOCK_USERS.find((u) => u.id === id);

  if (!user) {
    notFound();
  }

  return (
    <div className="p-8 max-w-md mx-auto">
      <UserProfileCard user={user} />
    </div>
  );
}