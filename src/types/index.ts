export interface TeacherDevice {
  id: string;
  name: string;
  teacherId: string;
}

export interface AttendanceData {
  timestamp: string;
  authMethod: string;
  studentId?: string;
}

export interface BiometricResult {
  available: boolean;
  biometryType?: string;
}

export interface BLEResult {
  success: boolean;
  message?: string;
}