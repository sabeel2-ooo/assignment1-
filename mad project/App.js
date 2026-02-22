import 'react-native-gesture-handler'; // IMPORTANT: Must be first import
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { CartProvider } from './src/context/CartContext';
import { DataProvider } from './src/context/DataContext';

export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <DataProvider>
                    <AuthProvider>
                        <CartProvider>
                            <NavigationContainer>
                                <AppNavigator />
                            </NavigationContainer>
                        </CartProvider>
                    </AuthProvider>
                </DataProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
