import AsyncStorage from '@react-native-async-storage/async-storage';

export const logoutUser = async (navigation) => {
  await AsyncStorage.removeItem('teacherToken');
  await AsyncStorage.removeItem('teacherData');

  navigation.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};
