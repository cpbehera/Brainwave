import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import api from '../api/api';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const LoginScreen = ({ navigation, route }) => {
  const { role } = route.params || {};
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  //   const handleLogin = async () => {
  //   if (!email || !password) {
  //     alert('Enter email & password');
  //     return;
  //   }

  //   try {
  //     const res = await api.post('/login.php', {
  //       email,
  //       password,
  //     });

  //     await AsyncStorage.setItem('token', res.data.token);
  //     await AsyncStorage.setItem('user', JSON.stringify(res.data.user));

  //     alert('Login successful');

  //     // navigation.replace('Dashboard'); (next step)
  //   } catch (err) {
  //     alert(err.response?.data?.message || 'Login failed');
  //   }
  // };

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Enter email & password');
      return;
    }

    // 🔹 STATIC CREDENTIALS
    const adminCreds = {
      email: 'admin@test.com',
      password: 'admin123',
    };

    const teacherCreds = {
      email: 'teacher@test.com',
      password: '123456',
    };

    const validCreds = role === 'admin' ? adminCreds : teacherCreds;

    if (email === validCreds.email && password === validCreds.password) {
      await AsyncStorage.setItem('token', 'STATIC_TOKEN_123');
      await AsyncStorage.setItem(
        'user',
        JSON.stringify({
          role,
          email,
        }),
      );

      // 🔀 Role-based navigation (abhi same screen)
      if (role === 'admin') {
        navigation.replace('AdminDashboard');
      } else {
        navigation.replace('SecurePdf');
      }
    } else {
      alert('Invalid credentials');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {role === 'admin' ? 'Admin Login' : 'Teacher Login'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 40,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#1E293B',
    color: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default LoginScreen;
