import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const ManageReservationsScreen = () => {
    const { tables } = useData();
    const reservedTables = tables.filter(t => t.status === 'Reserved');

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Text style={styles.tableName}>{item.name}</Text>
            <Text style={styles.info}>Capacity: {item.capacity} - {item.location}</Text>
            <Text style={styles.status}>Status: Reserved</Text>
        </View>
    );

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Reservations</Text>
            <FlatList
                data={reservedTables}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text style={styles.empty}>No current reservations</Text>}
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
    tableName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    info: {
        color: colors.textSecondary,
        marginBottom: 8,
    },
    status: {
        color: colors.primary,
        fontWeight: '600',
    },
    empty: {
        textAlign: 'center',
        marginTop: 20,
        color: colors.textSecondary,
    }
});

export default ManageReservationsScreen;
