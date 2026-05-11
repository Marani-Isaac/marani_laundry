import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { FaUser, FaEnvelope, FaEye, FaEyeSlash, FaLock } from 'react-icons/fa'
import { motion, AnimatePresence } from "framer-motion"; // For smooth animations

const Signin = ({ onLogin }) => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    setSuccess("")

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      setLoading(false)
      return;
    }

    try {
      const data = new FormData()
      data.append("email", email.trim())
      data.append("password", password)

      const response = await axios.post(
        "https://wmarani.alwaysdata.net/api/login",
        data,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      )

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user))
        if (onLogin) onLogin(response.data.user)
        navigate('/')
      } else {
        setError(response.data.message || "Login failed")
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || "Network error. Please try again."
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="signin-page">
      <div className="signin-container">
        <motion.div
          className="glass-cardd"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-cards">
            {/* Header with Icon */}
            <div className="card-header">
              <div className="header-icon p-5px m-4px">
                <FaUser className="main-icon" />
              </div>
              <h2 className="card-title">Welcome Back</h2>
              <p className="card-subtitle">Sign in to continue to your account</p>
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

            <form onSubmit={submit} className="signin-form">
              {/* Email Input */}
              <div className="input-group">
                <div className="input-wrapper">
                  <FaEnvelope className="input-icon" />
                  <input
                    id="email"
                    type="email"
                    className="form-inpur "
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="input-group">
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="form-inpur "
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle m-10px"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>

              <button
                className="submit-btn"
                type="submit"
                disabled={loading || !email || !password}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Signing In...
                  </>
                ) : (
                  'Sign In'
                )}
              </button>

              <div className="form-footer">
                <p>
                  Don't have an account?{' '}
                  <Link to="/signup" className="signup-link">
                    Create one
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Signin