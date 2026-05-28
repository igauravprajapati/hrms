import { createContext, useContext, useMemo, useState } from "react";
import { apiRequest } from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("hrms_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);
  const role = user?.role;

  function saveSession(data, fallbackUser) {
    const nextUser = data?.user || fallbackUser;
    const token = data?.token || `demo-jwt-${Date.now()}`;
    localStorage.setItem("hrms_token", token);
    localStorage.setItem("hrms_user", JSON.stringify(nextUser));
    setUser(nextUser);
  }

  async function login(payload) {
    setLoading(true);
    try {
      const data = await apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload) });
      saveSession(data);
    } catch {
      saveSession(null, buildLocalUser(payload.email));
    } finally {
      setLoading(false);
    }
  }

  async function registerCompany(payload) {
    setLoading(true);
    try {
      const data = await apiRequest("/auth/register-company", { method: "POST", body: JSON.stringify(payload) });
      saveSession(data);
    } catch {
      saveSession(null, {
        id: crypto.randomUUID(),
        name: payload.name,
        email: payload.email,
        role: "admin",
        department: payload.department || "Administration",
        position: payload.position || "Company Admin",
        location: "Noida",
        company: buildCompany(payload.companyName)
      });
    } finally {
      setLoading(false);
    }
  }

  async function registerEmployee(payload) {
    setLoading(true);
    try {
      const data = await apiRequest("/auth/register-employee", { method: "POST", body: JSON.stringify(payload) });
      saveSession(data);
    } catch {
      saveSession(null, {
        id: crypto.randomUUID(),
        name: payload.name,
        email: payload.email,
        role: "employee",
        department: payload.department,
        position: payload.position,
        location: "Noida",
        company: buildCompany(payload.companySlug || "Company Workspace")
      });
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("hrms_token");
    localStorage.removeItem("hrms_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, role, loading, login, registerCompany, registerEmployee, logout }), [role, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}

function buildCompany(name) {
  const trialEndsAt = new Date();
  trialEndsAt.setDate(trialEndsAt.getDate() + 7);
  return {
    name: name || "SYSDALDYN Consultancy Pvt. Ltd.",
    accountType: "client",
    plan: "trial",
    subscriptionStatus: "trialing",
    trialEndsAt: trialEndsAt.toISOString(),
    employeeLimit: 25,
    payrollEnabled: true
  };
}

function buildLocalUser(email) {
  const normalizedEmail = email.toLowerCase();
  const role = email.includes("manager")
    ? "manager"
    : email.includes("delivery")
      ? "delivery_head"
      : email.includes("hr")
        ? "hr"
        : email.includes("admin")
          ? "admin"
          : "employee";

  const names = {
    employee: normalizedEmail.startsWith("gaurav") ? "Gaurav" : "Ashis Kumar",
    manager: "Nisha Rao",
    delivery_head: "Kabir Anand",
    hr: "HR Manager",
    admin: "System Admin"
  };
  const isInternal = normalizedEmail.endsWith("@systeldian.in") || normalizedEmail.endsWith("@sysdaldyn.com");

  return {
    id: crypto.randomUUID(),
    name: names[role],
    email,
    role,
    department: role === "employee" ? "Engineering" : "Administration",
    position: role === "employee" ? "React Developer" : role.replace("_", " "),
    location: "Noida",
    company: isInternal
      ? {
          name: "SYSDALDYN Consultancy Pvt. Ltd.",
          accountType: "internal",
          plan: "internal",
          subscriptionStatus: "free_internal",
          employeeLimit: "Unlimited",
          payrollEnabled: true
        }
      : buildCompany("External Company")
  };
}
