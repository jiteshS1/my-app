import ThemeToggle from "@/components/common/ThemeToggle";
import UserCard from "@/components/user/UserCard";


type User = {
    id: number;
    name: string;
    email: string;
    phone: string;
};
export default async function UserDetailsPage({
    params,
  }: {
    params: Promise<{ id: string }>
  }) {
    const { id } = await params
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user: User = await res.json();

    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
          <div className="max-w-md w-full bg-white shadow-md rounded-lg p-6">
            <h1 className="text-xl font-bold mb-2">{user.name}</h1>
            <p className="text-gray-700">📧 {user.email}</p>
            <p className="text-gray-700">📞 {user.phone}</p>
            <p className="text-gray-700">🌐 {user.website}</p>
            <p className="text-gray-700">🏢 {user.company.name}</p>
            <p className="text-gray-700">🏙️ {user.address.city}</p>
          </div>
    
          <div className="mt-6">
            <ThemeToggle />
          </div>
        </main>
      );    
  }
  