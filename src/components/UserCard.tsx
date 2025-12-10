interface User {
  id: number;
  name: string;
  email: string;
  username: string;
}

interface Props {
  user: User;
}

function UserCard({ user }: Props) {
  return (
    <div
      style={{
        padding: 15,
        border: "5px solid #bbb",
        borderRadius: 8,
        marginBottom: 10,
      }}
    >
      <h3><b>Full name:</b> {user.name}</h3>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Username:</b> {user.username}</p>
    </div>
  );
}

export default UserCard;
