import { ThemeProvider } from "./app/contexts/ThemeProvider";
import { queryClient } from "./app/libs/queryClient";
import { Header } from "./components/Header";
import { UserForm } from "./components/UserForm";
import { UsersList } from "./components/UsersList";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <div className=" mt-20 w-[500px] h-min-[500px] h-fit mx-auto px-4">
          <Header />

          <main className="mt-10 space-y-3">
            <UserForm />
            <UsersList />
          </main>
        </div>
      </ThemeProvider>

      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

export default App
