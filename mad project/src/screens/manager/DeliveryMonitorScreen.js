import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const DeliveryMonitorScreen = () => {
    const { orders } = useData();
    const activeOrders = orders.filter(o => o.status !== 'Delivered');

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.row}>
                <Text style={styles.orderId}>Order #{item.id}</Text>
                <Text style={styles.status}>{item.status}</Text>
            </View>
            <View style={styles.progressBar}>
                <View style={[styles.progress, { width: item.status === 'Pending' ? '30%' : item.status === 'Preparing' ? '60%' : '90%' }]} />
            </View>
            <Text style={styles.time}>Placed: {item.date || new Date(item.timestamp).toLocaleTimeString()}</Text>
        </View>
    );

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Delivery Monitor</Text>
            <FlatList
                data={activeOrders}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ListEmptyComponent={<Text style={styles.empty}>No active deliveries</Text>}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: 16,
    },
    card: {
        backgroundColor: colors.white,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.gray,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    orderId: {
        fontWeight: 'bold',
    },
    status: {
        color: colors.primary,
        fontWeight: '600',
    },
    progressBar: {
        height: 6,
        backgroundColor: '#eee',
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progress: {
        height: '100%',
        backgroundColor: colors.success,
    },
    time: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
        color: colors.textSecondary,
    }
});

export default DeliveryMonitorScreen;
