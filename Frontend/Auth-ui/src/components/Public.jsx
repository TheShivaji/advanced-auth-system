import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import LoadingSpinner from "./LoadingSpinner";

const Public = () => {
	const { isAuthenticated, user, isCheckingAuth } = useAuthStore();

	if (isCheckingAuth) return <LoadingSpinner />;

	if (isAuthenticated && user?.isVerified) {
		return <Navigate to="/" replace />;
	}

	return <Outlet />;
};

export default Public;
