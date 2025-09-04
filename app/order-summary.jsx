import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../Context/CartContext';
import { db } from '../firebaseConfig';

export default function OrderSummaryScreen() {
  const { cart, total, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const submitOrder = async () => {
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'orders'), {
        items: cart,
        total: total,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Success!", "Your order has been placed.", [
        {
          text: "OK", onPress: () => {
            clearCart();
            router.replace('/(tabs)/'); // Go back to the main tabs screen
          }
        }
      ]);
    } catch (error) {
      console.error("Error placing order: ", error);
      Alert.alert("Error", "Could not place your order. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Order</Text>
      {cart.map(item => (
        <View key={item.id} style={styles.item}>
          <Text>{item.name} x {item.quantity}</Text>
          <Text>${(item.price * item.quantity).toFixed(2)}</Text>
        </View>
      ))}
      <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
      <Button
        title={isSubmitting ? "Placing Order..." : "Confirm Order"}
        onPress={submitOrder}
        disabled={isSubmitting}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f9f9f9' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  item: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  total: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginTop: 20, marginBottom: 30 },
});