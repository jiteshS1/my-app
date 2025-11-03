import Image from "next/image";
import UserCard from "../../components/user/UserCard";
import Greetings from "@/components/common/Greetings";

export default function UserPage() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center bg-gray-50">
      <UserCard
        name="Jitesh Sharma"  
        email="jitesh.sharma@publicissapient.com"
        profilePic="https://i.pravatar.cc/150?img=3"
      />
      <Greetings name="Jitesh Sharma" />
    </main>
  );
}
