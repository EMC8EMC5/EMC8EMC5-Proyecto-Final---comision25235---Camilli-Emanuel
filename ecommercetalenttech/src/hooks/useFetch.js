// src/hooks/useFetch.js
import { useState, useEffect } from 'react';
import axios from 'axios';

// Utilizaremos Fake Store API como ejemplo (pública y con estructura de producto)
const BASE_URL = 'https://fakestoreapi.com';

export const useFetch = (endpoint) => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await axios.get(`${BASE_URL}${endpoint}`);
                setData(response.data);
                setIsLoading(false);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError('Hubo un error al cargar los datos. Intente más tarde.');
                setIsLoading(false);
            }
        };

        fetchData();
    }, [endpoint]);

    return { data, isLoading, error };
};