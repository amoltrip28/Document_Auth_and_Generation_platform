import React, { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import projectService from "../services/projectService";
import "./Dashboard.css";

export default function Dashboard() {
    const [error, setError] = useState("");
    const [projectCount, setProjectCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        loadStats();
    }, []);

    async function loadStats() {
        try {
            const projects = await projectService.getProjects();
            setProjectCount(projects.length);
        } catch (err) {
            console.error("Failed to load stats:", err);
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        setError("");

        try {
            await logout();
            navigate("/login");
        } catch {
            setError("Failed to log out");
        }
    }

    // Get user initials for avatar
    const getInitials = (email) => {
        return email.charAt(0).toUpperCase();
    };

    function handleActionClick(action) {
        switch (action) {
            case 'create-word':
                navigate('/create-project?type=word');
                break;
            case 'create-powerpoint':
                navigate('/create-project?type=powerpoint');
                break;
            case 'browse-projects':
                navigate('/projects');
                break;
            case 'settings':
                // TODO: Implement settings page
                alert('Settings page coming soon!');
                break;
            default:
                break;
        }
    }

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <div className="dashboard-title">
                    <h1>Dashboard</h1>
                    <p>Welcome back! Here's what's happening today.</p>
                </div>
                <div className="dashboard-actions">
                    <button onClick={handleLogout} className="btn-danger">
                        Log Out
                    </button>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="dashboard-content">
                {/* Profile Card */}
                <div className="profile-card">
                    <div className="profile-avatar">
                        {getInitials(currentUser.email)}
                    </div>
                    <div className="profile-info">
                        <h2>{currentUser.email.split('@')[0]}</h2>
                        <p>{currentUser.email}</p>
                        <span className="profile-badge">✓ Verified</span>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">📄</div>
                        <div className="stat-label">Documents Created</div>
                        <div className="stat-value">{loading ? '...' : projectCount}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">📊</div>
                        <div className="stat-label">Projects</div>
                        <div className="stat-value">{loading ? '...' : projectCount}</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon">⚡</div>
                        <div className="stat-label">AI Generations</div>
                        <div className="stat-value">0</div>
                    </div>
                </div>

                {/* Quick Actions */}
                <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>Quick Actions</h2>
                <div className="actions-grid">
                    <div className="action-card" onClick={() => handleActionClick('create-word')}>
                        <h3>
                            <span className="action-icon">📝</span>
                            Create Word Document
                        </h3>
                        <p>Start a new Word document with AI-powered content generation</p>
                    </div>
                    <div className="action-card" onClick={() => handleActionClick('create-powerpoint')}>
                        <h3>
                            <span className="action-icon">📊</span>
                            Create PowerPoint
                        </h3>
                        <p>Generate professional presentations with AI assistance</p>
                    </div>
                    <div className="action-card" onClick={() => handleActionClick('browse-projects')}>
                        <h3>
                            <span className="action-icon">📁</span>
                            Browse Projects
                        </h3>
                        <p>View and manage your existing documents and projects</p>
                    </div>
                    <div className="action-card" onClick={() => handleActionClick('settings')}>
                        <h3>
                            <span className="action-icon">⚙️</span>
                            Settings
                        </h3>
                        <p>Customize your preferences and account settings</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
