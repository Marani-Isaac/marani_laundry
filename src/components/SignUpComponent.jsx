import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser, FaEyeSlash, FaEye, FaLock, FaEnvelope, FaPhone } from "react-icons/fa";

const Signup = ({ onLogin }) => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    const [phone, setPhone] = useState("");
    const [role, setRole] = useState("client");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const submit = async (e) => {
        e.preventDefault();
        setSuccess("");
        setError("");

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("Please enter a valid email address");
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append("username", username);
            data.append("email", email);
            data.append("password", password);
            data.append("phone", phone);
            data.append("role", role);

            const response = await axios.post(
                "https://wmarani.alwaysdata.net/api/signup",
                data,
                { headers: { 'Content-Type': 'multipart/form-data' } }
            );

            setLoading(false);
            
            // Auto-login the user after successful signup
            if (response.status === 200 || response.status === 201) {
                const userData = response.data.user || {
                    username,
                    email,
                    phone,
                    role
                };
                localStorage.setItem("user", JSON.stringify(userData));
                if (onLogin) onLogin(userData);
                setSuccess(response.data.Success || "Account created successfully! Redirecting...");
                
                // Redirect to home after 1.5 seconds
                setTimeout(() => {
                    navigate('/');
                }, 1500);
            }

        } catch (error) {
            setLoading(false);
            setError(error.response?.data?.error || error.message || "Something went wrong!");
        }
    };

    return (
        <div className="glass-signup-container">
            <div className="glass-signup-wrapper">
                <motion.div
                    className="glass-cardd"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="glass-card-inner">
                        <div className="text-center mb-5">
                            <div className="header-icon">
                                <FaUser className="main-icon" />
                            </div>
                            <h2 className="glass-title">Create Your Account</h2>
                            <p className="glass-subtitle">Join us today!</p>
                        </div>

                        <AnimatePresence>
                            {success && (
                                <motion.div
                                    className="glass-alert glass-alert-success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                >
                                    <i className="bx bx-check-circle me-2"></i>
                                    {success}
                                </motion.div>
                            )}
                            {error && (
                                <motion.div
                                    className="glass-alert glass-alert-error"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                >
                                    <i className="bx bx-error-circle me-2"></i>
                                    {error}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <form onSubmit={submit} className="glass-form">
                            {/* Username Input */}
                            <div className="glass-input-group">
                                <div className="glass-input-icon">
                                    <i className="bx bxs-user"></i>
                                </div>
                                <FaUser className="input-icon" />
                                <input
                                    type="text"
                                    className="glass-input"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* Email Input */}
                            <div className="glass-input-group">
                                <div className="glass-input-icon">
                                    <i className="bx bx-envelope"></i>
                                </div>
                                <FaEnvelope className="input-icon" />
                                <input
                                    type="email"
                                    className="glass-input"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* Password Input */}
                            <div className="glass-input-group">
                                <div className="glass-input-icon">
                                    <i className="bx bxs-lock-alt"></i>
                                </div>
                                <FaLock className="input-icon" />
                                <input
                                    type="password"
                                    className="glass-input"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    minLength="6"
                                    disabled={loading}
                                />
                                <button
                                    type="button"
                                    className="password-toggler"
                                    onClick={() => setShowPassword(!showPassword)}
                                    disabled={loading}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </button>


                            </div>

                            {/* Phone Input */}
                            <div className="glass-input-group">
                                <div className="glass-input-icon">
                                    <i className="bx bxs-phone"></i>
                                </div>
                                <FaPhone className="input-icon" />
                                <input
                                    type="tel"
                                    className="glass-input"
                                    placeholder="Phone Number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                            </div>

                            {/* Role Selection */}
                            <div className="glass-input-group">
                                <div className="glass-input-icon">
                                    <i className="bx bxs-shield"></i>
                                </div>
                                <select
                                    className="glass-input"
                                    value={role}
                                    onChange={(e) => setRole(e.target.value)}
                                    required
                                    disabled={loading}
                                >
                                    <option value="">Select Role</option>
                                    <option value="client">Client</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <motion.button
                                type="submit"
                                className="glass-button"
                                disabled={loading}
                                whileHover={{ scale: loading ? 1 : 1.02 }}
                                whileTap={{ scale: loading ? 1 : 0.98 }}
                            >
                                {loading ? (
                                    <>
                                        <div className="glass-spinner"></div>
                                        <span>Creating Account...</span>
                                    </>
                                ) : (
                                    <>
                                        <i className="bx bx-user-plus me-2"></i>
                                        Sign Up
                                    </>
                                )}
                            </motion.button>

                            <div className="text-center mt-4">
                                <p className="glass-text">
                                    Already have an account?{' '}
                                    <Link to="/SignIn" className="glass-link">
                                        Sign In
                                    </Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Signup;