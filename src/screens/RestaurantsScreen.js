import React from 'react';
import { ScrollView, TouchableOpacity, View, Image, Text } from 'react-native';
import { RESTAURANTS } from '../data/RestaurantData';

const HomescreenCell = (props) => {
  return (
    <ScrollView>
      <TouchableOpacity onPress={props.action} activeOpacity={0.9}>
        <View style={{ padding: 10 }}>
          <Image
            source={props.imageUri}
            style={{ width: '100%', height: 200, borderRadius: 12 }}
          />
          <View style={{
            position: 'absolute',
            top: 20,
            left: 20,
            backgroundColor: 'white',
            borderRadius: 8,
            paddingHorizontal: 8,
            paddingVertical: 4,
          }}>
            <Text style={{ fontSize: 12, fontWeight: '500' }}>{props.eta}</Text>
          </View>
          <Text style={{ fontSize: 18, fontWeight: '600', marginTop: 8 }}>
            {props.title}
          </Text>
          <Text style={{ fontSize: 14, color: '#888' }}>
            {props.tagline}
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
};

function RestaurantsScreen({ navigation }) {
  return (
    <ScrollView style={{ flex: 1 }}>
      {RESTAURANTS.map((restaurant) => (
        <HomescreenCell
          key={restaurant.id}
          imageUri={restaurant.image}
          eta={restaurant.eta}
          title={restaurant.title}
          tagline={restaurant.tagline}
          action={() => navigation.navigate('Menu', { items: restaurant.menu })}
        />
      ))}
    </ScrollView>
  );
}

export default RestaurantsScreen;