import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000
});

export const fetchSalesData = async (params) => {
    try {
        const response = await api.get('/sales', { params });
        return response.data;
    } catch (error) {
        console.error('Error:', error);
        return { success: false, error: error.message, data: [] };
    }
};

export const fetchFilterOptions = async () => {
    try {
        const response = await api.get('/filter-options');
        return response.data;
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export default api;

