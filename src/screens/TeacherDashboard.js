import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/api';

const TeacherDashboard = ({ navigation }) => {
  const [subjects, setSubjects] = useState([]);
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeacher();
  }, []);

  const loadTeacher = async () => {
    try {
      const data = await AsyncStorage.getItem('teacher');
      const t = JSON.parse(data);
      setTeacher(t);

      const res = await api.get(`/subjects/my-subjects.php?teacher_id=${t.id}`);

      setSubjects(res.data);
    } catch (err) {
      alert('Failed to load subjects');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Subjects</Text>

      {teacher && <Text style={styles.subtitle}>Welcome, {teacher.name}</Text>}

      {loading ? (
        <ActivityIndicator size="large" color="#22C55E" />
      ) : (
        <FlatList
          data={subjects}
          keyExtractor={item => item.id.toString()}
          ListEmptyComponent={
            <Text style={styles.empty}>No subjects assigned</Text>
          }
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate('SecurePdf', {
                  pdfUrl: item.pdf_url,
                  subjectName: item.name,
                })
              }
            >
              <Text style={styles.cardTitle}>{item.name}</Text>
              <Text style={styles.cardSub}>Tap to view syllabus</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
};

export default TeacherDashboard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617', // dark navy
    padding: 20,
  },
  title: {
    fontSize: 26,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    textAlign: 'center',
    color: '#94A3B8',
    marginBottom: 20,
    fontSize: 14,
  },
  card: {
    backgroundColor: '#1E293B',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#22C55E',
  },
  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardSub: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 4,
  },
  empty: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 50,
    fontSize: 14,
  },
});
