import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import { useCart } from '../../context/CartContext';
import { colors } from '../../utils/colors';
import Icon from '../../components/Icon';

const CartScreen = ({ navigation }) => {
    const { cartItems, removeFromCart, updateQuantity, getTotalPrice } = useCart();

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.itemInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>Rs. {item.price}</Text>
            </View>
            <View style={styles.controls}>
                <TouchableOpacity style={styles.quantityBtn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                    <Icon name="remove" size={16} color={colors.textPrimary} />
                </TouchableOpacity>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <TouchableOpacity style={styles.quantityBtn} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                    <Icon name="add" size={16} color={colors.textPrimary} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => removeFromCart(item.id)}>
                    <Icon name="trash" size={20} color={colors.error} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Icon name="arrow-back" size={24} color={colors.textPrimary} />
                </TouchableOpacity>
                <View>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                        style={styles.logoImage}
                    />
                    <Text style={styles.title}>Your Cart</Text>
                    <Text style={styles.subtitle}>{cartItems.length} items selected</Text>
                </View>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={cartItems}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={{ fontSize: 64 }}>🛒</Text>
                        <Text style={styles.emptyText}>Your cart is empty</Text>
                    </View>
                }
            />

            {cartItems.length > 0 && (
                <View style={styles.footer}>
                    <View style={styles.totalRow}>
                        <Text style={styles.totalLabel}>Total:</Text>
                        <Text style={styles.totalAmount}>Rs. {getTotalPrice()}</Text>
                    </View>
                    <Button title="Proceed to Checkout" onPress={() => navigation.navigate('Payment')} />
                </View>
            )}
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24, paddingVertical: 10 },
    backButton: { padding: 8, borderRadius: 12, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border },
    logoImage: { width: 32, height: 32, borderRadius: 6, marginBottom: 4 },
    title: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary },
    subtitle: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
    list: { paddingBottom: 20, flexGrow: 1 },
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.white,
        padding: 16,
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
    itemInfo: { flex: 1 },
    name: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
    price: { fontSize: 14, color: colors.primary, fontWeight: 'bold', marginTop: 4 },
    controls: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.background, borderRadius: 12, paddingVertical: 4, paddingHorizontal: 4 },
    quantityBtn: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.white, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    quantity: { fontSize: 15, fontWeight: 'bold', marginHorizontal: 16, color: colors.textPrimary },
    deleteBtn: { marginLeft: 16, padding: 4 },
    footer: { marginTop: 10, paddingBottom: 20 },
    totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingHorizontal: 4 },
    totalLabel: { fontSize: 16, color: colors.textSecondary, fontWeight: '600' },
    totalAmount: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary },
    emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 100 },
    emptyText: { marginTop: 16, fontSize: 18, color: colors.textSecondary, fontWeight: '600' },
});

export default CartScreen;
