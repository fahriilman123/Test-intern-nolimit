import { useQuery } from "@tanstack/react-query";
import UserCard from "./UserCard";

interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

interface Props {
  searchText: string;
}

function UserList({ searchText }: Props) {
  const { data, isLoading, isError } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      return res.json() as Promise<User[]>;
    },
  });

  if (isLoading) return <p>Loading users...</p>;
  if (isError) return <p>Error loading users.</p>;

  const filtered = data?.filter((user) =>
    user.name.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div>
      {filtered && filtered.length > 0 ? (
        filtered.map((user) => <UserCard key={user.id} user={user} />)
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}

export default UserList;
