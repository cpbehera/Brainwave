import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  AppState,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api/api';

const TeacherDashboard = ({ navigation }) => {
  const [subjects, setSubjects] = useState([]);
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔐 Track app state
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    loadTeacher();

    // 🔥 AUTO LOGOUT ON APP CLOSE / BACKGROUND
    const subscription = AppState.addEventListener(
      'change',
      async (nextAppState) => {
        if (
          appState.current === 'active' &&
          (nextAppState === 'background' || nextAppState === 'inactive')
        ) {
          await handleLogout(true); // silent logout
        }
        appState.current = nextAppState;
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  const loadTeacher = async () => {
    try {
      const data = await AsyncStorage.getItem('teacher');
      const t = JSON.parse(data);

      if (!t) {
        navigation.replace('TeacherLogin');
        return;
      }

      setTeacher(t);

      const res = await api.get(
        `/subjects/my-subjects.php?teacher_id=${t.id}`
      );

      setSubjects(res.data);
    } catch (err) {
      Alert.alert('Error', 'Failed to load subjects');
    } finally {
      setLoading(false);
    }
  };

  // 🔴 LOGOUT FUNCTION (MANUAL + AUTO)
  const handleLogout = async (silent = false) => {
    try {
      const logoutTime = new Date().toISOString();
      const storedTeacher = await AsyncStorage.getItem('teacher');
      const t = JSON.parse(storedTeacher);

      if (t?.id) {
        await api.post('/teachers/logout.php', {
          teacher_id: t.id,
          logout_time: logoutTime,
        });
      }

      await AsyncStorage.removeItem('teacher');
      await AsyncStorage.removeItem('login_time');

      navigation.reset({
        index: 0,
        routes: [{ name: 'TeacherLogin' }],
      });
    } catch (err) {
      if (!silent) {
        Alert.alert('Error', 'Logout failed. Try again.');
      }
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Subjects</Text>

        <TouchableOpacity onPress={() => handleLogout(false)} style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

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
    backgroundColor: '#020617',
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  logoutBtn: {
    backgroundColor: '#DC2626',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: 'bold',
  },
});
