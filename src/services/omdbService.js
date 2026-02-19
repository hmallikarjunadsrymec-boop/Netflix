import axios from 'axios';

const API_KEY = '2b618372';
const BASE_URL = 'https://www.omdbapi.com/';

export const fetchMovies = async (searchQuery) => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                s: searchQuery,
                apikey: API_KEY,
                type: 'movie'
            }
        });

        if (response.data.Response === 'True') {
            return response.data.Search;
        } else {
            throw new Error(response.data.Error || 'Failed to fetch movies');
        }
    } catch (error) {
        console.error('Error fetching movies:', error);
        throw error;
    }
};

export const fetchMovieDetail = async (id) => {
    try {
        const response = await axios.get(BASE_URL, {
            params: {
                i: id,
                apikey: API_KEY,
                plot: 'full'
            }
        });

        if (response.data.Response === 'True') {
            return response.data;
        } else {
            throw new Error(response.data.Error || 'Failed to fetch movie details');
        }
    } catch (error) {
        console.error('Error fetching movie detail:', error);
        throw error;
    }
};
