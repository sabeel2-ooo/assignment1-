import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, TouchableOpacity, Alert, Image } from 'react-native';
import ScreenWrapper from '../../components/ScreenWrapper';
import Button from '../../components/Button';
import Input from '../../components/Input';
import { colors } from '../../utils/colors';
import DateTimePicker from '@react-native-community/datetimepicker';

const ReservationScreen = ({ navigation }) => {
    const [date, setDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);
    const [guests, setGuests] = useState('');

    const handleDateChange = (event, selectedDate) => {
        setShowDatePicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    const handleTimeChange = (event, selectedDate) => {
        setShowTimePicker(Platform.OS === 'ios');
        if (selectedDate) setDate(selectedDate);
    };

    const handleNext = () => {
        if (!guests) {
            Alert.alert('Error', 'Please enter number of guests');
            return;
        }
        navigation.navigate('TableSelection', {
            date: date.toISOString(),
            guests
        });
    };

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=200' }}
                    style={styles.logoImage}
                />
                <Text style={styles.title}>Book a Table</Text>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Select Date</Text>
                    <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateButton}>
                        <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
                    </TouchableOpacity>
                    {showDatePicker && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            display="default"
                            onChange={handleDateChange}
                            minimumDate={new Date()}
                        />
                    )}
                </View>

                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Select Time</Text>
                    <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.dateButton}>
                        <Text style={styles.dateText}>{date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                    </TouchableOpacity>
                    {showTimePicker && (
                        <DateTimePicker
                            value={date}
                            mode="time"
                            display="default"
                            onChange={handleTimeChange}
                        />
                    )}
                </View>

                <Input
                    label="Number of Guests"
                    placeholder="e.g. 4"
                    value={guests}
                    onChangeText={setGuests}
                    keyboardType="numeric"
                />

                <View style={styles.spacer} />

                <Button title="Find Tables" onPress={handleNext} />
            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 20
    },
    logoImage: { width: 40, height: 40, borderRadius: 8, marginBottom: 8 },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.textPrimary,
        marginBottom: 24,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        marginBottom: 8,
        fontSize: 14,
        color: colors.textSecondary,
        fontWeight: '500',
    },
    dateButton: {
        padding: 12,
        borderWidth: 1,
        borderColor: colors.gray,
        borderRadius: 8,
        backgroundColor: colors.white,
    },
    dateText: {
        fontSize: 16,
        color: colors.textPrimary,
    },
    spacer: {
        flex: 1,
    }
});

export default ReservationScreen;
