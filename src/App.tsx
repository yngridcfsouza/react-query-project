import { ThemeProvider } from "./app/contexts/ThemeProvider";
import { Header } from "./components/Header";
import { UsersList } from "./components/UsersList";

function App() {

  return (
    <ThemeProvider>
      <div className=" mt-20 w-[500px] h-min-[500px] h-fit mx-auto px-4">
        <Header />

        <main>
          <UsersList />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App
