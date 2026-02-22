import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { useCart } from '../../context/CartContext';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const PaymentScreen = ({ navigation }) => {
    const { cartItems, getTotalPrice, clearCart } = useCart();
    const { addOrder } = useData();
    const [paymentMethod, setPaymentMethod] = useState('card');
    const [orderType, setOrderType] = useState('dine-in');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [loading, setLoading] = useState(false);

    const handlePayment = () => {
        if (paymentMethod === 'card' && (!cardNumber || !expiry || !cvv)) {
            Alert.alert('Error', 'Please enter card details');
            return;
        }
        setLoading(true);
        setTimeout(() => {
            const order = {
                items: cartItems,
                total: getTotalPrice(),
                paymentMethod,
                orderType,
                timestamp: new Date().toISOString()
            };
            Alert.alert('Success', 'Order placed successfully!', [
                { text: 'OK', onPress: () => navigation.replace('OrderSuccess') }
            ]);
        }, 1500);
    };

    return (
        <ScreenWrapper>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                style={styles.logoImage}
            />
            <Text style={styles.title}>Payment</Text>

            <View style={styles.summaryCard}>
                <Text style={styles.summaryLabel}>Total Amount</Text>
                <Text style={styles.summaryValue}>Rs. {getTotalPrice()}</Text>
                <View style={styles.orderBadge}>
                    <Text style={styles.orderBadgeText}>{cartItems.length} ITEMS</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Order Type</Text>
            <View style={styles.methods}>
                <TouchableOpacity style={[styles.typeCard, orderType === 'dine-in' && styles.methodSelected]} onPress={() => setOrderType('dine-in')}>
                    <Text style={styles.typeIcon}>🍽️</Text>
                    <Text style={[styles.methodText, orderType === 'dine-in' && styles.textSelected]}>Dining</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.typeCard, orderType === 'take-away' && styles.methodSelected]} onPress={() => setOrderType('take-away')}>
                    <Text style={styles.typeIcon}>🥡</Text>
                    <Text style={[styles.methodText, orderType === 'take-away' && styles.textSelected]}>Take Away</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.typeCard, orderType === 'delivery' && styles.methodSelected]} onPress={() => setOrderType('delivery')}>
                    <Text style={styles.typeIcon}>🛵</Text>
                    <Text style={[styles.methodText, orderType === 'delivery' && styles.textSelected]}>Delivery</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>Payment Method</Text>
            <View style={styles.methods}>
                <TouchableOpacity style={[styles.methodCard, paymentMethod === 'card' && styles.methodSelected]} onPress={() => setPaymentMethod('card')}>
                    <Text style={styles.methodIcon}>💳</Text>
                    <Text style={[styles.methodText, paymentMethod === 'card' && styles.textSelected]}>Card</Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.methodCard, paymentMethod === 'cash' && styles.methodSelected]} onPress={() => setPaymentMethod('cash')}>
                    <Text style={styles.methodIcon}>💵</Text>
                    <Text style={[styles.methodText, paymentMethod === 'cash' && styles.textSelected]}>Cash</Text>
                </TouchableOpacity>
            </View>

            {paymentMethod === 'card' && (
                <View>
                    <Input label="Card Number" placeholder="1234 5678 9101 1121" keyboardType="numeric" value={cardNumber} onChangeText={setCardNumber} />
                    <View style={styles.row}>
                        <View style={{ flex: 1, marginRight: 8 }}>
                            <Input label="Expiry" placeholder="MM/YY" value={expiry} onChangeText={setExpiry} />
                        </View>
                        <View style={{ flex: 1, marginLeft: 8 }}>
                            <Input label="CVV" placeholder="123" keyboardType="numeric" secureTextEntry value={cvv} onChangeText={setCvv} />
                        </View>
                    </View>
                </View>
            )}

            {paymentMethod === 'cash' && (
                <View style={styles.infoBox}>
                    <Text style={styles.infoText}>💵 Pay at the counter or to the delivery rider.</Text>
                </View>
            )}

            <View style={{ flex: 1 }} />
            <Button title={`Pay Rs. ${getTotalPrice()}`} onPress={handlePayment} loading={loading} />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: { fontSize: 26, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 24 },
    summaryCard: {
        backgroundColor: colors.secondary,
        paddingVertical: 32,
        borderRadius: 24,
        marginBottom: 32,
        alignItems: 'center',
        shadowColor: colors.secondary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 10,
    },
    summaryLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 },
    summaryValue: { color: 'white', fontSize: 36, fontWeight: 'bold' },
    orderBadge: { backgroundColor: colors.primary, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8, marginTop: 16 },
    orderBadgeText: { color: 'white', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
    sectionTitle: { fontSize: 16, fontWeight: '800', color: colors.textPrimary, marginBottom: 16, textTransform: 'uppercase', letterSpacing: 1 },
    methods: { flexDirection: 'row', marginBottom: 28, gap: 12 },
    methodCard: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    typeCard: {
        flex: 1,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 16,
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    methodSelected: { borderColor: colors.primary, backgroundColor: colors.white, borderWidth: 2 },
    methodIcon: { fontSize: 32, marginBottom: 10 },
    typeIcon: { fontSize: 24, marginBottom: 6 },
    methodText: { fontWeight: '700', color: colors.textSecondary, fontSize: 14 },
    textSelected: { color: colors.primary },
    row: { flexDirection: 'row' },
    infoBox: { padding: 20, backgroundColor: colors.background, borderRadius: 16, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
    infoText: { color: colors.textSecondary, fontSize: 14, fontWeight: '500', lineHeight: 22, textAlign: 'center' },
});

export default PaymentScreen;
