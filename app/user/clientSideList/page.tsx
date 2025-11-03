"use client";
import { useFetch } from "../../hooks/useFetch";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function clientSideListPage() {
  const { data, loading, error } = useFetch<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      {data?.map((user) => (
        <div key={user.id} className="border-b py-2">
          <p className="font-semibold">{user.name}</p>
          <p className="text-gray-600">{user.email}</p>
        </div>
      ))}
    </div>
  );
}
