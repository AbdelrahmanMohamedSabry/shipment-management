import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import Applayout from "./components/layout/AppLayout";
import GlobalStyles from "./styles/GlobalStyles";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ui/ProtectedRoute";
import Login from "./pages/Login";
import Account from "./pages/Account";
import Shipments from "./pages/Shipments";
import DarkModeProvider from "./context/DarkModeContext.jsx";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

function App() {
  return (
    <DarkModeProvider>
      <QueryClientProvider client={queryClient}>
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            {/* <Route path="/" element={<Applayout />} /> */}

            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Applayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Shipments />} />

              <Route path="account" element={<Account />} />
            </Route>

            <Route path="login" element={<Login />} />
          </Routes>
          <Toaster
            position="top-center"
            gutter="12"
            containerStyle={{ margin: "8px" }}
            toastOptions={{
              success: {
                duration: 3000,
              },
              error: {
                duration: 5000,
              },
              fontSize: "16px",
              maxWidth: "500px",
              padding: "16px 24px",
              backgroundColor: "var(--color-grey-0)",
              color: "var(--color-grey-700)",
            }}
          />
        </BrowserRouter>
      </QueryClientProvider>
    </DarkModeProvider>
  );
}

export default App;
