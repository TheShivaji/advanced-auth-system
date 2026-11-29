import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import LoadingSpinner from "./LoadingSpinner";

const Protected = () => {
	const { isAuthenticated, user, isCheckingAuth } = useAuthStore();

	if (isCheckingAuth) return <LoadingSpinner />;

	if (!isAuthenticated) {
		return <Navigate to="/login" replace />;
	}

	if (!user?.isVerified) {
		return <Navigate to="/verify-email" replace />;
	}

	return <Outlet />;
};

export default Protected;
