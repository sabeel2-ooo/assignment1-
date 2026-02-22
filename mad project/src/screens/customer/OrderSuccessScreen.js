import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Icon from '../../components/Icon';
import Button from '../../components/Button';
import { colors } from '../../utils/colors';

const OrderSuccessScreen = ({ navigation }) => {
    return (
        <ScreenWrapper>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.container}>
                    <View style={styles.content}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                            style={styles.logoImage}
                        />
                        <View style={styles.iconContainer}>
                            <Icon name="checkmark-circle" size={100} color={colors.success} />
                        </View>
                        <Text style={styles.title}>Order Placed!</Text>
                        <Text style={styles.subtitle}>Your delicious meal from Saffron Smoke is being prepared with care.</Text>

                        <View style={styles.detailsCard}>
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Estimated Time</Text>
                                <Text style={styles.detailValue}>25 - 35 mins</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.detailRow}>
                                <Text style={styles.detailLabel}>Order ID</Text>
                                <Text style={styles.detailValue}>#SS-{Math.floor(Math.random() * 9000 + 1000)}</Text>
                            </View>
                        </View>

                        <Text style={styles.infoText}>You can track your order status in the 'Track Orders' section.</Text>
                    </View>

                    <View style={styles.footer}>
                        <Button
                            title="Track Order"
                            onPress={() => {
                                navigation.popToTop();
                                navigation.navigate('OrderTracking');
                            }}
                        />
                        <TouchableOpacity
                            onPress={() => navigation.popToTop()}
                            style={styles.homeButton}
                        >
                            <Text style={styles.homeButtonText}>Back to Home</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'space-between', paddingVertical: 40 },
    logoImage: { width: 60, height: 60, borderRadius: 16, alignSelf: 'center', marginBottom: 20 },
    content: { alignItems: 'center', paddingHorizontal: 20 },
    iconContainer: { marginBottom: 32, marginTop: 40 },
    title: { fontSize: 32, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 16, textAlign: 'center' },
    subtitle: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 40 },
    detailsCard: {
        backgroundColor: colors.white,
        width: '100%',
        borderRadius: 24,
        padding: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3
    },
    detailRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    detailLabel: { fontSize: 14, color: colors.textSecondary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1 },
    detailValue: { fontSize: 16, color: colors.textPrimary, fontWeight: 'bold' },
    divider: { height: 1, backgroundColor: colors.background, marginVertical: 20 },
    infoText: { fontSize: 14, color: colors.textSecondary, textAlign: 'center', fontStyle: 'italic' },
    footer: { paddingHorizontal: 20 },
    homeButton: { marginTop: 16, padding: 12, alignItems: 'center' },
    homeButtonText: { color: colors.primary, fontWeight: 'bold', fontSize: 16 },
});

export default OrderSuccessScreen;
