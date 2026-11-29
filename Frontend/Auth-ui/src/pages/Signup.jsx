import { motion } from "framer-motion";
import Input from "../components/Input";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PasswordStrengthMeter from "../components/PasswordStrengthMeter";
import { User, Mail, Lock, Loader } from "lucide-react";
import { useAuthStore } from "../store/authStore";

const SignUpPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { signup, error, isLoading } = useAuthStore();
    const navigate = useNavigate();

    const handleSignUp = async (e) => {
        e.preventDefault();
        try {
            await signup(email, password, name);
            navigate("/verify-email");
        } catch (error) {
            console.error("Signup error:", error);
        }
    };

    // ✅ UI YAHAN HOGA (NOT inside function)
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="auth-card"
        >
            <div className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-center text-white">
                    Create your account
                </h2><p className="form-description">A fresh start. Your own space.</p>

                <form onSubmit={handleSignUp} className="space-y-4">
                    <Input
                        icon={User}
                        type="text" autoComplete="name" required
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <Input
                        icon={Mail}
                        type="email" autoComplete="email" required
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <Input
                        icon={Lock}
                        type="password" autoComplete="new-password" minLength={6} required
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && (
                        <p className="text-red-400 text-sm mt-1">{error}</p>
                    )}

                    <PasswordStrengthMeter password={password} />

                    <motion.button
                        type="submit"
                        disabled={isLoading}
                        whileHover={{ scale: 1 }}
                        whileTap={{ scale: 0.98 }}
                        className="
              mt-2 w-full py-3 
              bg-white text-black font-semibold
              rounded-xl
              hover:bg-gray-200
              transition
              shadow-lg shadow-black/50
            "
                    >
                        {isLoading ? (
                            <Loader className="animate-spin mx-auto" size={20} />
                        ) : (
                            "Sign Up"
                        )}
                    </motion.button>
                </form>
            </div>

            <div className="px-8 py-4 bg-white/5 border-t border-white/10 flex justify-center">
                <p className="text-sm text-gray-400">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-gray-200 hover:text-white transition"
                    >
                        Login
                    </Link>
                </p>
            </div>
        </motion.div>
    );
};

export default SignUpPage;
