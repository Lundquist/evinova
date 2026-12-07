import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SearchPage from './src/pages/SearchPage';
import DetailsPage from './src/pages/DetailsPage';
import { Provider } from 'react-redux'
import store from './src/store';
import { RootStackParamList } from './src/types';
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={SearchPage} />
          <Stack.Screen name="Details" component={DetailsPage} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  )
}

