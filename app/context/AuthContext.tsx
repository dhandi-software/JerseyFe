import React, {
  createContext,
  useState,
  useEffect,
  useRef,
  useCallback,
  type ReactNode,
} from "react";
import { authService } from "~/services/authService";
import type { User, LoginCredentials } from "~/types/auth";
import { useNavigate, useLocation } from "react-router";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isLoggingOut: boolean;
  login: (data: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function getDashboardPathForRole(role?: string | null): string {
  switch ((role || "").trim().toLowerCase()) {
    case "customer":
      return "/customer";
    case "desain":
      return "/desain";
    case "gudang":
      return "/gudang";
    case "admin":
      return "/admin";
    case "manager":
      return "/manager";
    default:
      return "/";
  }
}

export function isDestinationAuthorizedForRole(
  fromPath: string | null | undefined,
  role?: string | null,
): boolean {
  if (!fromPath || typeof fromPath !== "string") return false;
  if (fromPath === "/login" || fromPath === "/register" || fromPath === "/") {
    return false;
  }

  const normalizedRole = (role || "").trim().toLowerCase();
  if (fromPath.startsWith("/admin") && normalizedRole !== "admin") return false;
  if (
    fromPath.startsWith("/customer") &&
    normalizedRole !== "customer" &&
    normalizedRole !== "admin"
  ) {
    return false;
  }
  if (fromPath.startsWith("/manager") && normalizedRole !== "manager") {
    return false;
  }
  if (fromPath.startsWith("/desain") && normalizedRole !== "desain") {
    return false;
  }
  if (fromPath.startsWith("/gudang") && normalizedRole !== "gudang") {
    return false;
  }
  return true;
}

function readStoredUser(): User | null {
  if (typeof window === "undefined") return null;
  const savedUser = localStorage.getItem("user");
  const savedToken = localStorage.getItem("jwt");
  if (!savedUser || !savedToken) {
    if (savedUser && !savedToken) {
      localStorage.removeItem("user");
    }
    return null;
  }
  try {
    return JSON.parse(savedUser) as User;
  } catch (error) {
    console.error("Failed to parse user from localStorage", error);
    localStorage.removeItem("user");
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => readStoredUser());
  const [isHydrated, setIsHydrated] = useState<boolean>(
    () => typeof window !== "undefined",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Keep a live ref to location so `login` always reads the latest `location.state.from`
  const locationRef = useRef(location);
  locationRef.current = location;

  useEffect(() => {
    setUser(readStoredUser());
    setIsHydrated(true);
  }, []);

  const login = useCallback(
    async (data: LoginCredentials) => {
      setIsSubmitting(true);
      try {
        const payload = {
          username: data.email || data.username,
          password: data.password,
        };

        const response = await authService.login(payload);

        if (response?.user) {
          const token = response.token;
          const { token: _unusedUserToken, ...cleanUser } =
            response.user as any;
          const userObj: User = cleanUser;

          if (token) {
            localStorage.setItem("jwt", token);
          }
          localStorage.setItem("user", JSON.stringify(userObj));
          setUser(userObj);

          const role = (userObj.role || "").trim().toLowerCase();
          const defaultDashboard = getDashboardPathForRole(role);
          const fromLocation = (locationRef.current.state as any)?.from;
          const fromPath =
            typeof fromLocation === "string"
              ? fromLocation
              : fromLocation?.pathname || null;
          const fromSearch =
            typeof fromLocation === "object" && fromLocation?.search
              ? fromLocation.search
              : "";
          const fromHash =
            typeof fromLocation === "object" && fromLocation?.hash
              ? fromLocation.hash
              : "";

          if (isDestinationAuthorizedForRole(fromPath, role)) {
            navigate(`${fromPath}${fromSearch}${fromHash}`, { replace: true });
          } else {
            navigate(defaultDashboard, { replace: true });
          }
        }
      } catch (error) {
        console.error("Login failed", error);
        throw error;
      } finally {
        setIsSubmitting(false);
      }
    },
    [navigate],
  );

  const logout = useCallback(async () => {
    setIsLoggingOut(true);
    try {
      await Promise.race([
        authService.logout(),
        new Promise((resolve) => setTimeout(resolve, 1500)),
      ]);
    } catch (e) {
      console.warn("Logout error:", e);
    } finally {
      if (typeof window !== "undefined") {
        localStorage.removeItem("user");
        localStorage.removeItem("jwt");
        window.location.replace("/login");
      } else {
        setUser(null);
        setIsLoggingOut(false);
        navigate("/login", { replace: true });
      }
    }
  }, [navigate]);

  const isLoading = !isHydrated || isSubmitting;

  const value = React.useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoading,
      isLoggingOut,
      login,
      logout,
    }),
    [user, isLoading, isLoggingOut, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
