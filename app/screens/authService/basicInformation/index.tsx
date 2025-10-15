import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, ScrollView, Alert, Linking } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import BasicInformationForm from './components/BasicInformationForm';
import TermsAndConditionsForm from './components/TermsAndConditionsForm';
import { check, PERMISSIONS, RESULTS, request } from "react-native-permissions";

const BasicInformationScreen = ({ navigation, route }: any) => {
  const [step, setStep] = useState(1); // 1 = Basic Info, 2 = Terms & Conditions
  const [loading, setLoading] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [userData, setUserData] = useState<any>(null);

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

 const getLocationPermission = async (onGranted: () => void) => {
    try {
      const permission =
        Platform.OS === "ios"
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION;
  
      // Request permission first
      await request(permission);
  
      // Check the current status
      const result = await check(permission);
  
      switch (result) {
        case RESULTS.UNAVAILABLE:
          console.log("This feature is not available on this device/context");
          break;
  
        case RESULTS.DENIED:
          Alert.alert(
            "Location Permission Required",
            "This app needs access to your location. Please enable it in settings.",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Open Settings", onPress: openSettings },
            ]
          );
          break;
  
        case RESULTS.LIMITED:
          console.log("The location permission is limited.");
          break;
  
        case RESULTS.GRANTED:
          // ✅ Permission granted — run callback
          if (onGranted) onGranted();
          break;
  
        case RESULTS.BLOCKED:
          Alert.alert(
            "Location Permission Blocked",
            "Location access is blocked. Please enable it manually in settings.",
            [
              { text: "Cancel", style: "cancel" },
              { text: "Open Settings", onPress: openSettings },
            ]
          );
          break;
  
        default:
          console.log("Unhandled permission status:", result);
      }
    } catch (error) {
      console.log("Error checking location permission:", error);
    }
  };
  
  // Helper to open app settings
  const openSettings = () => {
    if (Platform.OS === "ios") {
      Linking.openURL("app-settings:");
    } else {
      Linking.openSettings();
    }
  };

  const handleBasicInfoSubmit = async (values: any) => {

    getLocationPermission(() => {
      // run your logic here when permission is granted
      console.log("Location permission granted! Proceeding...");
    });
    
    // try {
    //   setLoading(true);
    //   console.log('Form Values:', values);

    //   // Store user data and move to Terms & Conditions step
    //   setUserData({
    //     ...values,
    //     email: email,
    //   });
    //   setStep(2);
    //   setLoading(false);
    // } catch (error: any) {
    //   console.error('Error:', error);
    //   setLoading(false);
    // }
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
        colors={['#003565', '#000816', '#010916', '#091A09']}
        locations={[0, 0.3, 0.6, 1]}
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
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
});

export default BasicInformationScreen;

