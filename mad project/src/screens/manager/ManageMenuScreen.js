import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, Alert } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const ManageMenuScreen = () => {
    const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useData();
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [itemName, setItemName] = useState('');
    const [itemPrice, setItemPrice] = useState('');
    const [itemDesc, setItemDesc] = useState('');

    const openModal = (item = null) => {
        if (item) { setEditingItem(item); setItemName(item.name); setItemPrice(item.price.toString()); setItemDesc(item.description); }
        else { setEditingItem(null); setItemName(''); setItemPrice(''); setItemDesc(''); }
        setModalVisible(true);
    };

    const handleSave = () => {
        if (!itemName || !itemPrice) { Alert.alert('Error', 'Please fill required fields'); return; }
        const newItem = { name: itemName, price: parseFloat(itemPrice), description: itemDesc, image: '', category: 'Main' };
        if (editingItem) updateMenuItem(editingItem.id, newItem);
        else addMenuItem(newItem);
        setModalVisible(false);
    };

    const handleDelete = (id) => {
        Alert.alert('Delete', 'Are you sure?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => deleteMenuItem(id) }
        ]);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>Rs. {item.price}</Text>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity onPress={() => openModal(item)} style={styles.actionButton}>
                    <Text style={{ fontSize: 20 }}>✏️</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionButton}>
                    <Text style={{ fontSize: 20 }}>🗑️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Manage Menu</Text>
                    <Text style={styles.subtitle}>{menuItems.length} items available</Text>
                </View>
                <TouchableOpacity onPress={() => openModal()} style={styles.addButton}>
                    <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>+</Text>
                </TouchableOpacity>
            </View>
            <FlatList data={menuItems} renderItem={renderItem} keyExtractor={(item) => item.id} contentContainerStyle={{ paddingBottom: 20 }} />
            <Modal visible={modalVisible} animationType="slide" transparent>
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{editingItem ? 'Edit Item' : 'Add New Item'}</Text>
                        <Input label="Name" value={itemName} onChangeText={setItemName} />
                        <Input label="Price (Rs.)" value={itemPrice} onChangeText={setItemPrice} keyboardType="numeric" />
                        <Input label="Description" value={itemDesc} onChangeText={setItemDesc} />
                        <View style={styles.modalButtons}>
                            <Button title="Cancel" onPress={() => setModalVisible(false)} variant="outline" style={{ flex: 1, marginRight: 8 }} />
                            <Button title="Save" onPress={handleSave} style={{ flex: 1, marginLeft: 8 }} />
                        </View>
                    </View>
                </View>
            </Modal>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingVertical: 10 },
    title: { fontSize: 26, fontWeight: 'bold', color: colors.textPrimary },
    subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    addButton: { backgroundColor: colors.primary, width: 44, height: 44, borderRadius: 14, justifyContent: 'center', alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 5 },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    info: { flex: 1 },
    name: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
    price: { color: colors.primary, fontWeight: '800', marginTop: 4, fontSize: 14 },
    actions: { flexDirection: 'row', alignItems: 'center' },
    actionButton: {
        marginLeft: 12,
        padding: 10,
        backgroundColor: colors.background,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(28, 40, 51, 0.8)', justifyContent: 'center', padding: 24 },
    modalContent: { backgroundColor: colors.white, borderRadius: 24, padding: 32, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
    modalTitle: { fontSize: 22, fontWeight: '800', marginBottom: 24, textAlign: 'center', color: colors.textPrimary, textTransform: 'uppercase', letterSpacing: 1 },
    modalButtons: { flexDirection: 'row', marginTop: 24 },
});

export default ManageMenuScreen;
