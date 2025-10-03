import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const users = [
  { id: Math.random(), name: 'Yngrid Ferreira Souza', username: 'yngridcfsouza' },
  { id: Math.random(), name: 'Mateus Silva' , username: 'maateusilva' },
  { id: Math.random(), name: 'Rodrigo Costa' , username: 'costarodrigo22' },
  { id: Math.random(), name: 'Guilherme Vieira' , username: 'viieiiragui' },
];

export function UsersList() {
  return (
    <div>
      {users.map(user => (
        <div
          key={user.id}
          className="border rounded-md p-4 mb-4 flex items-center gap-4"
        >
          <Avatar>
            <AvatarImage
              src={`https://github.com/${user.username}.png`} />
            <AvatarFallback>
              {user.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div>
            <strong className="block text-lg leading-4">{user.name}</strong>
            <span className="text-sm text-gray-400">@{user.username}</span>
          </div>
        </div>
        )
      )}
    </div>
  );
}
