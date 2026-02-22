import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const PaymentsScreen = () => {
    const { orders } = useData();
    const totalRevenue = orders.reduce((acc, curr) => acc + curr.total, 0);

    const renderItem = ({ item }) => (
        <View style={styles.row}>
            <Text style={styles.id}>#{item.id}</Text>
            <Text style={styles.method}>{item.paymentMethod || 'Card'}</Text>
            <Text style={styles.amount}>Rs. {item.total}</Text>
        </View>
    );

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Payments Record</Text>

            <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Total Revenue</Text>
                <Text style={styles.summaryValue}>Rs. {totalRevenue}</Text>
            </View>

            <View style={styles.tableHeader}>
                <Text style={styles.headerText}>Order ID</Text>
                <Text style={styles.headerText}>Method</Text>
                <Text style={styles.headerText}>Amount</Text>
            </View>

            <FlatList
                data={orders}
                renderItem={renderItem}
                keyExtractor={item => item.id}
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
    summaryCard: {
        backgroundColor: colors.primary,
        padding: 24,
        borderRadius: 16,
        alignItems: 'center',
        marginBottom: 24,
    },
    summaryLabel: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
        marginBottom: 4,
    },
    summaryValue: {
        color: 'white',
        fontSize: 32,
        fontWeight: 'bold',
    },
    tableHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: colors.gray,
        marginBottom: 8,
    },
    headerText: {
        fontWeight: 'bold',
        color: colors.textSecondary,
        flex: 1,
        textAlign: 'center',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    id: { flex: 1, textAlign: 'center' },
    method: { flex: 1, textAlign: 'center', textTransform: 'capitalize' },
    amount: { flex: 1, textAlign: 'center', fontWeight: 'bold' },
});

export default PaymentsScreen;
