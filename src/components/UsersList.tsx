import { useUsers } from "@/app/hooks/useUsers";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Switch } from "./ui/switch";

export function UsersList() {
  const { users } = useUsers();

  return (
    <div>
      {users.map(user => (
        <div
          key={user.id}
          className="border rounded-md p-4 mb-4 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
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

          <Switch />
        </div>
        )
      )}
    </div>
  );
}
