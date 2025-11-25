import React, { useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Signup() {
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmRef = useRef();
    const { signup } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState("");
    const navigate = useNavigate();

    function checkPasswordStrength(password) {
        if (password.length === 0) {
            setPasswordStrength("");
            return;
        }

        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength++;
        if (password.match(/[0-9]/)) strength++;
        if (password.match(/[^a-zA-Z0-9]/)) strength++;

        if (strength <= 1) setPasswordStrength("weak");
        else if (strength <= 3) setPasswordStrength("medium");
        else setPasswordStrength("strong");
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (passwordRef.current.value !== passwordConfirmRef.current.value) {
            return setError("Passwords do not match");
        }

        if (passwordRef.current.value.length < 6) {
            return setError("Password must be at least 6 characters");
        }

        try {
            setError("");
            setLoading(true);
            await signup(emailRef.current.value, passwordRef.current.value);
            navigate("/");
        } catch (err) {
            setError("Failed to create an account: " + err.message);
        }

        setLoading(false);
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Create Account</h2>
                    <p>Sign up to get started</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input
                            id="email"
                            type="email"
                            ref={emailRef}
                            required
                            placeholder="you@example.com"
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            ref={passwordRef}
                            required
                            placeholder="Create a password"
                            autoComplete="new-password"
                            onChange={(e) => checkPasswordStrength(e.target.value)}
                        />
                        {passwordStrength && (
                            <>
                                <div className="password-strength">
                                    <div className={`password-strength-bar password-strength-${passwordStrength}`}></div>
                                </div>
                                <div className="password-strength-text">
                                    Password strength: <strong style={{ textTransform: 'capitalize' }}>{passwordStrength}</strong>
                                </div>
                            </>
                        )}
                    </div>

                    <div className="form-group">
                        <label htmlFor="password-confirm">Confirm Password</label>
                        <input
                            id="password-confirm"
                            type="password"
                            ref={passwordConfirmRef}
                            required
                            placeholder="Confirm your password"
                            autoComplete="new-password"
                        />
                    </div>

                    <button disabled={loading} type="submit" className="auth-button">
                        {loading && <span className="spinner"></span>}
                        {loading ? "Creating Account..." : "Sign Up"}
                    </button>
                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Log In</Link>
                </div>
            </div>
        </div>
    );
}
