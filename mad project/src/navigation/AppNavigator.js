import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../context/AuthContext';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Customer Screens
import HomeScreen from '../screens/customer/HomeScreen';
import MenuScreen from '../screens/customer/MenuScreen';
import CartScreen from '../screens/customer/CartScreen';
import ReservationScreen from '../screens/customer/ReservationScreen';
import TableSelectionScreen from '../screens/customer/TableSelectionScreen';
import PaymentScreen from '../screens/customer/PaymentScreen';
import OrderTrackingScreen from '../screens/customer/OrderTrackingScreen';
import FeedbackScreen from '../screens/customer/FeedbackScreen';
import OrderSuccessScreen from '../screens/customer/OrderSuccessScreen';

// Manager Screens
import ManagerDashboard from '../screens/manager/ManagerDashboard';
import ManageMenuScreen from '../screens/manager/ManageMenuScreen';
import ManageOrdersScreen from '../screens/manager/ManageOrdersScreen';
import ManageReservationsScreen from '../screens/manager/ManageReservationsScreen';
import DeliveryMonitorScreen from '../screens/manager/DeliveryMonitorScreen';
import PaymentsScreen from '../screens/manager/PaymentsScreen';
import FeedbackReviewScreen from '../screens/manager/FeedbackReviewScreen';

const Stack = createStackNavigator();

const AppNavigator = () => {
    const { user } = useAuth();

    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
                // Auth Stack
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            ) : user.role === 'manager' ? (
                // Manager Stack
                <>
                    <Stack.Screen name="ManagerDashboard" component={ManagerDashboard} />
                    <Stack.Screen name="ManageMenu" component={ManageMenuScreen} />
                    <Stack.Screen name="ManageOrders" component={ManageOrdersScreen} />
                    <Stack.Screen name="ManageReservations" component={ManageReservationsScreen} />
                    <Stack.Screen name="DeliveryMonitor" component={DeliveryMonitorScreen} />
                    <Stack.Screen name="Payments" component={PaymentsScreen} />
                    <Stack.Screen name="FeedbackReview" component={FeedbackReviewScreen} />
                </>
            ) : (
                // Customer Stack
                <>
                    <Stack.Screen name="Home" component={HomeScreen} />
                    <Stack.Screen name="Menu" component={MenuScreen} />
                    <Stack.Screen name="Cart" component={CartScreen} />
                    <Stack.Screen name="Reservation" component={ReservationScreen} />
                    <Stack.Screen name="TableSelection" component={TableSelectionScreen} />
                    <Stack.Screen name="Payment" component={PaymentScreen} />
                    <Stack.Screen name="OrderTracking" component={OrderTrackingScreen} />
                    <Stack.Screen name="Feedback" component={FeedbackScreen} />
                    <Stack.Screen name="OrderSuccess" component={OrderSuccessScreen} />
                </>
            )}
        </Stack.Navigator>
    );
};

export default AppNavigator;
