import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import projectService from "../services/projectService";
import "./Projects.css";

export default function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        loadProjects();
    }, []);

    async function loadProjects() {
        try {
            setLoading(true);
            const data = await projectService.getProjects();
            setProjects(data);
        } catch (err) {
            setError("Failed to load projects: " + err.message);
        } finally {
            setLoading(false);
        }
    }

    function handleProjectClick(projectId) {
        navigate(`/projects/${projectId}`);
    }

    function handleCreateProject(documentType) {
        navigate(`/create-project?type=${documentType}`);
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    }

    function getDocumentIcon(documentType) {
        return documentType === 'word' ? '📄' : '📊';
    }

    if (loading) {
        return (
            <div className="projects-container">
                <div className="loading-spinner">
                    <div className="spinner-large"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="projects-container">
            <div className="projects-header">
                <div className="projects-title">
                    <h1>My Projects</h1>
                    <p>Manage your documents and presentations</p>
                </div>
                <div className="dashboard-actions">
                    <button
                        onClick={() => handleCreateProject('word')}
                        className="btn-primary"
                    >
                        + New Word Document
                    </button>
                    <button
                        onClick={() => handleCreateProject('powerpoint')}
                        className="btn-primary"
                    >
                        + New PowerPoint
                    </button>
                    <button onClick={() => navigate('/dashboard')} className="btn-secondary">
                        Back to Dashboard
                    </button>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="projects-content">
                {projects.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📁</div>
                        <h3>No projects yet</h3>
                        <p>Create your first document to get started</p>
                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
                            <button
                                onClick={() => handleCreateProject('word')}
                                className="btn-primary"
                            >
                                Create Word Document
                            </button>
                            <button
                                onClick={() => handleCreateProject('powerpoint')}
                                className="btn-primary"
                            >
                                Create PowerPoint
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                className="project-card"
                                onClick={() => handleProjectClick(project.id)}
                            >
                                <div className="project-card-header">
                                    <div className="project-icon">
                                        {getDocumentIcon(project.document_type)}
                                    </div>
                                    <div className="project-badge">
                                        {project.document_type === 'word' ? 'Word' : 'PowerPoint'}
                                    </div>
                                </div>
                                <h3>{project.title}</h3>
                                <p>{project.main_topic}</p>
                                <div className="project-meta">
                                    <div className="project-meta-item">
                                        <span>📅</span>
                                        <span>{formatDate(project.created_at)}</span>
                                    </div>
                                    <div className="project-meta-item">
                                        <span>📝</span>
                                        <span>{project.sections?.length || 0} sections</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
