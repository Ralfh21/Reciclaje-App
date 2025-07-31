import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';


import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

// Components
import CreateUserScreen from "./screens/CreateUserScreen";
import UserDetailScreen from "./screens/UserDetailScreen";
import UsersList from "./screens/UsersList";
import pantallaInicio from "./screens/pantallaInicio";
import UsersOptions from "./screens/UsersOptions";
import UserScreenLogin from "./screens/UserScreenLogin";
import UserCamara from "./screens/UserCamara";
import UserScanner from "./screens/UserScanner";
import UserHistorial from "./screens/UserHistorial";

import UserConciencia from "./screens/UserConciencia";
import UserExit from "./screens/UserExit";
import UserFases from "./screens/UserFases";



function MyStack(){
  return(
    <Stack.Navigator>
            <Stack.Screen name='PantallaInicio' component={pantallaInicio} />
             <Stack.Screen name='UsersOptions' component={UsersOptions} />
      <Stack.Screen name='UserScreenLogin' component={UserScreenLogin} />
       <Stack.Screen name='CreateUserScreen' component={CreateUserScreen}/>

      <Stack.Screen name='UsersList' component={UsersList}/>
      <Stack.Screen name='UserCamara' component={UserCamara} />
      <Stack.Screen name='UserScanner' component={UserScanner}/>
      <Stack.Screen name='UserHistorial' component={UserHistorial}/>

      <Stack.Screen name='UserConciencia' component={UserConciencia}/>
      <Stack.Screen name='UserFases' component={UserFases}/>
      <Stack.Screen name='UserExit' component={UserExit}/>



    </Stack.Navigator>
  )
}


export default function App() {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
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


