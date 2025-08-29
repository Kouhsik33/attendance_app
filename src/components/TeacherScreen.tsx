import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import bleService from '../services/bleService';
import globalStyles from '../styles/globalStyles';

const TeacherScreen: React.FC = () => {
  const [isAdvertising, setIsAdvertising] = useState<boolean>(false);
  const [connectedStudents, setConnectedStudents] = useState<string[]>([]);

  const startAdvertising = async (): Promise<void> => {
    const teacherId = 'teacher_' + Math.floor(Math.random() * 1000);
    const success = await bleService.startAdvertising(teacherId);
    if (success) {
      setIsAdvertising(true);
      // In a real app, you would listen for incoming connections
    }
  };

  const stopAdvertising = async (): Promise<void> => {
    const success = await bleService.stopAdvertising();
    if (success) {
      setIsAdvertising(false);
    }
  };

  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Teacher Mode</Text>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>
          BLE Status: {isAdvertising ? 'Advertising' : 'Inactive'}
        </Text>
      </View>

      {!isAdvertising ? (
        <Button title="Start BLE Advertising" onPress={startAdvertising} />
      ) : (
        <Button title="Stop BLE Advertising" onPress={stopAdvertising} />
      )}

      <View style={styles.connectedContainer}>
        <Text style={styles.connectedTitle}>Connected Students:</Text>
        {connectedStudents.length === 0 ? (
          <Text style={styles.noStudentsText}>No students connected yet</Text>
        ) : (
          connectedStudents.map((student, index) => (
            <Text key={index} style={styles.studentText}>
              {student}
            </Text>
          ))
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  statusContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  connectedContainer: {
    marginTop: 30,
    alignItems: 'center',
  },
  connectedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  noStudentsText: {
    fontStyle: 'italic',
  },
  studentText: {
    fontSize: 14,
    marginVertical: 2,
  },
});

export default TeacherScreen;