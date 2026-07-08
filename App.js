import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider, AppContext } from './src/context/AppContext';

// Screens
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import WishlistScreen from './src/screens/WishlistScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Stack untuk menu Home agar bisa navigasi ke Detail Produk
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Katalog KampusMarket" component={HomeScreen} />
      <Stack.Screen name="Detail Produk" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Navigasi Utama Tab Bar (Ketentuan 6)
function MainTabs() {
  return (
    <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#4A90E2', tabBarLabelStyle: { fontSize: 12, fontWeight: '600' } }}>
      <Tab.Screen name="Home" component={HomeStack} options={{ headerShown: false }} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function NavigationRoot() {
  const { user } = useContext(AppContext);

  // Jika belum login, paksa ke LoginScreen. Jika sudah, masuk ke menu Utama (Ketentuan 6)
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Stack.Screen name="Login" component={LoginScreen} />
        ) : (
          <Stack.Screen name="Main" component={MainTabs} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationRoot />
    </AppProvider>
  );
}