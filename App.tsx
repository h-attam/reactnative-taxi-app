import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import StartScreen from './src/screens/StartScreen';
import HomeScreen from './src/screens/HomeScreen';
import SelectScreen from './src/screens/SelectScreen';
import OnTheWayScreen from './src/screens/OnTheWayScreen';
import OnTheStreetScreen from './src/screens/OnTheStreetScreen';

const Stack = createNativeStackNavigator();

function App(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Start"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Start" component={StartScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Select" component={SelectScreen} />
        <Stack.Screen name="OnTheWay" component={OnTheWayScreen} />
        <Stack.Screen name="OnTheStreet" component={OnTheStreetScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
