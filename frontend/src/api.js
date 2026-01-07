import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const departmentApi = {
    create: (data) => api.post('/departments', data),
    getAll: () => api.get('/departments'),
    getById: (id) => api.get(`/departments/${id}`),
    searchByName: (name) => api.get(`/search/departments/name/${name}`),
};

export const employeeApi = {
    create: (data) => api.post('/employees', data),
    getById: (id) => api.get(`/employees/${id}`),
    getByDeptId: (did) => api.get(`/employees/dept/${did}`),
    getByDeptName: (dname) => api.get(`/employees/dept-name/${dname}`),
    searchByName: (name) => api.get(`/search/employees/name/${name}`),
    searchByNameElastic: (name) => api.get(`/search/employees/name/${name}`),
    searchByDeptName: (dname) => api.get(`/search/employees/dname/${dname}`),
    sync: () => api.post('/employees/sync'),
    syncDepts: () => api.post('/departments/sync'),
};

let dummy=0;

export default api;
