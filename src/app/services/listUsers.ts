import type { IUser } from "../types/iUser";

export async function listUsers() {
  const response = await fetch('https://localhost:3000/users');
  const body = await response.json();

  return body as IUser[];
}
