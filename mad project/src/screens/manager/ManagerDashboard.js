import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { colors } from '../../utils/colors';
import { useAuth } from '../../context/AuthContext';

const ManagerDashboard = ({ navigation }) => {
    const { logout } = useAuth();

    const features = [
        { title: 'Manage Menu', emoji: '🍔', screen: 'ManageMenu', color: '#E74C3C' },
        { title: 'Client Orders', emoji: '📋', screen: 'ManageOrders', color: '#3498DB' },
        { title: 'Reservations', emoji: '📅', screen: 'ManageReservations', color: '#F39C12' },
        { title: 'Delivery Status', emoji: '🚴', screen: 'DeliveryMonitor', color: '#9B59B6' },
        { title: 'Payments', emoji: '💵', screen: 'Payments', color: '#2ECC71' },
        { title: 'Feedback', emoji: '⭐', screen: 'FeedbackReview', color: '#1ABC9C' },
    ];

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <View>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                        style={styles.logoImage}
                    />
                    <Text style={styles.logoTitle}>Saffron Smoke</Text>
                    <Text style={styles.title}>Manager Hub</Text>
                </View>
                <TouchableOpacity onPress={logout} style={styles.logoutBtn}>
                    <Text style={styles.logoutEmoji}>⎋</Text>
                </TouchableOpacity>
            </View>
            <ScrollView contentContainerStyle={styles.grid}>
                {features.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        style={styles.card}
                        onPress={() => navigation.navigate(item.screen)}
                    >
                        <View style={[styles.iconBox, { backgroundColor: item.color + '15' }]}>
                            <Text style={styles.emoji}>{item.emoji}</Text>
                        </View>
                        <Text style={styles.cardTitle}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32, paddingHorizontal: 4 },
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    logoTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.primary,
        fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif',
    },
    title: { fontSize: 18, fontWeight: '700', color: colors.textSecondary, marginTop: 2 },
    logoutBtn: { padding: 10, backgroundColor: colors.white, borderRadius: 12, borderWidth: 1, borderColor: colors.border },
    logoutEmoji: { fontSize: 20 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingBottom: 40 },
    card: {
        width: '48%',
        backgroundColor: colors.white,
        borderRadius: 24,
        marginBottom: 16,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconBox: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
    emoji: { fontSize: 32 },
    cardTitle: { fontSize: 14, fontWeight: '800', color: colors.textPrimary, textAlign: 'center', textTransform: 'uppercase', letterSpacing: 0.5 },
});

export default ManagerDashboard;
