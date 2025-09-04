import { Stack } from 'expo-router';
import { CartProvider } from '../Context/CartContext'; // Import the provider

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="order-summary" options={{ title: 'Confirm Order' }} />
      </Stack>
    </CartProvider>
  );
}