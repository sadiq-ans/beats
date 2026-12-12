
import { createContext, useEffect, useState } from "react";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {

    // Get favorite data from localStorage
    const [favorite, setFavorite] = useState(() => {
        const favoriteData = localStorage.getItem("favoriteData");
        return favoriteData ? JSON.parse(favoriteData) : [];
    });

    // Add or remove favorite
    const addFavorite = (id) => {
        setFavorite((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    // Save favorite data to localStorage
    useEffect(() => {
        localStorage.setItem("favoriteData", JSON.stringify(favorite));
    }, [favorite]);

    const isFavorite = (id) => favorite.includes(id);

    return (
        <FavoriteContext.Provider
            value={{ favorite, addFavorite, isFavorite }}
        >
            {children}
        </FavoriteContext.Provider>
    );
};
