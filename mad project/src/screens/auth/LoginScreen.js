import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, KeyboardAvoidingView, ScrollView, Platform, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../utils/colors';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();

    const handleLogin = () => {
        console.log('Login attempt with:', email);
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        // Mock login logic handled in context
        login(email, password);
    };

    return (
        <ScreenWrapper style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.content}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                            style={styles.logoImage}
                        />
                        <Text style={styles.title}>Saffron Smoke</Text>
                        <Text style={styles.subtitle}>Authentic Pakistani Cuisine</Text>

                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                        />
                        <Input
                            label="Password"
                            placeholder="Enter your password"
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <Button title="Login" onPress={handleLogin} />

                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.footerText}>
                                New to Saffron Smoke? <Text style={styles.link}>Create an Account</Text>
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        paddingVertical: 40,
        paddingHorizontal: 10,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    logoImage: { width: 60, height: 60, borderRadius: 16, alignSelf: 'center', marginBottom: 16 },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.primary,
        marginBottom: 8,
        textAlign: 'center',
        fontFamily: Platform.OS === 'ios' ? 'Snell Roundhand' : 'serif',
    },
    subtitle: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 48,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 2,
        fontWeight: '600',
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

export default LoginScreen;
