import { UserProfileList } from "@/src/components/UserProfilesList";

export default async function UsersPage() {
    //throw new Error("Test błędu")
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return <UserProfileList />;
}