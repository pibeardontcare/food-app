import React from 'react';
import { ScrollView, View, Text } from 'react-native';
import { useCart } from '../context/Cart';

function CartScreen() {
  const { cart, count } = useCart();

  if (cart.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text style={{ color: '#999' }}>Your cart is empty</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fafafa' }}>
      <Text style={{ padding: 12, fontWeight: '600' }}>
        {count} item{count !== 1 ? 's' : ''} in cart
      </Text>
      {cart.map((item) => (
        <View
          key={item.id}
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            padding: 12,
            borderBottomWidth: 0.5,
            borderBottomColor: '#ccc',
          }}
        >
          <Text style={{ fontSize: 16 }}>{item.title}</Text>
          <Text style={{ fontSize: 16, color: '#888' }}>x{item.qty}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export default CartScreen;