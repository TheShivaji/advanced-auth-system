import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuthStore } from "../store/authStore";
import toast from "react-hot-toast";


const EmailVerificationPage = () => {
    const [code, setCode] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);
    const navigate = useNavigate();

    const { isLoading, verifyEmail, error } = useAuthStore();
    const handleChange = (index, value) => {
        const newCode = [...code];

        // Paste support
        if (value.length > 1) {
            const pasted = value.slice(0, 6).split("");
            for (let i = 0; i < 6; i++) {
                newCode[i] = pasted[i] || "";
            }
            setCode(newCode);

            const lastFilled = newCode.findLastIndex((d) => d !== "");
            const focusIndex = lastFilled < 5 ? lastFilled + 1 : 5;
            inputRefs.current[focusIndex]?.focus();
        } else {
            newCode[index] = value;
            setCode(newCode);

            if (value && index < 5) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !code[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const verificationCode = code.join("");
        try {
            await verifyEmail(verificationCode);
            navigate("/");
            toast.success("Email verified successfully");
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        if (code.every((d) => d !== "")) {
            handleSubmit(new Event("submit"));
        }
    }, [code]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="auth-card"
        >
            <div className="p-8">
                <h2 className="text-3xl font-bold mb-4 text-center text-white">
                    Verify Email
                </h2>

                <p className="text-center text-gray-400 mb-6 text-sm">
                    Enter the 6-digit code sent to your email
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* 🔥 OTP BOXES */}
                    <div className="flex justify-between gap-2">
                        {code.map((digit, index) => (
                            <input
                                key={index}
                                ref={(el) => (inputRefs.current[index] = el)}
                                type="text"
                                maxLength="1" inputMode="numeric" aria-label={`Verification digit ${index + 1}`}
                                value={digit}
                                onChange={(e) => handleChange(index, e.target.value)}
                                onKeyDown={(e) => handleKeyDown(index, e)}
                                className="otp-input"
                            />
                        ))}
                    </div>
                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    {/* 🔥 BUTTON */}
                    <motion.button
                        whileHover={{ scale: 1 }}
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        disabled={isLoading || code.some((d) => !d)}
                        className="
              w-full py-3
              bg-white text-black font-semibold
              rounded-xl
              hover:bg-gray-200
              transition
              shadow-lg shadow-black/50
              disabled:opacity-50
            "
                    >
                        {isLoading ? "Verifying..." : "Verify Email"}
                    </motion.button>
                </form>
            </div>
        </motion.div>
    );
};

export default EmailVerificationPage;
