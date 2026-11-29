import { useEffect } from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import LoadingSpinner from "../components/LoadingSpinner";
import Public from "../components/Public";
import Protected from "../components/Protected";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import SignupPage from "../pages/Signup";
import EmailVerificationPage from "../pages/EmailVerificationPage";
import ForgetPasswordPage from "../pages/ForgetPasswordPage";
import ResetPasswordPage from "../pages/ResetPasswordPage";

const router = createBrowserRouter([
	{
		element: <RootLayout />,
		children: [
			{
				element: <Protected />,
				children: [
					{
						path: "/",
						element: <Home />,
					},
				],
			},
			{
				element: <Public />,
				children: [
					{
						path: "/login",
						element: <Login />,
					},
					{
						path: "/signup",
						element: <SignupPage />,
					},
					{
						path: "/forgot-password",
						element: <ForgetPasswordPage />,
					},
				],
			},
			{
				path: "/verify-email",
				element: <EmailVerificationPage />,
			},
			{
				path: "/reset-password/:token",
				element: <ResetPasswordPage />,
			},
			{
				path: "*",
				element: <Navigate to="/" replace />,
			},
		],
	},
]);

const AppRoutes = () => {
	const { isCheckingAuth, checkAuth } = useAuthStore();

	useEffect(() => {
		checkAuth();
	}, [checkAuth]);

	if (isCheckingAuth) return <LoadingSpinner />;

	return <RouterProvider router={router} />;
};

export default AppRoutes;
