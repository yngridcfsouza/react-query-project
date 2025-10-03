import { ThemeSwitcher } from "./ThemeSwitcher";

export function Header() {
  return (
    <header className="flex items-center justify-between gap-2 mb-10">
      <div>
        <h1 className="font-bold text-3xl -tracking-wider">theUsers</h1>
        <small className="text-gray-400">by Yngrid</small>
      </div>

      <ThemeSwitcher />
    </header>
  );
}
