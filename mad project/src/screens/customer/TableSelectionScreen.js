import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const TableSelectionScreen = ({ route, navigation }) => {
    const { tables, reserveTable } = useData();
    const [selectedTable, setSelectedTable] = useState(null);

    // Mock logic to filter based on params (date/guests) if real backend existed
    // For now, just show available tables 

    const handleReserve = () => {
        if (!selectedTable) {
            Alert.alert('Error', 'Please select a table');
            return;
        }
        reserveTable(selectedTable.id);
        Alert.alert('Success', 'Table reserved successfully!', [
            { text: 'OK', onPress: () => navigation.popToTop() }
        ]);
    };

    const renderTable = ({ item }) => {
        const isSelected = selectedTable?.id === item.id;
        const isAvailable = item.status === 'Available';

        return (
            <TouchableOpacity
                style={[
                    styles.card,
                    !isAvailable && styles.cardDisabled,
                    isSelected && styles.cardSelected
                ]}
                onPress={() => isAvailable && setSelectedTable(item)}
                disabled={!isAvailable}
            >
                <Text style={[styles.tableName, isSelected && styles.textSelected]}>{item.name}</Text>
                <Text style={[styles.tableInfo, isSelected && styles.textSelected]}>{item.capacity} Seats • {item.location}</Text>
                <Text style={[
                    styles.status,
                    { color: isAvailable ? colors.success : colors.error },
                    isSelected && styles.textSelected
                ]}>
                    {item.status}
                </Text>
            </TouchableOpacity>
        );
    };

    return (
        <ScreenWrapper>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                style={styles.logoImage}
            />
            <Text style={styles.title}>Select a Table</Text>

            <View style={styles.legend}>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: colors.white, borderColor: colors.gray, borderWidth: 1 }]} />
                    <Text>Available</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: '#f0f0f0' }]} />
                    <Text>Occupied/Reserved</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.dot, { backgroundColor: colors.primary }]} />
                    <Text>Selected</Text>
                </View>
            </View>

            <FlatList
                data={tables}
                renderItem={renderTable}
                keyExtractor={(item) => item.id}
                numColumns={2}
                contentContainerStyle={styles.list}
            />

            <Button
                title="Confirm Reservation"
                onPress={handleReserve}
                disabled={!selectedTable}
                style={{ marginTop: 16 }}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: 16,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 16,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        marginRight: 4,
    },
    list: {
        paddingBottom: 20
    },
    card: {
        flex: 1,
        backgroundColor: colors.white,
        margin: 8,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.gray,
        minHeight: 100,
    },
    cardDisabled: {
        backgroundColor: '#f0f0f0',
        opacity: 0.7,
    },
    cardSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    tableName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
        color: colors.textPrimary,
    },
    tableInfo: {
        fontSize: 12,
        color: colors.textSecondary,
        marginBottom: 8,
    },
    status: {
        fontSize: 14,
        fontWeight: '600',
    },
    textSelected: {
        color: colors.white,
    }
});

export default TableSelectionScreen;
