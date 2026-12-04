import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAuthToken } from "./utils/authSession";

function PrivateRoute({ children }) {
  const navigate = useNavigate();
  const token = getAuthToken();

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
    }
  }, [token, navigate]);

  if (!token) {
    return null;
  }

  return children;
}

export default PrivateRoute;
