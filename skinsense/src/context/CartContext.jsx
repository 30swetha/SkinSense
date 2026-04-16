import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
    const { user } = useAuth();
    const [items, setItems] = useState([]);

    const cartKey = user ? `skinsense_cart_${user.email}` : null;

    useEffect(() => {
        if (cartKey) {
            const saved = localStorage.getItem(cartKey);
            if (saved) {
                setItems(JSON.parse(saved));
            } else {
                setItems([]);
            }
        } else {
            setItems([]);
        }
    }, [cartKey]);

    useEffect(() => {
        if (cartKey) {
            localStorage.setItem(cartKey, JSON.stringify(items));
        }
    }, [items, cartKey]);

    const addItem = (product) => {
        setItems(prev => {
            const exists = prev.find(item => item.id === product.id);
            if (exists) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const removeItem = (id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity < 1) return removeItem(id);
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, quantity } : item
        ));
    };

    const clearCart = () => setItems([]);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);
