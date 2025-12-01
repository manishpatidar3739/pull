import React, { useState, useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Formik } from 'formik';
import * as Yup from 'yup';
import EditProfileView from './components/EditProfileView';
import { requestLocationPermission } from '../../../utils/permissions';

interface EditProfileScreenProps {
  navigation: any;
}

// Validation Schema
const validationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  lastName: Yup.string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters'),
  birthday: Yup.string()
    .required('Birthday is required'),
  gender: Yup.string()
    .required('Gender is required'),
  bio: Yup.string()
    .max(150, 'Bio must not exceed 150 characters'),
  location: Yup.string(), // Optional field
});

const EditProfileScreen: React.FC<EditProfileScreenProps> = ({ navigation }) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date(2000, 0, 1));
  const [isPrivateAccount, setIsPrivateAccount] = useState(true);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileImageData, setProfileImageData] = useState<any>(null);

  const genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];

  const initialValues = {
    firstName: 'Alex',
    lastName: 'Chen',
    birthday: '01 January 2000',
    gender: 'Male',
    bio: '',
    location: '',
  };

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleImageChange = useCallback((source: any) => {
    setProfileImage(source.uri);
    setProfileImageData(source);
    console.log('Profile image selected:', source);
  }, []);

  const handleSubmit = useCallback((values: typeof initialValues) => {
    console.log('Saving profile:', {
      ...values,
      isPrivateAccount,
      profileImage: profileImage,
      profileImageData: profileImageData,
    });
    // Save profile logic here
    navigation.goBack();
  }, [isPrivateAccount, navigation, profileImage, profileImageData]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <LinearGradient
        colors={['#022D5B', '#01050E', '#0A1A09']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        locations={[0, 0.5, 1]}
        style={styles.gradient}
      >
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          validateOnChange={true}
          validateOnBlur={true}
        >
          {({ values, errors, touched, handleChange, setFieldValue, handleSubmit: formikSubmit }) => {
            const handleDateConfirm = (date: Date) => {
              const options: Intl.DateTimeFormatOptions = {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              };
              const formattedDate = date.toLocaleDateString('en-GB', options);
              setFieldValue('birthday', formattedDate);
              setSelectedDate(date);
              setShowDatePicker(false);
            };

            const handleGenderSelect = (gender: string) => {
              setFieldValue('gender', gender);
              setShowGenderPicker(false);
            };

            const handleLocationPermission = async () => {
              try {
                await requestLocationPermission(
                  () => {
                    // Permission granted - get location and set it
                    setFieldValue('location', 'New York, USA');
                  },
                  () => {
                    // Permission denied
                    console.log('Location permission denied');
                  }
                );
              } catch (error) {
                console.error('Location permission error:', error);
              }
            };

            return (
              <EditProfileView
                firstName={values.firstName}
                lastName={values.lastName}
                birthday={values.birthday}
                selectedGender={values.gender}
                bio={values.bio}
                location={values.location}
                isPrivateAccount={isPrivateAccount}
                showDatePicker={showDatePicker}
                showGenderPicker={showGenderPicker}
                selectedDate={selectedDate}
                genderOptions={genderOptions}
                errors={errors}
                touched={touched}
                onBack={handleBack}
                onFirstNameChange={handleChange('firstName')}
                onLastNameChange={handleChange('lastName')}
                onDatePickerOpen={() => setShowDatePicker(true)}
                onDateConfirm={handleDateConfirm}
                onDateCancel={() => setShowDatePicker(false)}
                onGenderPickerOpen={() => setShowGenderPicker(true)}
                onGenderSelect={handleGenderSelect}
                onGenderPickerClose={() => setShowGenderPicker(false)}
                onBioChange={handleChange('bio')}
                onSetLocation={handleLocationPermission}
                onPrivacyToggle={() => setIsPrivateAccount(!isPrivateAccount)}
                onSave={formikSubmit}
                profileImage={profileImage}
                onImageChange={handleImageChange}
              />
            );
          }}
        </Formik>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#022D5B',
  },
  gradient: {
    flex: 1,
  },
});

export default EditProfileScreen;
