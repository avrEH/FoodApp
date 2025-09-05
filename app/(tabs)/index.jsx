import { collection, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Image, StyleSheet, Text, View } from 'react-native';
import { useCart } from '../../Context/CartContext';
import { db } from '../../firebaseConfig';

export default function MenuScreen() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'menu'), snapshot => {
      try {
        const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMenuItems(items);
        setError(null);
      } catch (err) {
        setError("Failed to fetch menu items.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <ActivityIndicator size="large" style={styles.centered} />;
  if (error) return <Text style={styles.centered}>{error}</Text>;

  // This is a sub-component for rendering each item.
  // It helps keep the FlatList cleaner.
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemDescription}>{item.description}</Text>
        <Text style={styles.itemPrice}>${item.price.toFixed(2)}</Text>
        <Button title="Add to Cart" onPress={() => addToCart(item)} color="#007BFF" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={menuItems}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }} // Add padding to the bottom of the list
      />
    </View>
  );
}

// NEW AND IMPROVED STYLES
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5', // A light grey background
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  // This is our main "card" style for each menu item
  card: {
    backgroundColor: '#ffffff', // White background for the card
    borderRadius: 12,          // Rounded corners
    marginVertical: 8,         // Vertical margin between cards
    marginHorizontal: 16,      // Horizontal margin from screen edges
    overflow: 'hidden',        // Ensures the image corners are also rounded
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Shadow for Android
    elevation: 5,
  },
  image: {
    width: '100%',
    height: 180, // A fixed height for all images
  },
  itemDetails: {
    padding: 15, // Padding inside the card, below the image
  },
  itemName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666', // A slightly muted text color
    marginBottom: 10,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50', // A green color for the price
    marginBottom: 10,
  },
});