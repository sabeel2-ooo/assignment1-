import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/colors';

const Input = ({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, style }) => {
    return (
        <View style={[styles.container, style]}>
            {label && <Text style={styles.label}>{label}</Text>}
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.gray}
                secureTextEntry={secureTextEntry}
                keyboardType={keyboardType}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 20,
        width: '100%',
    },
    label: {
        marginBottom: 8,
        fontSize: 13,
        color: colors.textPrimary,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        height: 52,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 12,
        paddingHorizontal: 16,
        color: colors.textPrimary,
        backgroundColor: colors.white,
        fontSize: 16,
    },
});

export default Input;
