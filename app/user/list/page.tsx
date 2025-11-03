import ThemeToggle from "@/components/common/ThemeToggle";
import UserCard from "@/components/user/UserCard";


type User = {
    id: number;
    name: string;
    email: string;
    phone: string;
};
export default async function UserListPage() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const users: User[] = await res.json();

    return (
      <main className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
         <div className="p-4">
            <h1 className="text-2xl font-bold mb-4">User List</h1>
            <ul className="space-y-2">
                {users.map((user) => (
                <li key={user.id} className="border p-2 rounded">
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-gray-600">{user.email}</p>
                    <p className="text-gray-600">{user.phone}</p>
                </li>
                ))}
            </ul>
            </div>
            
                  <ThemeToggle />
      </main>
    );
  }
  