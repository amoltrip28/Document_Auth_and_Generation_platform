import api from './api';

const projectService = {
    async getProjects(skip = 0, limit = 100) {
        const response = await api.get('/projects/', {
            params: { skip, limit },
        });
        return response.data;
    },

    async getProject(projectId) {
        const response = await api.get(`/projects/${projectId}`);
        return response.data;
    },

    async createProject(projectData) {
        const response = await api.post('/projects/', projectData);
        return response.data;
    },

    async getSections(projectId) {
        const response = await api.get(`/projects/${projectId}/sections`);
        return response.data;
    },

    async createSection(projectId, sectionData) {
        const response = await api.post(`/projects/${projectId}/sections`, sectionData);
        return response.data;
    },
};

export default projectService;
