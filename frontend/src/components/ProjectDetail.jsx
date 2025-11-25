import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import projectService from "../services/projectService";
import "./Projects.css";

export default function ProjectDetail() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const [project, setProject] = useState(null);
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showAddSection, setShowAddSection] = useState(false);
    const [newSection, setNewSection] = useState({
        section_title: "",
        order_index: 0,
        content: "",
    });

    useEffect(() => {
        loadProjectData();
    }, [projectId]);

    async function loadProjectData() {
        try {
            setLoading(true);
            const [projectData, sectionsData] = await Promise.all([
                projectService.getProject(projectId),
                projectService.getSections(projectId),
            ]);
            setProject(projectData);
            setSections(sectionsData);
            setNewSection(prev => ({ ...prev, order_index: sectionsData.length }));
        } catch (err) {
            setError("Failed to load project: " + err.message);
        } finally {
            setLoading(false);
        }
    }

    async function handleAddSection(e) {
        e.preventDefault();
        try {
            setError("");
            const section = await projectService.createSection(projectId, newSection);
            setSections([...sections, section]);
            setNewSection({
                section_title: "",
                order_index: sections.length + 1,
                content: "",
            });
            setShowAddSection(false);
        } catch (err) {
            setError("Failed to add section: " + err.message);
        }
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

    if (!project) {
        return (
            <div className="projects-container">
                <div className="empty-state">
                    <div className="empty-state-icon">❌</div>
                    <h3>Project not found</h3>
                    <button onClick={() => navigate('/projects')} className="btn-primary">
                        Back to Projects
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="projects-container">
            <div className="projects-header">
                <div className="projects-title">
                    <h1>{project.title}</h1>
                    <p>{project.main_topic}</p>
                </div>
                <div className="dashboard-actions">
                    <button onClick={() => setShowAddSection(!showAddSection)} className="btn-primary">
                        + Add Section
                    </button>
                    <button onClick={() => navigate('/projects')} className="btn-secondary">
                        Back to Projects
                    </button>
                </div>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="projects-content">
                {/* Project Info Card */}
                <div className="project-card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                    <div className="project-card-header">
                        <div className="project-icon">
                            {project.document_type === 'word' ? '📄' : '📊'}
                        </div>
                        <div className="project-badge">
                            {project.document_type === 'word' ? 'Word' : 'PowerPoint'}
                        </div>
                    </div>
                    <div className="project-meta">
                        <div className="project-meta-item">
                            <span>📅</span>
                            <span>Created: {new Date(project.created_at).toLocaleDateString()}</span>
                        </div>
                        <div className="project-meta-item">
                            <span>📝</span>
                            <span>{sections.length} sections</span>
                        </div>
                    </div>
                </div>

                {/* Add Section Form */}
                {showAddSection && (
                    <div className="project-card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Add New Section</h3>
                        <form onSubmit={handleAddSection} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                            <div className="form-group">
                                <label htmlFor="section_title">Section Title</label>
                                <input
                                    id="section_title"
                                    type="text"
                                    value={newSection.section_title}
                                    onChange={(e) => setNewSection({ ...newSection, section_title: e.target.value })}
                                    required
                                    placeholder="e.g., Introduction"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="content">Content (Optional)</label>
                                <textarea
                                    id="content"
                                    value={newSection.content || ""}
                                    onChange={(e) => setNewSection({ ...newSection, content: e.target.value })}
                                    placeholder="Enter section content..."
                                    rows="4"
                                    style={{ resize: 'vertical' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--spacing-md)' }}>
                                <button type="button" onClick={() => setShowAddSection(false)} className="btn-secondary">
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary">
                                    Add Section
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Sections List */}
                <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>Sections</h2>
                {sections.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">📝</div>
                        <h3>No sections yet</h3>
                        <p>Add your first section to start building your document</p>
                        <button onClick={() => setShowAddSection(true)} className="btn-primary">
                            Add Section
                        </button>
                    </div>
                ) : (
                    <div className="projects-grid">
                        {sections.map((section) => (
                            <div key={section.id} className="project-card">
                                <h3>{section.section_title}</h3>
                                <p>{section.content || "No content yet"}</p>
                                <div className="project-meta">
                                    <div className="project-meta-item">
                                        <span>#</span>
                                        <span>Order: {section.order_index + 1}</span>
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
