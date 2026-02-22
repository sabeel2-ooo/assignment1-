import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../utils/colors';

const RegisterScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('customer'); // 'customer' or 'manager'
    const { register } = useAuth();

    const handleRegister = () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        register(email, password, role);
    };

    return (
        <ScreenWrapper>
            <View style={styles.content}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                    style={styles.logoImage}
                />
                <Text style={styles.title}>Join Saffron Smoke</Text>
                <Text style={styles.subtitle}>Create an account to begin your culinary journey</Text>

                <Input
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />
                <Input
                    label="Password"
                    placeholder="Choose a password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <View style={styles.roleContainer}>
                    <Text style={styles.roleLabel}>I am a:</Text>
                    <View style={styles.roleButtons}>
                        <TouchableOpacity
                            style={[styles.roleButton, role === 'customer' && styles.roleButtonActive]}
                            onPress={() => setRole('customer')}
                        >
                            <Text style={[styles.roleText, role === 'customer' && styles.roleTextActive]}>Customer</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.roleButton, role === 'manager' && styles.roleButtonActive]}
                            onPress={() => setRole('manager')}
                        >
                            <Text style={[styles.roleText, role === 'manager' && styles.roleTextActive]}>Manager</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Button title="Register" onPress={handleRegister} />

                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Text style={styles.footerText}>
                        Already have an account? <Text style={styles.link}>Login</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    logoImage: { width: 60, height: 60, borderRadius: 16, alignSelf: 'center', marginBottom: 16 },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 32,
        textAlign: 'center',
    },
    roleContainer: {
        marginBottom: 32,
    },
    roleLabel: {
        marginBottom: 12,
        fontSize: 13,
        color: colors.textPrimary,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    roleButtons: {
        flexDirection: 'row',
        gap: 16,
    },
    roleButton: {
        flex: 1,
        padding: 16,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 16,
        alignItems: 'center',
        backgroundColor: colors.white,
    },
    roleButtonActive: {
        borderColor: colors.primary,
        borderWidth: 2,
    },
    roleText: {
        color: colors.textSecondary,
        fontWeight: '600',
        fontSize: 15,
    },
    roleTextActive: {
        color: colors.primary,
        fontWeight: 'bold',
    },
    footerText: {
        marginTop: 24,
        textAlign: 'center',
        color: colors.textSecondary,
        fontSize: 14,
    },
    link: {
        color: colors.primary,
        fontWeight: 'bold',
    },
});

export default RegisterScreen;
