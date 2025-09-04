import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { Alert, Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';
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
            router.replace('/(tabs)/');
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
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Order Summary</Text>
        {cart.map(item => (
          <View key={item.id} style={styles.item}>
            <Text style={styles.itemName}>{item.name} x {item.quantity}</Text>
            <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}
        <View style={styles.separator} />
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalAmount}>${total.toFixed(2)}</Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title={isSubmitting ? "Placing Order..." : "Confirm & Pay"}
          onPress={submitOrder}
          disabled={isSubmitting}
          color="#28a745"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f0f2f5',
        padding: 20,
        justifyContent: 'center',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 10,
    },
    itemName: {
        fontSize: 16,
        color: '#333',
    },
    itemPrice: {
        fontSize: 16,
        color: '#555',
        fontWeight: '500',
    },
    separator: {
        height: 1,
        backgroundColor: '#eee',
        marginVertical: 15,
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    totalText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    totalAmount: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
    },
    buttonContainer: {
        marginTop: 30,
    },
});