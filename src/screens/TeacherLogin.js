import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import api from '../api/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TeacherLogin = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      alert('Enter email & password');
      return;
    }

    try {
      const loginTime = new Date().toISOString();

      const res = await api.post('/teachers/login.php', {
        email: email.trim().toLowerCase(),
        password,
        login_time: loginTime, // 🔹 send to backend
      });

      if (!res.data.success) {
        alert(res.data.message);
        return;
      }

      const teacherData = {
        ...res.data.teacher,
        login_time: loginTime,
      };

      await AsyncStorage.setItem('teacher', JSON.stringify(teacherData));
      await AsyncStorage.setItem('login_time', loginTime);

      navigation.replace('TeacherDashboard');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 LOGO */}
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={styles.title}>Remediator Login</Text>
      <Text style={styles.subtitle}>
        Enter your registered email to continue
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Remediator Email"
        placeholderTextColor="#94A3B8"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#94A3B8"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.btn} onPress={handleLogin}>
        <Text style={styles.btnText}>LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TeacherLogin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', // dark navy
    justifyContent: 'center',
    padding: 24,
  },
  logo: {
    width: 420,
    height: 420,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 14,
  },
  input: {
    backgroundColor: '#1E293B',
    color: '#fff',
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
    marginBottom: 20,
  },
  btn: {
    backgroundColor: '#16A34A', // teacher green
    padding: 15,
    borderRadius: 10,
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
