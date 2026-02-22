import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import { useData } from '../../context/DataContext';
import { colors } from '../../utils/colors';

const FeedbackReviewScreen = () => {
    const { reviews } = useData();

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.header}>
                <View style={styles.user}>
                    <Text style={{ fontSize: 28 }}>👤</Text>
                    <Text style={styles.username}>{item.userId}</Text>
                </View>
                <View style={styles.ratingBadge}>
                    <Text>{'⭐'.repeat(item.rating)}</Text>
                    <Text style={styles.ratingText}>{item.rating}/5</Text>
                </View>
            </View>
            <Text style={styles.comment}>{item.comment || '(No comment)'}</Text>
            <Text style={styles.date}>{item.date}</Text>
        </View>
    );

    return (
        <ScreenWrapper>
            <Text style={styles.title}>Customer Feedback</Text>
            <FlatList
                data={reviews}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text style={styles.empty}>No feedback yet</Text>}
            />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    title: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 16 },
    card: { backgroundColor: colors.white, padding: 16, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: colors.gray },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    user: { flexDirection: 'row', alignItems: 'center' },
    username: { fontWeight: '600', marginLeft: 8, fontSize: 15 },
    ratingBadge: { alignItems: 'flex-end' },
    ratingText: { fontSize: 12, color: colors.textSecondary },
    comment: { color: colors.textPrimary, fontSize: 14, marginBottom: 8 },
    date: { fontSize: 12, color: colors.textSecondary, textAlign: 'right' },
    empty: { textAlign: 'center', marginTop: 20, color: colors.textSecondary },
});

export default FeedbackReviewScreen;
