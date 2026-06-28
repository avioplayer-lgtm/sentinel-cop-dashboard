import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AORManagement from "./pages/AORManagement";
import ColumnManagement from "./pages/ColumnManagement";
import Dashboard from "./pages/Dashboard";
import Reports from "./pages/Reports";
import RoutePlanning from "./pages/RoutePlanning";
import Settings from "./pages/Settings";

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate
              to="/dashboard"
              replace
            />
          }
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/aors"
          element={<AORManagement />}
        />

        <Route
          path="/admin/columns"
          element={<ColumnManagement />}
        />

        <Route
          path="/admin/routes"
          element={<RoutePlanning />}
        />

        <Route
          path="/reports"
          element={<Reports />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />
      </Routes>
    </MainLayout>
  );
}

export default App;
