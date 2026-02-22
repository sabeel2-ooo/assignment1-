import React from 'react';
import { View, Text, StyleSheet, FlatList, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const OrderTrackingScreen = () => {
    const { orders } = useData();
    const myOrders = [...orders].reverse();

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return colors.primary;
            case 'Preparing': return '#D35400';
            case 'Ready': return colors.success;
            case 'Delivered': return colors.textSecondary;
            default: return colors.gray;
        }
    };

    const getProgress = (status) => {
        if (status === 'Pending') return '33%';
        if (status === 'Preparing') return '66%';
        return '95%';
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.orderId}>📦 Order #{item.id}</Text>
                <Text style={styles.date}>{item.date || new Date(item.timestamp).toLocaleString()}</Text>
            </View>
            <View style={styles.items}>
                {item.items.map((food, index) => (
                    <Text key={index} style={styles.foodItem}>• {food.quantity}x {food.name}</Text>
                ))}
            </View>
            <View style={styles.footer}>
                <View>
                    <Text style={styles.totalLabel}>Grand Total</Text>
                    <Text style={styles.totalValue}>Rs. {item.total}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '15' }]}>
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                </View>
            </View>

            {item.status !== 'Delivered' && (
                <View style={styles.trackingContainer}>
                    <View style={styles.progressBar}>
                        <View style={[styles.progress, { width: getProgress(item.status), backgroundColor: getStatusColor(item.status) }]} />
                    </View>
                    <View style={styles.steps}>
                        <View style={styles.step}>
                            <Text style={styles.stepIcon}>✅</Text>
                            <Text style={styles.stepTextActive}>Order Placed</Text>
                        </View>
                        <View style={styles.step}>
                            <Text style={styles.stepIcon}>{item.status === 'Pending' ? '🕙' : '✅'}</Text>
                            <Text style={item.status === 'Pending' ? styles.stepText : styles.stepTextActive}>Preparing</Text>
                        </View>
                        <View style={styles.step}>
                            <Text style={styles.stepIcon}>{item.status === 'Ready' || item.status === 'Delivered' ? '✅' : '🕙'}</Text>
                            <Text style={(item.status === 'Ready' || item.status === 'Delivered') ? styles.stepTextActive : styles.stepText}>Ready</Text>
                        </View>
                    </View>
                </View>
            )}

            <View style={styles.orderTypeContainer}>
                <Text style={styles.orderTypeLabel}>Order Type: </Text>
                <Text style={styles.orderTypeValue}>{item.orderType?.replace('-', ' ').toUpperCase()}</Text>
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                style={styles.logoImage}
            />
            <Text style={styles.title}>Track Orders</Text>
            <FlatList
                data={myOrders}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ paddingBottom: 20 }}
                ListEmptyComponent={<Text style={styles.empty}>No active orders</Text>}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: { fontSize: 26, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 20 },
    card: {
        backgroundColor: colors.white,
        borderRadius: 24,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
    orderId: { fontWeight: '800', fontSize: 16, color: colors.textPrimary, textTransform: 'uppercase', letterSpacing: 0.5 },
    date: { color: colors.textSecondary, fontSize: 12, fontWeight: '500' },
    items: { marginBottom: 20, borderBottomWidth: 1.5, borderBottomColor: colors.background, paddingBottom: 16 },
    foodItem: { fontSize: 14, color: colors.textPrimary, marginBottom: 8, fontWeight: '500' },
    footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
    totalLabel: { fontSize: 12, color: colors.textSecondary, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
    totalValue: { fontWeight: '800', fontSize: 22, color: colors.textPrimary },
    statusBadge: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12 },
    statusText: { fontWeight: '800', fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 },
    trackingContainer: { marginBottom: 20 },
    progressBar: { height: 8, backgroundColor: colors.background, borderRadius: 4, overflow: 'hidden', marginBottom: 16 },
    progress: { height: '100%', borderRadius: 4 },
    steps: { flexDirection: 'row', justifyContent: 'space-between' },
    step: { alignItems: 'center', flex: 1 },
    stepIcon: { fontSize: 16, marginBottom: 6 },
    stepText: { fontSize: 10, color: colors.textSecondary, fontWeight: '600', textAlign: 'center' },
    stepTextActive: { fontSize: 10, color: colors.textPrimary, fontWeight: '700', textAlign: 'center' },
    orderTypeContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, alignSelf: 'flex-start' },
    orderTypeLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '600' },
    orderTypeValue: { fontSize: 11, color: colors.primary, fontWeight: '800' },
    empty: { textAlign: 'center', marginTop: 100, color: colors.textSecondary, fontSize: 16, fontWeight: '500' },
});

export default OrderTrackingScreen;
