import React from 'react';
import { Text } from 'react-native';

// Custom icon component using emoji - replaces @expo/vector-icons
// Maps Ionicons names to Unicode emoji/symbols
const ICONS = {
    // Navigation & UI
    'arrow-back': '←',
    'log-out-outline': '⎋',
    'add': '+',
    'close': '✕',
    'checkmark-circle': '✅',
    'ellipse-outline': '⭕',

    // Food & Restaurant
    'restaurant': '🍽️',
    'fast-food': '🍔',

    // Actions
    'calendar': '📅',
    'time': '⏱️',
    'star': '⭐',
    'star-outline': '☆',
    'cart': '🛒',
    'cart-outline': '🛒',
    'trash': '🗑️',
    'trash-outline': '🗑️',
    'create-outline': '✏️',

    // Status / Info
    'checkmark': '✓',
    'list': '📋',
    'bicycle': '🚴',
    'cash': '💵',
    'card': '💳',

    // People
    'person-circle': '👤',

    // Misc
    'remove': '−',
};

const Icon = ({ name, size = 24, color = '#333', style }) => {
    const emoji = ICONS[name] || '●'; // fallback dot if icon not found
    return (
        <Text style={[{ fontSize: size * 0.9, color, lineHeight: size * 1.2, textAlign: 'center' }, style]}>
            {emoji}
        </Text>
    );
};

export default Icon;
