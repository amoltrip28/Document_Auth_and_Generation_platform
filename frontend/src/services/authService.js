import api from './api';

const authService = {
    async register(email, password) {
        const response = await api.post('/auth/register', {
            email,
            password,
        });
        return response.data;
    },

    async login(email, password) {
        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        const response = await api.post('/auth/token', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
        });

        const { access_token } = response.data;
        localStorage.setItem('access_token', access_token);

        // Store user info
        const user = { email };
        localStorage.setItem('user', JSON.stringify(user));

        return { access_token, user };
    },

    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('user');
    },

    getCurrentUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    getToken() {
        return localStorage.getItem('access_token');
    },

    isAuthenticated() {
        return !!this.getToken();
    },
};

export default authService;
