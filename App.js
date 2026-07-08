import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, TouchableOpacity, Pressable } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const Stack = createNativeStackNavigator();

const HomescreenCell = (props) => {
  return (
      <ScrollView>
    <TouchableOpacity
      onPress={props.action}
      activeOpacity={0.9}
    >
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

     
const MenuCell = (props) => {
  return (
    <TouchableOpacity style={{ flexDirection: 'row', padding: 12, borderBottomWidth: 0.5, borderBottomColor: '#ccc' }}>
      <Image
        source={props.image}
        style={{ width: 80, height: 80, borderRadius: 8 }}
      />
      <View style={{ flex: 1, marginLeft: 12, justifyContent: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '600' }}>{props.title}</Text>
        <Text style={{ fontSize: 13, color: '#888', marginTop: 4 }}>{props.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

function RestaurantsScreen({ navigation }) {
  return (
   <ScrollView style={{ flex: 1 }}>
  
    
          <HomescreenCell
            imageUri={require('./assets/sandwich.jpg')}
            eta="15-25 min"
            title="The Sandwich Club"
            tagline="Fresh subs and wraps"
            action={() => navigation.navigate('Menu', {
              items: [
                {
                  section: 'Sandwiches',
                  contents: [
                    { title: 'BLT', description: 'Bacon, lettuce and tomato', image: require('./assets/toast.jpg') },
                    { title: 'Club Sandwich', description: 'Triple decker classic', image: require('./assets/sandwich.jpg') },
                    { title: 'Corn on Cob', description: 'MMM Corn', image: require('./assets/corn.jpg') },
                  ]
                }
              ]
            })}
        />
        <HomescreenCell
            imageUri={require('./assets/strawberry-restaurant.jpg')}
            eta="20-30 min"
            title="Big Strawberry Lodge"
            tagline="Fruits and bites"
            action={() => navigation.navigate('Menu', {
              items: [
                {
                  section: 'Snacks',
                  contents: [
                    { title: 'Chocolate Cupcake', image: require('./assets/icee.jpg') },
                    { title: 'Popcorn', image: require('./assets/popcorn.jpg') },
                    { title: 'Red Velvet Cupcake', image: require('./assets/icecream.jpg') },
                  ]
                },
                {
                  section: 'Drinks',
                  contents: [
                    { title: 'Lemonade' , image: require('./assets/apple.jpg') },
                    { title: 'Iced Tea', image: require('./assets/popsicle.jpg') },
                  ]
                }
              ]
})}
          />
          <HomescreenCell
            imageUri={require('./assets/pumpkin.png')}
            eta="25-40 min"
            title="A different Place"
            tagline="Pizzas"
            action={() => navigation.navigate('Menu', {
              items: [
                {
                  section: 'Snacks',
                  contents: [
                    { title: 'Maggies Pizza', image: require('./assets/icee.jpg') },
                    { title: 'Popcorn', image: require('./assets/popcorn.jpg') },
                    { title: 'Red Velvet Cupcake', image: require('./assets/icecream.jpg') },
                  ]
                },
                {
                  section: 'Drinks',
                  contents: [
                    { title: 'Lemonade' , image: require('./assets/apple.jpg') },
                    { title: 'Iced Tea', image: require('./assets/popsicle.jpg') },
                  ]
                }
              ]
})}
          />

          <HomescreenCell
            imageUri={require('./assets/wills-restaturant.jpg')}
            eta="25-40 min"
            title="A different Place"
            tagline="Pizzas"
            action={() => navigation.navigate('Menu', {
              items: [
                {
                  section: 'Snacks',
                  contents: [
                    { title: 'Maggies Pizza', image: require('./assets/icee.jpg') },
                    { title: 'Popcorn', image: require('./assets/popcorn.jpg') },
                    { title: 'Red Velvet Cupcake', image: require('./assets/icecream.jpg') },
                  ]
                },
                {
                  section: 'Drinks',
                  contents: [
                    { title: 'Lemonade' , image: require('./assets/apple.jpg') },
                    { title: 'Iced Tea', image: require('./assets/popsicle.jpg') },
                  ]
                }
              ]
})}
          />
      
    </ScrollView>
  );
}

function MenuScreen({ route }) {
  const { items } = route.params;
  return (
    <ScrollView>
      {items.map((item) => (
        <View key={item.section}>
          <Text style={{ fontSize: 14, fontWeight: '600', color: '#888', padding: 12, backgroundColor: '#f0f0f0' }}>
            {item.section}
          </Text>
          {item.contents.map((content) => (
            <MenuCell
              key={content.title}
              title={content.title}
              description={content.description}
              image={content.image}
            />
          ))}
        </View>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
          screenOptions={{
          contentStyle: { flex: 1 }
        }}
        >
        <Stack.Screen
          name="Restaurants"
          component={RestaurantsScreen}
        />
        <Stack.Screen
          name="Menu"
          component={MenuScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

