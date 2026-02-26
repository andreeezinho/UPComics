import api from "../api";

export const auth = async (credentials) => {
    try {
        const response = await api.post('/auth', credentials);
        
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const authGoogle = async (code) => {
    try {
        const response = await api.post('/google-auth', {code});
        
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const getGoogleLink = async () => {
    try {
        const response = await api.get('/google-link')
        
        return response.data;
    } catch (error) {   
        throw error;
    }
}

export const getUser = async () => {
    try {
        const response = await api.get('/me',{
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`
            }
        });

        return response.data;
    } catch (error) {
        throw error;
    }
}