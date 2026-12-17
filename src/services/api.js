import axios from 'axios';

const API_BASE_URL = "http://52.221.60.217:8090/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {  
        'Content-Type': 'application/json'
    },
});

// Add token to requests if available 
api.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => {
        return Promise.reject(error);
    }
);

// API methods
export const apiService = {
    saveAuthData:(token, roles) => {
        localStorage.setItem('token', token)
        localStorage.setItem('roles', JSON.stringify(roles))
    },
    logOut:() => {
        localStorage.removeItem('token')
        localStorage.removeItem('roles')
    },
    hasRole:(role) => {
        const roles = localStorage.getItem('roles')
        return roles ? JSON.parse(roles).includes(role) : false
    },
    isAuthenticated:() => {
        return localStorage.getItem('token') !== null;
    },
    isAdmin() { // Check if user is an admin
        return this.hasRole('ADMIN')
    },
    isCustomer() { // Check if user is a customer
        return this.hasRole('CUSTOMER')
    },
    isAuditor() { // Check if user is an auditor
        return this.hasRole('AUDITOR')
    },

    // Call API from Backend
    login: (body) => {
        return api.post('/auth/login', body);
    },
    register: (body) => {
        return api.post('/auth/register', body)
    },
    forgotPassword: (body) => {
        return api.post('/auth/forgot-password', body)
    },
    resetPassword: (body) => {
        return api.post('/auth/reset-password', body)
    },
    getMyProfile:() => {
        return api.get('/users/me')
    },
    updatePassword: (oldPassword, newPassword) => {
        return api.put('/users/update-password', {
            oldPassword,
            newPassword
        })
    },
    uploadProfilePicture: (file) => {
        const formData = new FormData()
        formData.append('file', file)

        return api.put('/users/profile-picture', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        })
    },

    // Account API
    getMyAccount: () => {
        return api.get('/accounts/me')
    },

    // Transaction API
    makeTransfer: (transferData) => {
        return api.post('/transactions', transferData)
    },
    getTransactions: (accountNumber, page = 0, size = 10) => {
        return api.get(`/transactions/${accountNumber}?page=${page}&size=${size}`)
    },

    // Auditor API
    getSystemTotals: () => {
        return api.get('/auditor/totals')
    },
    findUserByEmail: (email) => {
        return api.get(`/auditor/users?email=${email}`)
    },
    findAccountByAccountNumber: (accountNumber) => {
        return api.get(`/auditor/accounts?accountNumber=${accountNumber}`)
    },
    getTransactionsByAccountNumber: (accountNumber) => {
        return api.get(`/auditor/transactions/by-account?accountNumber=${accountNumber}`)
    },
    getTransactionById: (id) => {
        return api.get(`/auditor/transactions/by-id?id=${id}`)
    }
}

export default api