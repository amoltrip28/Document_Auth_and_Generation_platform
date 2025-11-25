import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import projectService from "../services/projectService";
import "./Auth.css";

export default function CreateProject() {
    const [searchParams] = useSearchParams();
    const documentType = searchParams.get('type') || 'word';
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        main_topic: "",
        document_type: documentType,
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!formData.title || !formData.main_topic) {
            return setError("Please fill in all fields");
        }

        try {
            setError("");
            setLoading(true);
            const project = await projectService.createProject(formData);
            navigate(`/projects/${project.id}`);
        } catch (err) {
            setError("Failed to create project: " + err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card" style={{ maxWidth: '600px' }}>
                <div className="auth-header">
                    <h2>
                        {documentType === 'word' ? '📄 Create Word Document' : '📊 Create PowerPoint'}
                    </h2>
                    <p>Start a new {documentType === 'word' ? 'document' : 'presentation'} with AI assistance</p>
                </div>

                {error && <div className="error-message">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="title">Project Title</label>
                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                            placeholder="e.g., Marketing Strategy 2024"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="main_topic">Main Topic</label>
                        <textarea
                            id="main_topic"
                            name="main_topic"
                            value={formData.main_topic}
                            onChange={handleChange}
                            required
                            placeholder="Describe the main topic or purpose of this document..."
                            rows="4"
                            style={{ resize: 'vertical' }}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="document_type">Document Type</label>
                        <select
                            id="document_type"
                            name="document_type"
                            value={formData.document_type}
                            onChange={handleChange}
                            style={{
                                padding: '0.875rem 1rem',
                                fontSize: '1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid var(--input-border)',
                                background: 'var(--input-bg)',
                                color: 'var(--text-primary)',
                                width: '100%',
                            }}
                        >
                            <option value="word">Word Document</option>
                            <option value="powerpoint">PowerPoint Presentation</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                        <button
                            type="button"
                            onClick={() => navigate('/projects')}
                            className="btn-secondary"
                            style={{ flex: 1 }}
                        >
                            Cancel
                        </button>
                        <button
                            disabled={loading}
                            type="submit"
                            className="auth-button"
                            style={{ flex: 1 }}
                        >
                            {loading && <span className="spinner"></span>}
                            {loading ? "Creating..." : "Create Project"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
