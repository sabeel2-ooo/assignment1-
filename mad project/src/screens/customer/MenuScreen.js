import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { useCart } from '../../context/CartContext';
import { colors } from '../../utils/colors';
import Icon from '../../components/Icon';

const MenuScreen = ({ navigation }) => {
    const { menuItems } = useData();
    const { addToCart, cartItems } = useCart();
    const [selectedCategory, setSelectedCategory] = React.useState('All');

    const categories = ['All', ...new Set(menuItems.map(item => item.category))];
    const filteredItems = selectedCategory === 'All'
        ? menuItems
        : menuItems.filter(item => item.category === selectedCategory);

    const handleAddToCart = (item) => {
        addToCart(item);
        Alert.alert('Added!', `${item.name} added to cart.`);
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
                <View style={styles.textContainer}>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryBadgeText}>{item.category}</Text>
                    </View>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
                    <Text style={styles.price}>Rs. {item.price}</Text>
                </View>
                <TouchableOpacity style={styles.addButton} onPress={() => handleAddToCart(item)}>
                    <Icon name="add" size={20} color="white" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <View>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                        style={styles.logoImage}
                    />
                    <Text style={styles.title}>Our Menu</Text>
                    <Text style={styles.subtitle}>Fresh & Authentic</Text>
                </View>
                <TouchableOpacity style={styles.cartButton} onPress={() => navigation.navigate('Cart')}>
                    <View style={styles.cartIconWrapper}>
                        <Icon name="cart" size={24} color={colors.white} />
                        {cartItems.length > 0 && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>{cartItems.length}</Text>
                            </View>
                        )}
                    </View>
                </TouchableOpacity>
            </View>

            <View style={styles.categoriesContainer}>
                <FlatList
                    horizontal
                    data={categories}
                    keyExtractor={(cat) => cat}
                    showsHorizontalScrollIndicator={false}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[styles.categoryBtn, selectedCategory === item && styles.categoryBtnActive]}
                            onPress={() => setSelectedCategory(item)}
                        >
                            <Text style={[styles.categoryText, selectedCategory === item && styles.categoryTextActive]}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    )}
                />
            </View>

            <FlatList
                data={filteredItems}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, paddingHorizontal: 4 },
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: { fontSize: 28, fontWeight: 'bold', color: colors.textPrimary },
    subtitle: { fontSize: 14, color: colors.textSecondary },
    cartButton: { backgroundColor: colors.secondary, borderRadius: 14, padding: 10 },
    cartIconWrapper: { position: 'relative' },
    badge: { position: 'absolute', top: -14, right: -14, backgroundColor: colors.primary, width: 20, height: 20, borderRadius: 10, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: colors.white },
    badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
    categoriesContainer: { marginBottom: 20 },
    categoryBtn: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: colors.white, marginRight: 10, borderWidth: 1, borderColor: colors.border },
    categoryBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
    categoryText: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
    categoryTextActive: { color: colors.white },
    list: { paddingBottom: 40 },
    card: { backgroundColor: colors.white, borderRadius: 20, marginBottom: 20, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 4, borderWidth: 1, borderColor: colors.border },
    image: { width: '100%', height: 160 },
    info: { padding: 16, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
    textContainer: { flex: 1, marginRight: 12 },
    categoryBadge: { backgroundColor: colors.background, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, alignSelf: 'flex-start', marginBottom: 8 },
    categoryBadgeText: { fontSize: 10, fontWeight: 'bold', color: colors.primary, textTransform: 'uppercase' },
    name: { fontSize: 18, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 4 },
    description: { fontSize: 13, color: colors.textSecondary, marginBottom: 12, lineHeight: 18 },
    price: { fontSize: 18, fontWeight: 'bold', color: colors.primary },
    addButton: { backgroundColor: colors.primary, borderRadius: 12, width: 44, height: 44, justifyContent: 'center', alignItems: 'center', shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6, elevation: 4 },
});

export default MenuScreen;
