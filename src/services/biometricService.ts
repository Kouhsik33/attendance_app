import ReactNativeBiometrics from 'react-native-biometrics';
import { BiometricResult } from '../types';

class BiometricService {
  private rnBiometrics: ReactNativeBiometrics;

  constructor() {
    this.rnBiometrics = new ReactNativeBiometrics();
  }

  isSensorAvailable = async (): Promise<BiometricResult> => {
    try {
      const { available, biometryType } = await this.rnBiometrics.isSensorAvailable();
      return { available, biometryType };
    } catch (error) {
      console.error('Biometric sensor check failed:', error);
      return { available: false };
    }
  };

  authenticate = async (promptMessage: string = 'Authenticate to mark attendance'): Promise<boolean> => {
    try {
      const { success } = await this.rnBiometrics.simplePrompt({
        promptMessage,
        cancelButtonText: 'Cancel',
      });
      return success;
    } catch (error) {
      console.error('Biometric authentication failed:', error);
      return false;
    }
  };

  // For facial recognition (simulated in this example)
  facialRecognition = async (): Promise<boolean> => {
    // In a real app, this would use the device camera and facial recognition APIs
    console.log('Simulating facial recognition');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(Math.random() > 0.2); // 80% success rate for simulation
      }, 1500);
    });
  };
}

export default new BiometricService();