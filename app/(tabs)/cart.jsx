import { Link } from 'expo-router';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../../Context/CartContext';

export default function CartScreen() {
  const { cart, updateQuantity, total } = useCart();

  if (cart.length === 0) {
    return <Text style={styles.emptyText}>Your cart is empty.</Text>;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Text style={styles.itemName}>{item.name} (x{item.quantity})</Text>
            <View style={styles.quantityControls}>
              <Button title="-" onPress={() => updateQuantity(item.id, -1)} />
              <Text style={styles.quantityText}>{item.quantity}</Text>
              <Button title="+" onPress={() => updateQuantity(item.id, 1)} />
            </View>
          </View>
        )}
      />
      <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
      <Link href="/order-summary" asChild>
        <Button title="Proceed to Order" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 18 },
  itemContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  itemName: { fontSize: 16, flex: 1 },
  quantityControls: { flexDirection: 'row', alignItems: 'center' },
  quantityText: { marginHorizontal: 10, fontSize: 16 },
  totalText: { fontSize: 22, fontWeight: 'bold', textAlign: 'right', marginVertical: 20 },
});