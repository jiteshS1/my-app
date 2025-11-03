import Image from "next/image";

interface UserCardProps {
  name: string;
  email: string;
  profilePic: string;
}

const UserCard: React.FC<UserCardProps> = ({ name, email, profilePic }) => {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-md rounded-2xl p-4 flex items-center space-x-4 hover:shadow-lg transition-shadow">
      <Image
        src={profilePic}
        alt={name}
        width={64}
        height={64}
        className="rounded-full object-cover"
      />
      <div>
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <p className="text-sm text-gray-500">{email}</p>
      </div>
    </div>
  );
};

export default UserCard;