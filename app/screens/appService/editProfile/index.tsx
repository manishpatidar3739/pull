import React, { useState, useCallback, useContext, useEffect } from 'react';
import { View, StyleSheet, StatusBar, ActivityIndicator, Platform } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Formik } from 'formik';
import * as Yup from 'yup';
import EditProfileView from './components/EditProfileView';
import { requestLocationPermission } from '../../../utils/permissions';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import Geolocation from '@react-native-community/geolocation';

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
  const { userData, setUserData }: any = useContext(UserContext);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showGenderPicker, setShowGenderPicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date(2000, 0, 1));
  const [isGhostMode, setIsGhostMode] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileImageData, setProfileImageData] = useState<any>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isTogglingGhost, setIsTogglingGhost] = useState(false);

  const genderOptions = ['Male', 'Female', 'Other', 'Prefer not to say'];

  const [initialValues, setInitialValues] = useState({
    firstName: '',
    lastName: '',
    birthday: '01 January 2000',
    gender: 'Male',
    bio: '',
    location: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (!userData?.data?.tokens?.access) {
        setIsLoadingProfile(false);
        return;
      }
      try {
        // Only show full-screen loader if we don't have initial values yet
        if (!initialValues.firstName) {
          setIsLoadingProfile(true);
        }

        const headers = {
          Authorization: `Bearer ${userData?.data?.tokens?.access}`,
        };
        const response = await apiCall('GET', apiEndPoints.USER_PROFILE, null, headers);

        if (response?.status === 200) {
          const profile = response.data;

          const displayName = profile?.display_name || '';
          const [firstName, ...rest] = displayName.split(' ');
          const lastName = rest.join(' ');

          let birthdayDisplay = '01 January 2000';
          if (profile?.birthday) {
            const date = new Date(profile.birthday);
            if (!isNaN(date.getTime())) {
              const options: Intl.DateTimeFormatOptions = {
                day: '2-digit',
                month: 'long',
                year: 'numeric',
              };
              birthdayDisplay = date.toLocaleDateString('en-GB', options);
              setSelectedDate(date);
            }
          }

          setInitialValues({
            firstName: firstName || '',
            lastName: lastName || '',
            birthday: birthdayDisplay,
            gender: profile?.gender || 'Male',
            bio: profile?.bio || '',
            location: profile?.location || '',
          });

          setIsGhostMode(profile?.is_ghost_mode ?? false);
          if (profile?.profile_pic) {
            setProfileImage(`https://api.pullapp.net${profile.profile_pic}`);
          }
        }
      } catch (error: any) {
        console.error('Edit profile fetch error:', error);
        showCustomAlertMessage('Error', error?.message || 'Failed to load profile', 'danger');
      } finally {
        setIsLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [userData]);

  const handleBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  const handleImageChange = useCallback((source: any) => {
    setProfileImage(source.uri);
    setProfileImageData(source);
  }, []);

  const handleGhostModeToggle = async () => {
    if (!userData?.data?.tokens?.access || isTogglingGhost) return;

    try {
      setIsTogglingGhost(true);
      const headers = {
        Authorization: `Bearer ${userData?.data?.tokens?.access}`,
      };

      const response = await apiCall('POST', apiEndPoints.TOGGLE_GHOST_MODE, { is_ghost_mode: !isGhostMode }, headers);

      if (response?.status === 200 || response?.status === 201) {
        const updatedStatus = !isGhostMode;
        setIsGhostMode(updatedStatus);

        // Update global user data if necessary
        if (userData) {
          const newUserData = { ...userData };
          if (newUserData.data && newUserData.data.user) {
            newUserData.data.user.is_ghost_mode = updatedStatus;
          } else if (newUserData.user) {
            newUserData.user.is_ghost_mode = updatedStatus;
          }
          setUserData(newUserData);
        }

        showCustomAlertMessage('Success', `Ghost Mode ${updatedStatus ? 'enabled' : 'disabled'}`, 'success');
      } else {
        showCustomAlertMessage('Error', 'Failed to toggle Ghost Mode', 'danger');
      }
    } catch (error) {
      console.error('Toggle Ghost Mode error:', error);
      showCustomAlertMessage('Error', 'An error occurred while toggling Ghost Mode', 'danger');
    } finally {
      setIsTogglingGhost(false);
    }
  };

  const handleSubmit = useCallback(
    async (values: typeof initialValues) => {
      if (!userData?.data?.tokens?.access) {
        showCustomAlertMessage('Error', 'You are not authenticated', 'danger');
        return;
      }

      try {
        setIsSaving(true);

        const formData = new FormData();

        // Add basic info
        formData.append('display_name_input', `${values.firstName} ${values.lastName}`.trim());
        formData.append('bio', values.bio || '');
        formData.append('location', values.location || '');
        formData.append('gender', values.gender);

        // Format birthday to ISO
        if (selectedDate) {
          const year = selectedDate.getFullYear();
          const month = String(selectedDate.getMonth() + 1).padStart(2, '0');
          const day = String(selectedDate.getDate()).padStart(2, '0');
          formData.append('birthday', `${year}-${month}-${day}`);
        }

        // Add profile picture if a new one was selected
        if (profileImageData) {
          let fileName = profileImageData.fileName || `profile_${Date.now()}.jpg`;

          if (
            profileImageData.type === 'image/jpeg' &&
            !fileName.toLowerCase().endsWith('.jpg') &&
            !fileName.toLowerCase().endsWith('.jpeg')
          ) {
            fileName = fileName.replace(/\.[^/.]+$/, '') + '.jpg';
          }

          const photo = {
            uri: Platform.OS === 'ios' ? profileImageData.uri.replace('file://', '') : profileImageData.uri,
            type: profileImageData.type || 'image/jpeg',
            name: fileName,
          };
          // @ts-ignore
          formData.append('profile_pic', photo);
        }

        const headers = {
          Authorization: `Bearer ${userData?.data?.tokens?.access}`,
          'Content-Type': 'multipart/form-data',
        };

        const response = await apiCall('PATCH', apiEndPoints.USER_PROFILE, formData, headers);

        if (response?.status === 200 || response?.status === 201) {
          showCustomAlertMessage('Success', 'Profile updated successfully!', 'success');
        } else {
          const errorMessage = response?.data?.message || 'Failed to update profile.';
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      } catch (error: any) {
        console.error('Edit profile save error:', error);
        const errorMessage = error?.message || 'Failed to update profile. Please try again.';
        showCustomAlertMessage('Error', errorMessage, 'danger');
      } finally {
        setIsSaving(false);
      }
    },
    [userData, navigation, profileImageData, selectedDate],
  );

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
        {isLoadingProfile ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#4CAF50" />
          </View>
        ) : (
          <Formik
            initialValues={initialValues}
            enableReinitialize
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
                      Geolocation.getCurrentPosition(
                        async (position) => {
                          const { latitude, longitude } = position.coords;
                          try {
                            const response = await fetch(
                              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
                              {
                                headers: {
                                  'User-Agent': 'PullApp/1.0'
                                }
                              }
                            );
                            const data = await response.json();
                            const city = data.address?.city || data.address?.town || data.address?.village || data.address?.state || 'Unknown';
                            const country = data.address?.country || 'Unknown';
                            setFieldValue('location', `${city}, ${country}`);
                          } catch (geocodeError) {
                            setFieldValue('location', `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
                          }
                        },
                        (error) => {
                          showCustomAlertMessage('Error', 'Failed to get your location', 'danger');
                        },
                        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
                      );
                    },
                    () => {
                      showCustomAlertMessage('Permission Denied', 'Location permission is required to set your location', 'warning');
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
                  isPrivateAccount={isGhostMode}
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
                  onPrivacyToggle={handleGhostModeToggle}
                  isTogglingPrivacy={isTogglingGhost}
                  onSave={formikSubmit}
                  profileImage={profileImage}
                  onImageChange={handleImageChange}
                />
              );
            }}
          </Formik>
        )}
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
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default EditProfileScreen;
