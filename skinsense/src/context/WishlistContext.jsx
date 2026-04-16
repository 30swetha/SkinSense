import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
    const { user } = useAuth();
    const [wishlist, setWishlist] = useState([]);

    const wishlistKey = user ? `skinsense_wishlist_${user.email}` : null;

    useEffect(() => {
        if (wishlistKey) {
            const saved = localStorage.getItem(wishlistKey);
            if (saved) {
                setWishlist(JSON.parse(saved));
            } else {
                setWishlist([]);
            }
        } else {
            setWishlist([]);
        }
    }, [wishlistKey]);

    useEffect(() => {
        if (wishlistKey) {
            localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
        }
    }, [wishlist, wishlistKey]);

    const toggleWishlist = (product) => {
        setWishlist(prev => {
            const exists = prev.find(item => item.id === product.id);
            if (exists) {
                return prev.filter(item => item.id !== product.id);
            }
            return [...prev, product];
        });
    };

    const isInWishlist = (id) => wishlist.some(item => item.id === id);

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}

export const useWishlist = () => useContext(WishlistContext);
