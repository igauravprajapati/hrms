import { Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import Assets from "./pages/Assets";
import Attendance from "./pages/Attendance";
import Dashboard from "./pages/Dashboard";
import Documents from "./pages/Documents";
import Employees from "./pages/Employees";
import Leaves from "./pages/Leaves";
import Licenses from "./pages/Licenses";
import Payroll from "./pages/Payroll";
import Auth from "./pages/Auth";
import { useAuth } from "./context/AuthContext";

export default function App() {
  const { user } = useAuth();

  if (!user) {
    return <Auth />;
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/leaves" element={<Leaves />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/payroll" element={<Payroll />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/licenses" element={<Licenses />} />
      </Routes>
    </AppShell>
  );
}
