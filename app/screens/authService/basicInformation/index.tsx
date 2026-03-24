import React, { useContext, useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView, Alert, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BasicInformationForm from './components/BasicInformationForm';
import TermsAndConditionsForm from './components/TermsAndConditionsForm';
import LocationPermissionModal from '../../../components/LocationPermissionModal';
import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import moment from 'moment';
import { UserContext } from '../../../utils/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFcmToken } from '../../../utils/fcmHelper';

const BasicInformationScreen = ({ navigation, route }: any) => {
  const [step, setStep] = useState(1); // 1 = Basic Info, 2 = Terms & Conditions
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [profileUserData, setProfileUserData] = useState<any>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<any>(null);
  const { setUserData }: any = useContext(UserContext);

  // Get email from route params if passed
  const email = route?.params?.email || '';
  console.log("--route?.params--", route?.params)

  // Initial values for Formik
  const initialValues = {
    firstName: '',
    lastName: '',
    birthday: new Date(2000, 0, 1),
    gender: '',
  };

  const handleDatePickerPress = () => {
    setShowDatePicker(!showDatePicker);
    setShowGenderPicker(false);
  };

  const handleGenderPickerPress = () => {
    setShowGenderPicker(!showGenderPicker);
    setShowDatePicker(false);
  };

  const requestNativePermission = async (type: 'while-using' | 'once') => {
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

      // Request permission
      const result = await request(permission);

      switch (result) {
        case RESULTS.UNAVAILABLE:
          console.log('This feature is not available on this device');
          Alert.alert(
            'Feature Unavailable',
            'Location services are not available on this device.'
          );
          break;

        case RESULTS.DENIED:
          Alert.alert(
            'Permission Denied',
            'Location permission was denied. You can enable it later in settings.',
            [
              { text: 'OK', onPress: () => proceedToFinalScreen() },
            ]
          );
          break;

        case RESULTS.LIMITED:
          console.log('Location permission is limited');
          proceedToFinalScreen();
          break;

        case RESULTS.GRANTED:
          console.log('Location permission granted');
          proceedToFinalScreen();
          break;

        case RESULTS.BLOCKED:
          Alert.alert(
            'Location Permission Blocked',
            'Location access is blocked. Please enable it in Settings to continue.',
            [
              { text: 'Cancel', style: 'cancel', onPress: () => proceedToFinalScreen() },
              {
                text: 'Open Settings',
                onPress: () => {
                  openSettings();
                  proceedToFinalScreen();
                }
              },
            ]
          );
          break;

        default:
          console.log('Unhandled permission status:', result);
          proceedToFinalScreen();
          break;
      }
    } catch (error) {
      console.error('Error requesting location permission:', error);
      Alert.alert(
        'Error',
        'Failed to request location permission. Please try again.'
      );
    }
  };

  const proceedToFinalScreen = () => {
    console.log('Location permission handled! Proceeding to AlmostThere...');
    navigation.navigate('AlmostThere');
  };

  const checkLocationPermission = async () => {
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

      const result = await check(permission);

      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        // Permission already granted
        proceedToFinalScreen();
      } else {
        // Permission not granted, show custom modal
        setShowLocationModal(true);
      }
    } catch (error) {
      console.error('Error checking permission:', error);
      setShowLocationModal(true);
    }
  };

  const handleLocationPermissionChoice = (choice: 'while-using' | 'once' | 'deny') => {
    setShowLocationModal(false);

    if (choice === 'deny') {
      // User declined permission, just proceed
      console.log('User declined location permission');
      proceedToFinalScreen();
    } else {
      // Request native permission
      requestNativePermission(choice);
    }
  };

  const handleBasicInfoSubmit = async (values: any) => {
    // Collect data and move to Step 2 (Terms)
    console.log('Basic Info submitted, moving to Terms');
    setProfileUserData({
      ...values,
      email: email,
      password: route?.params?.password,
      otp: route?.params?.otp,
    });
    setStep(2);
  };

  const handleTermsAccept = async () => {
    try {
      setLoading(true);
      console.log('Terms accepted, final user data:', profileUserData);

      const { email, password, firstName, lastName, gender, birthday } = profileUserData;

      let data: any = {
        "email": email,
        "first_name": firstName,
        "last_name": lastName,
        "password": password,
        "birthday": moment(birthday).format('YYYY-MM-DD'),
        "gender": gender
      };

      const fcmToken = await getFcmToken();
      data = {
        ...data,
        registration_id: fcmToken,
        device_type: Platform.OS,
      };

      const header = {
        'Content-Type': 'application/json',
      };

      try {
        const res = await apiCall('POST', API_ENDPOINTS.USER_REGISTER, data, header);
        console.log("---res--", res);

        if (res.status == 200 || res.status == 201) {
          setLoading(false);
          console.log("---res.data--", JSON.stringify(res.data, null, 2));
          const token = res?.data?.tokens?.access;
          if (token) {
            await AsyncStorage.setItem('userToken', JSON.stringify(token));
            await AsyncStorage.setItem('userData', JSON.stringify(res));
            await setUserData(res);
            showCustomAlertMessage('Success', 'Sign up successful!', 'success');
            checkLocationPermission();
          } else {
            // Fallback if token is missing
            showCustomAlertMessage('Error', 'Login failed: No access token received', 'danger');
          }
        } else {
          setLoading(false);
          const errorMessage = res?.data?.error || res?.data?.message || 'Registration failed';
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      } catch (error: any) {
        setLoading(false);
        const errorMessage = error?.data?.error || error?.message || error?.data?.message || 'Registration failed';
        showCustomAlertMessage('Error', errorMessage, 'danger');
      }

    } catch (error: any) {
      console.error('Error:', error);
      setLoading(false);
      showCustomAlertMessage('Error', error.message || 'Something went wrong', 'danger');
    }
  };

  const handleBackFromBasicInfo = () => {
    navigation.goBack();
  };

  const handleBackFromTerms = () => {
    setStep(1);
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {step === 1 ? (
                <BasicInformationForm
                  initialValues={initialValues}
                  showDatePicker={showDatePicker}
                  showGenderPicker={showGenderPicker}
                  onDatePickerPress={handleDatePickerPress}
                  onGenderPickerPress={handleGenderPickerPress}
                  onSubmit={handleBasicInfoSubmit}
                  onBack={handleBackFromBasicInfo}
                  loading={loading}
                  currentStep={step}
                />
              ) : (
                <TermsAndConditionsForm
                  onAccept={handleTermsAccept}
                  onBack={handleBackFromTerms}
                  loading={loading}
                  currentStep={step}
                />
              )}
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>

      {/* Custom Location Permission Modal */}
      <LocationPermissionModal
        visible={showLocationModal}
        onWhileUsing={() => handleLocationPermissionChoice('while-using')}
        onOnlyOnce={() => handleLocationPermissionChoice('once')}
        onDontAllow={() => handleLocationPermissionChoice('deny')}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 0 : 0,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: Platform.OS === 'android' ? 20 : 40,
  },
});

export default BasicInformationScreen;

