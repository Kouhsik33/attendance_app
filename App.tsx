import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import TeacherScreen from './src/components/TeacherScreen';
import StudentScreen from './src/components/StudentScreen';
import globalStyles from './src/styles/globalStyles';

const App = () => {
  const [userType, setUserType] = useState<string | null>(null);

  if (!userType) {
    return (
      <View style={globalStyles.container}>
        <Text style={globalStyles.title}>Attendance System</Text>
        <Text style={styles.subtitle}>Select your role:</Text>
        
        <View style={styles.buttonContainer}>
          <View style={styles.button}>
            <Button title="Teacher" onPress={() => setUserType('teacher')} />
          </View>
          <View style={styles.button}>
            <Button title="Student" onPress={() => setUserType('student')} />
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      {userType === 'teacher' ? <TeacherScreen /> : <StudentScreen />}
      <View style={styles.backButton}>
        <Button title="Change Role" onPress={() => setUserType(null)} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 18,
    marginBottom: 30,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  button: {
    width: '40%',
  },
  backButton: {
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },
});

export default App;