// src/components/User/RandomUser.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RandomUser = () => {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await axios.get('https://randomuser.me/api/?inc=name,picture');
                const userData = response.data.results[0];
                setUser(userData);
                setIsLoading(false);
            } catch (error) {
                console.error("Error al obtener el usuario:", error);
                setIsLoading(false);
            }
        };
        fetchUser();
    }, []);

    if (isLoading) {
        return <div style={{ color: 'var(--color-blanco)' }}>Cargando usuario...</div>;
    }

    if (!user) {
        return null;
    }

    const name = `${user.name.first} ${user.name.last}`;
    const userStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        color: 'var(--color-blanco)'
    };

    return (
        <div style={userStyle}>
            <img 
                src={user.picture.thumbnail} 
                alt={name} 
                style={{ borderRadius: '50%', width: '35px', height: '35px', border: '2px solid var(--color-acento)' }} 
            />
            <span>{name}</span>
        </div>
    );
};

export default RandomUser;