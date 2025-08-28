import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductList from './src/screens/ProductList';
import WishList from './src/screens/WishList';
import HomeScreen from './src/screens/HomeScreen';
import LoadDetailsScreen from './src/screens/LoadDetailsScreen';
import { Provider } from 'react-redux';
import store from './src/redux/store';

export type RootStackParamList = {
  ProductList: undefined;
  WishList: undefined;
  Home: undefined;
  LoadDetails: { load: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Uber Freight' }} />
          <Stack.Screen name="LoadDetails" component={LoadDetailsScreen} options={{ title: 'Load Details' }} />
          <Stack.Screen name="ProductList" component={ProductList} options={{ headerShown:false}} />
          <Stack.Screen name="WishList" component={WishList} options={{ title: 'My Wish List' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;