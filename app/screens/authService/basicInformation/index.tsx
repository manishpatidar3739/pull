import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView, Alert, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BasicInformationForm from './components/BasicInformationForm';
import TermsAndConditionsForm from './components/TermsAndConditionsForm';
import LocationPermissionModal from '../../../components/LocationPermissionModal';
import { check, request, PERMISSIONS, RESULTS, openSettings } from 'react-native-permissions';

const BasicInformationScreen = ({ navigation, route }: any) => {
  const [step, setStep] = useState(1); // 1 = Basic Info, 2 = Terms & Conditions
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [userData, setUserData] = useState<any>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [pendingFormData, setPendingFormData] = useState<any>(null);

  // Get email from route params if passed
  const email = route?.params?.email || '';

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
              { text: 'OK', onPress: () => proceedToNextStep() },
            ]
          );
          break;

        case RESULTS.LIMITED:
          console.log('Location permission is limited');
          proceedToNextStep();
          break;

        case RESULTS.GRANTED:
          console.log('Location permission granted');
          proceedToNextStep();
          break;

        case RESULTS.BLOCKED:
          Alert.alert(
            'Location Permission Blocked',
            'Location access is blocked. Please enable it in Settings to continue.',
            [
              { text: 'Cancel', style: 'cancel', onPress: () => proceedToNextStep() },
              { 
                text: 'Open Settings', 
                onPress: () => {
                  openSettings();
                  proceedToNextStep();
                }
              },
            ]
          );
          break;

        default:
          console.log('Unhandled permission status:', result);
          proceedToNextStep();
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

  const proceedToNextStep = () => {
    if (pendingFormData) {
      setLoading(true);
      console.log('Form Values:', pendingFormData);
      console.log('Location permission handled! Proceeding to Terms & Conditions...');

      // Store user data and move to Terms & Conditions step
      setUserData({
        ...pendingFormData,
        email: email,
      });
      setStep(2);
      setLoading(false);
      setPendingFormData(null);
    }
  };

  const handleLocationPermissionChoice = (choice: 'while-using' | 'once' | 'deny') => {
    setShowLocationModal(false);

    if (choice === 'deny') {
      // User declined permission, just proceed
      console.log('User declined location permission');
      proceedToNextStep();
    } else {
      // Request native permission
      requestNativePermission(choice);
    }
  };

  const handleBasicInfoSubmit = async (values: any) => {
    // Check if permission was already granted
    try {
      const permission =
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;

      const result = await check(permission);

      if (result === RESULTS.GRANTED || result === RESULTS.LIMITED) {
        // Permission already granted, proceed directly
        console.log('Location permission already granted');
        setLoading(true);
        setUserData({
          ...values,
          email: email,
        });
        setStep(2);
        setLoading(false);
      } else {
        // Permission not granted, show custom modal
        setPendingFormData(values);
        setShowLocationModal(true);
      }
    } catch (error) {
      console.error('Error checking permission:', error);
      // On error, show modal to be safe
      setPendingFormData(values);
      setShowLocationModal(true);
    }
  };

  const handleTermsAccept = async () => {
    try {
      setLoading(true);
      console.log('Terms accepted, final user data:', userData);

      // TODO: Complete registration flow here
      // Navigate to AlmostThere screen
      navigation.navigate('AlmostThere');
      
      setLoading(false);
    } catch (error: any) {
      console.error('Error:', error);
      setLoading(false);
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

