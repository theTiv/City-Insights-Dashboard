import { useEffect } from "react";
import { useTheme } from "../store/theme";

export default function Header() {
  const { dark, toggle } = useTheme();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <header
      className="flex items-center justify-between p-4 border 
                        bg-[color:var(--panel)] border-[color:var(--muted)]"
    >
      <h1 className="text-xl font-semibold">City Insights Dashboard</h1>
      <button
        onClick={toggle}
        className="px-3 py-1 rounded border text-sm
                         border-[color:var(--muted)]"
      >
        {dark ? "Light mode" : "Dark mode"}
      </button>
    </header>
  );
}
