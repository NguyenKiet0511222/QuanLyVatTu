import { Navigate, Outlet } from "react-router-dom";
import { useVersion } from "../../context/VersionContext";

const AuthGuard = () => {
  const user = localStorage.getItem("user");
  const { toPath } = useVersion();

  if (!user) {
    return <Navigate to={toPath("/login")} replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
