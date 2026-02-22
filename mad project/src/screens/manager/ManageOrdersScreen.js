import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const ManageOrdersScreen = () => {
    const { orders, updateOrderStatus } = useData();
    const sortedOrders = [...orders].reverse(); // Newest first

    const statusOptions = ['Pending', 'Preparing', 'Ready', 'Delivered'];

    const advanceStatus = (order) => {
        const currentIndex = statusOptions.indexOf(order.status);
        if (currentIndex < statusOptions.length - 1) {
            const nextStatus = statusOptions[currentIndex + 1];
            updateOrderStatus(order.id, nextStatus);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <Text style={styles.time}>{item.date || new Date(item.timestamp).toLocaleTimeString()}</Text>
            </View>

            <View style={styles.items}>
                {item.items.map((food, idx) => (
                    <Text key={idx} style={styles.itemText}>{food.quantity}x {food.name}</Text>
                ))}
            </View>

            <View style={styles.footer}>
                <Text style={styles.status}>Status: <Text style={{ fontWeight: 'bold', color: colors.primary }}>{item.status}</Text></Text>
                {item.status !== 'Delivered' && (
                    <TouchableOpacity style={styles.actionButton} onPress={() => advanceStatus(item)}>
                        <Text style={styles.actionText}>Next Stage</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.headerWrap}>
                <Text style={styles.title}>Client Orders</Text>
                <Text style={styles.subtitle}>{sortedOrders.length} active sessions</Text>
            </View>
            <FlatList
                data={sortedOrders}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    headerWrap: { marginBottom: 24, paddingVertical: 10 },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: colors.textPrimary,
    },
    subtitle: {
        fontSize: 13,
        color: colors.textSecondary,
        marginTop: 4,
    },
    list: {
        paddingBottom: 40
    },
    card: {
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    orderId: {
        fontWeight: '800',
        fontSize: 15,
        color: colors.textPrimary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    time: {
        color: colors.textSecondary,
        fontSize: 11,
        fontWeight: '600',
    },
    items: {
        marginBottom: 20,
        paddingBottom: 16,
        borderBottomWidth: 1.5,
        borderBottomColor: colors.background,
    },
    itemText: {
        fontSize: 14,
        color: colors.textPrimary,
        marginBottom: 6,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    status: {
        fontSize: 13,
        color: colors.textSecondary,
        fontWeight: '600',
    },
    actionButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    actionText: {
        color: colors.white,
        fontWeight: '800',
        fontSize: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    }
});

export default ManageOrdersScreen;
