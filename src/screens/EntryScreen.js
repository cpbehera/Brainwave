import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const EntryScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome</Text>

      <TouchableOpacity
        style={[styles.button, styles.teacherBtn]}
        onPress={() => navigation.navigate('TeacherLogin')}
      >
        <Text style={styles.buttonText}>Remediator Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default EntryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    marginBottom: 40,
    fontWeight: 'bold',
  },
  button: {
    width: '100%',
    padding: 15,
    borderRadius: 8,
  },
  teacherBtn: {
    backgroundColor: '#16A34A',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
