import React, { createContext, useState, useContext } from 'react';
import { MENU_ITEMS, TABLES, ORDERS, REVIEWS } from '../data/mockData';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [menuItems, setMenuItems] = useState(MENU_ITEMS);
    const [tables, setTables] = useState(TABLES);
    const [orders, setOrders] = useState(ORDERS);
    const [reviews, setReviews] = useState(REVIEWS);

    // Menu Management
    const addMenuItem = (item) => {
        setMenuItems([...menuItems, { ...item, id: Date.now().toString() }]);
    };

    const updateMenuItem = (id, updatedItem) => {
        setMenuItems(menuItems.map((item) => (item.id === id ? updatedItem : item)));
    };

    const deleteMenuItem = (id) => {
        setMenuItems(menuItems.filter((item) => item.id !== id));
    };

    // Order Management
    const addOrder = (order) => {
        setOrders([...orders, { ...order, id: Date.now().toString(), status: 'Pending', date: new Date().toLocaleString() }]);
    };

    const updateOrderStatus = (id, status) => {
        setOrders(orders.map(order => order.id === id ? { ...order, status } : order));
    };

    // Reservations
    const reserveTable = (tableId) => {
        setTables(tables.map(table => table.id === tableId ? { ...table, status: 'Reserved' } : table));
    };


    // Reviews
    const addReview = (review) => {
        setReviews([...reviews, { ...review, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] }]);
    };

    return (
        <DataContext.Provider
            value={{
                menuItems,
                addMenuItem,
                updateMenuItem,
                deleteMenuItem,
                tables,
                reserveTable,
                orders,
                addOrder,
                updateOrderStatus,
                reviews,
                addReview
            }}
        >
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
