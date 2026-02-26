import axios from "axios";

export const generateQuote = async () => {
    try {
        const response = await axios.get('https://geek-quote-api.vercel.app/v1/quote');

        return response.data;
    } catch (error) {
        return null;
    }
}