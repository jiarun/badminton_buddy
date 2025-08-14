import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import Home from './src/screens/Home';
import Register from './src/screens/Register';
import MatchSetup from './src/screens/MatchSetup';
import Scoring from './src/screens/Scoring';
import Leaderboard from './src/screens/Leaderboard';
import History from './src/screens/History';
import ParentPortal from './src/screens/ParentPortal';

export type RootStackParamList = {
  Home: undefined;
  Register: undefined;
  MatchSetup: undefined;
  Scoring: { matchId: string };
  Leaderboard: undefined;
  History: undefined;
  ParentPortal: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="MatchSetup" component={MatchSetup} options={{ title: 'New Match' }} />
        <Stack.Screen name="Scoring" component={Scoring} options={{ title: 'Scoring' }} />
        <Stack.Screen name="Leaderboard" component={Leaderboard} />
        <Stack.Screen name="History" component={History} />
        <Stack.Screen name="ParentPortal" component={ParentPortal} options={{ title: 'Parent Access' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
