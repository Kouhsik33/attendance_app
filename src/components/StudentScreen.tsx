import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import bleService from '../services/bleService';
import biometricService from '../services/biometricService';
import globalStyles from '../styles/globalStyles';
import { TeacherDevice } from '../types';

const StudentScreen: React.FC = () => {
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [teachers, setTeachers] = useState<TeacherDevice[]>([]);
  const [connectedTeacher, setConnectedTeacher] = useState<TeacherDevice | null>(null);
  const [biometricType, setBiometricType] = useState<string>('Unknown');

  useEffect(() => {
    checkBiometricSupport();
  }, []);

  const checkBiometricSupport = async (): Promise<void> => {
    const { available, biometryType } = await biometricService.isSensorAvailable();
    if (available) {
      setBiometricType(biometryType || 'Available');
    } else {
      setBiometricType('Not Available');
    }
  };

  const scanForTeachers = async (): Promise<void> => {
    setIsScanning(true);
    setTeachers([]);
    
    bleService.scanForTeachers((teacherDevice: TeacherDevice) => {
      setTeachers(prev => [...prev, teacherDevice]);
    });

    // Stop scanning after 5 seconds
    setTimeout(() => {
      setIsScanning(false);
    }, 5000);
  };

  const connectToTeacher = async (teacher: TeacherDevice): Promise<void> => {
    const success = await bleService.connectToTeacher(teacher.id);
    if (success) {
      setConnectedTeacher(teacher);
      Alert.alert('Connected', `Connected to ${teacher.name}`);
    } else {
      Alert.alert('Error', 'Failed to connect to teacher');
    }
  };

  const sendAttendance = async (): Promise<void> => {
    if (!connectedTeacher) {
      Alert.alert('Error', 'Not connected to a teacher');
      return;
    }

    // Try biometric authentication first
    let authSuccess = await biometricService.authenticate();
    
    // If biometric fails, try facial recognition (simulated)
    if (!authSuccess) {
      Alert.alert('Biometric Failed', 'Trying facial recognition...');
      authSuccess = await biometricService.facialRecognition();
    }

    if (authSuccess) {
      const studentId = 'student_' + Math.floor(Math.random() * 10000);
      const attendanceData = {
        timestamp: new Date().toISOString(),
        authMethod: authSuccess ? biometricType : 'facial_recognition'
      };
      
      const result = await bleService.sendAttendance(studentId, attendanceData);
      
      if (result.success) {
        Alert.alert('Success', 'Attendance marked successfully!');
      } else {
        Alert.alert('Error', 'Failed to send attendance');
      }
    } else {
      Alert.alert('Authentication Failed', 'Could not verify your identity');
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Student Mode</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          Biometric: {biometricType}
        </Text>
        <Text style={styles.statusText}>
          Connection: {connectedTeacher ? `Connected to ${connectedTeacher.name}` : 'Not connected'}
        </Text>
      </View>

      {!connectedTeacher ? (
        <>
          <Button 
            title={isScanning ? "Scanning..." : "Scan for Teachers"} 
            onPress={scanForTeachers} 
            disabled={isScanning}
          />
          
          <View style={styles.teachersContainer}>
            <Text style={styles.teachersTitle}>Available Teachers:</Text>
            {teachers.length === 0 ? (
              <Text style={styles.noTeachersText}>
                {isScanning ? 'Scanning...' : 'No teachers found'}
              </Text>
            ) : (
              teachers.map((teacher, index) => (
                <View key={index} style={styles.teacherItem}>
                  <Text style={styles.teacherText}>{teacher.name}</Text>
                  <Button title="Connect" onPress={() => connectToTeacher(teacher)} />
                </View>
              ))
            )}
          </View>
        </>
      ) : (
        <Button title="Mark Attendance" onPress={sendAttendance} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  statusContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 16,
    marginVertical: 5,
  },
  teachersContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  teachersTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  noTeachersText: {
    fontStyle: 'italic',
  },
  teacherItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  teacherText: {
    fontSize: 14,
  },
});

export default StudentScreen;