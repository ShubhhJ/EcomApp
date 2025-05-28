import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductList from './src/screens/ProductList';
import WishList from './src/screens/WishList';
import { Provider } from 'react-redux';
import store from './src/redux/store';

export type RootStackParamList = {
  ProductList: undefined;
  WishList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ProductList">
          <Stack.Screen name="ProductList" component={ProductList} options={{ headerShown:false}} />
          <Stack.Screen name="WishList" component={WishList} options={{ title: 'My Wish List' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
};

export default App;