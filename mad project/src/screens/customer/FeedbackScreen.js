import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TextInput, TouchableOpacity, Image, Platform } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../utils/colors';

const FeedbackScreen = ({ navigation }) => {
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');
    const { addReview } = useData();
    const { user } = useAuth();

    const handleSubmit = () => {
        if (rating === 0) { Alert.alert('Error', 'Please provide a rating'); return; }
        addReview({ userId: user?.name || 'Anonymous', rating, comment });
        Alert.alert('Thank You! 🙏', 'Your feedback has been submitted!', [
            { text: 'OK', onPress: () => navigation.goBack() }
        ]);
    };

    return (
        <ScreenWrapper>
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                style={styles.logoImage}
            />
            <Text style={styles.title}>Give Feedback</Text>

            <View style={styles.card}>
                <Text style={styles.subtitle}>Rate your experience</Text>
                <View style={styles.stars}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <TouchableOpacity key={star} onPress={() => setRating(star)}>
                            <Text style={{ fontSize: 42 }}>{star <= rating ? '⭐' : '☆'}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <View style={styles.card}>
                <Text style={styles.subtitle}>Tell us more</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Write your review here..."
                    multiline
                    numberOfLines={4}
                    value={comment}
                    onChangeText={setComment}
                    textAlignVertical="top"
                />
            </View>

            <Button title="Submit Feedback" onPress={handleSubmit} />
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: { fontSize: 24, fontWeight: 'bold', color: colors.textPrimary, marginBottom: 24 },
    card: { backgroundColor: colors.white, padding: 16, borderRadius: 12, marginBottom: 24, borderWidth: 1, borderColor: colors.gray },
    subtitle: { fontSize: 16, fontWeight: '600', marginBottom: 16, color: colors.textSecondary },
    stars: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
    input: { borderWidth: 1, borderColor: colors.gray, borderRadius: 8, padding: 12, minHeight: 100, fontSize: 16 },
});

export default FeedbackScreen;
