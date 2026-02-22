import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../utils/colors';

const Button = ({ title, onPress, loading, style, textStyle, variant = 'primary' }) => {
    const backgroundColor = variant === 'primary' ? colors.primary : variant === 'secondary' ? colors.secondary : 'transparent';
    const color = variant === 'outline' ? colors.primary : colors.white;
    const border = variant === 'outline' ? { borderWidth: 1, borderColor: colors.primary } : {};

    return (
        <TouchableOpacity
            style={[styles.button, { backgroundColor }, border, style, loading && styles.disabled]}
            onPress={onPress}
            disabled={loading}
        >
            {loading ? (
                <ActivityIndicator color={color} />
            ) : (
                <Text style={[styles.text, { color }, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    text: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    disabled: {
        opacity: 0.6,
    },
});

export default Button;
