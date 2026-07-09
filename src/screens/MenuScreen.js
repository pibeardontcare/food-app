import React from 'react';
import { ScrollView, View, Text, Image, TouchableOpacity } from 'react-native';
import { useCart } from '../context/Cart';

const MenuCell = (props) => {
  return (
    <TouchableOpacity
      onPress={props.onPress}
      style={{ flexDirection: 'row', padding: 12, borderBottomWidth: 0.5, borderBottomColor: '#ccc' }}
    >
      <Image source={props.image} style={{ width: 80, height: 80, borderRadius: 8 }} />
      <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>{props.title}</Text>
        <Text style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{props.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

function MenuScreen({ route }) {
  const { items } = route.params;
  const { addToCart } = useCart();

  return (
    <ScrollView>
      {items.map((item) => (
        <View key={item.section}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#888', padding: 12, backgroundColor: '#f0f0f0' }}>
            {item.section}
          </Text>
          {item.contents.map((content) => (
            <MenuCell
              key={content.id}
              title={content.title}
              description={content.description}
              image={content.image}
              onPress={() => addToCart(content)}
            />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

export default MenuScreen;