import { useTheme } from "./store/theme";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

export default function App() {
  // `Header` writes the html.dark class + localStorage
  return (
    <div className="min-h-screen text-[color:var(--text)] bg-[color:var(--bg)]">
      <Header />
      <Dashboard />
    </div>
  );
}
