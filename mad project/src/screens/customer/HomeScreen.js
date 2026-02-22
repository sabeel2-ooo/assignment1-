import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Platform, ImageBackground, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { colors } from '../../utils/colors';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/Icon'; // Custom emoji icon component

const HomeScreen = ({ navigation }) => {
    const { user, logout } = useAuth();

    const features = [
        { id: 1, title: 'View Menu', icon: 'restaurant', screen: 'Menu', color: colors.primary, description: 'Explore our authentic Pakistani dishes' },
        { id: 2, title: 'Book A Table', icon: 'calendar', screen: 'Reservation', color: colors.secondary, description: 'Reserve your spot for dining' },
        { id: 3, title: 'Order History', icon: 'time', screen: 'OrderTracking', color: colors.accent, description: 'Track and view your past orders' },
        { id: 4, title: 'Feedback', icon: 'star', screen: 'Feedback', color: colors.success, description: 'Tell us how we are doing' },
    ];

    return (
        <ScreenWrapper>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                            style={styles.logoImage}
                        />
                        <Text style={styles.logoTitle}>Saffron Smoke</Text>
                        <Text style={styles.greeting}>Welcome back,</Text>
                        <Text style={styles.username}>{user?.name || 'Valued Guest'}</Text>
                    </View>
                    <TouchableOpacity onPress={logout} style={styles.logoutButton}>
                        <Icon name="log-out-outline" size={24} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.banner}>
                    <Text style={styles.bannerSubtitle}>Experience Excellence</Text>
                    <Text style={styles.bannerTitle}>Authentic Saffron Flavors</Text>
                    <TouchableOpacity style={styles.bannerButton} onPress={() => navigation.navigate('Menu')}>
                        <Text style={styles.bannerButtonText}>Order Now</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Main Services</Text>
                    <Text style={styles.sectionSubtitle}>Tailored specifically for you</Text>
                </View>

                <View style={styles.grid}>
                    {features.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.card}
                            onPress={() => navigation.navigate(item.screen)}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                                <Icon name={item.icon} size={32} color="white" />
                            </View>
                            <View style={styles.cardTextContainer}>
                                <Text style={styles.cardTitle}>{item.title}</Text>
                                <Text style={styles.cardDesc}>{item.description}</Text>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    content: { padding: 20, paddingBottom: 40 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 },
    greeting: { fontSize: 13, color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 1 },
    username: { fontSize: 22, fontWeight: 'bold', color: colors.textPrimary, marginTop: 2 },
    logoImage: { width: 50, height: 50, borderRadius: 10, marginBottom: 8 },
    logoTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
        fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif',
        marginBottom: 4
    },
    logoutButton: {
        padding: 10,
        borderRadius: 12,
        backgroundColor: colors.white,
        borderWidth: 1,
        borderColor: colors.border,
    },
    banner: {
        backgroundColor: colors.secondary,
        borderRadius: 20,
        padding: 28,
        marginBottom: 32,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    bannerSubtitle: { color: colors.accent, fontSize: 14, fontWeight: '700', textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 },
    bannerTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
    bannerButton: { backgroundColor: colors.primary, paddingVertical: 10, paddingHorizontal: 20, borderRadius: 10, alignSelf: 'flex-start' },
    bannerButtonText: { color: 'white', fontWeight: 'bold', fontSize: 14 },
    sectionHeader: { marginBottom: 20 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: colors.textPrimary },
    sectionSubtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 2 },
    grid: { gap: 16 },
    card: {
        flexDirection: 'row',
        backgroundColor: colors.white,
        padding: 20,
        borderRadius: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
    },
    iconContainer: { width: 64, height: 64, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
    cardTextContainer: { flex: 1 },
    cardTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary, marginBottom: 4 },
    cardDesc: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
});

export default HomeScreen;
