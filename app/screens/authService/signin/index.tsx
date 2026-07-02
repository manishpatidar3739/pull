import React, { useContext, useState } from 'react';
import { appleAuth } from '@invertase/react-native-apple-authentication';
import { jwtDecode } from "jwt-decode";
import { SafeAreaView, StyleSheet, KeyboardAvoidingView, Platform, View, Keyboard } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SignInForm from './components/SignInForm';
import { colors } from '../../../theme/colors';
import { useAuth } from '../../../contexts/Auth';
import { showCustomAlertMessage } from '../../../components/showAlertMessage';
import { apiCall } from '../../../utils/httpClient';
import API_ENDPOINTS from '../../../utils/apiEndPoints';
import { UserContext } from '../../../utils/UserContext';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { getFcmToken } from '../../../utils/fcmHelper';
const SignInScreen = ({ navigation }: any) => {
  const { signIn } = useAuth();
  const [loading, setLoading] = useState(false);
  const { setUserData }: any = useContext(UserContext);

  GoogleSignin.configure({
    webClientId: '1026162290471-j55gh08csib7anb830dccitnuqatseq9.apps.googleusercontent.com',
    offlineAccess: true,
    scopes: [
      'https://www.googleapis.com/auth/userinfo.email', // request email access
      'https://www.googleapis.com/auth/userinfo.profile', // request profile access
    ],
  });


  const handleSignIn = async (email: string, password: string) => {
    setLoading(true);
    Keyboard.dismiss()
    try {
      try {
        const fcmToken = await getFcmToken();
        let data = {
          "email": email,
          "password": password,
          "registration_id": fcmToken,
          "device_type": Platform.OS,
        }
        const header = {
          'Content-Type': 'application/json',
        }
        try {
          const res = await apiCall('POST', API_ENDPOINTS.USER_SIGNIN, data, header);
          console.log("---res--", res)
          if (res.status == 200) {
            setLoading(false);
            console.log("---res.data--", JSON.stringify(res.data, null, 2));
            const token = res?.data?.tokens?.access;
            if (token) {
              await AsyncStorage.setItem('userToken', JSON.stringify(token));
              await AsyncStorage.setItem('userData', JSON.stringify(res));
              await setUserData(res);
              await signIn(token)
              // showCustomAlertMessage('Success', 'User LoggedIn Successfully', 'success');
            } else {
              // Fallback if token is missing
              showCustomAlertMessage('Error', 'Login failed: No access token received', 'danger');
            }
          } else {
            setLoading(false);
            const errorMessage = res?.data?.message || 'Login failed';
            showCustomAlertMessage('Error', errorMessage, 'danger');
          };
        } catch (error: any) {
          setLoading(false);
          // showCustomAlertMessage('Error', error?.message, 'danger');
          // Prefer normalized error.message from apiCall; otherwise safely derive a string
          let errorMessage = 'Login failed';
          if (typeof error?.message === 'string' && error.message.trim().length > 0) {
            errorMessage = error.message;
          } else if (error?.data) {
            if (typeof error.data?.error_description === 'string') {
              errorMessage = error.data.error_description;
            } else if (typeof error.data?.error === 'string') {
              errorMessage = error.data.error;
            } else if (typeof error.data?.message === 'string') {
              errorMessage = error.data.message;
            } else if (typeof error.data?.error === 'object' && error.data.error?.error_description) {
              errorMessage = String(error.data.error.error_description);
            }
          }
          showCustomAlertMessage('Error', errorMessage, 'danger');
        }
      } catch (error: any) {
        setLoading(false);
      }
    } catch (error: any) {
      setLoading(false);
    }
  };

  const handleAppleSignIn = async () => {
    let authapple = appleAuth.isSupported;
    if (authapple) {
      try {
        const appleAuthRequestResponse: any = await appleAuth.performRequest({
          requestedOperation: appleAuth.Operation.LOGIN,
          // Note: it appears putting FULL_NAME first is important, see issue #293
          requestedScopes: [appleAuth.Scope.EMAIL, appleAuth.Scope.FULL_NAME],
        });
        console.log("onPressAppleLogin+++>>>", appleAuthRequestResponse);
        handleGoogleAppleLoginApi(appleAuthRequestResponse, "apple");
      } catch (error: any) {
        console.log("error+++", error);
        if (error.code !== appleAuth.Error.CANCELED) {
          showCustomAlertMessage('Error', error.message || 'Apple Sign In failed', 'danger');
        }
      }
    } else {
      showCustomAlertMessage('Error', 'Device not supported apple authentication.', 'danger');
    }
  };

  const handleGoogleAppleLoginApi = async (result: any, type: string) => {
    setLoading(true);
    try {
      let data: any = {};
      let endpoint = '';

      if (type === 'apple') {
        // Decode identityToken to get email if not directly provided (Apple only provides it on first login)
        let decodedEmail = '';
        if (result.identityToken) {
          try {
            const decodedToken: any = jwtDecode(result.identityToken);
            decodedEmail = decodedToken?.email || '';
          } catch (e) {
            console.log('Error decoding token', e);
          }
        }

        // Derive name from email if not provided
        const finalEmail = result.email || decodedEmail || '';
        const nameFromEmail = finalEmail.split('@')[0] || 'null';

        endpoint = API_ENDPOINTS.USER_APPLE_LOGIN;
        data = {
          code: result.authorizationCode,
          id_token: result.identityToken,
          first_name: result.fullName?.givenName || nameFromEmail,
          last_name: result.fullName?.familyName || nameFromEmail,
          email: finalEmail, // Use decoded email as fallback
        };
      } else if (type === 'google') {
        endpoint = API_ENDPOINTS.USER_GOOGLE_CALLBACK;
        data = {
          id_token: result.data?.idToken || '',
        };
      } else {
        endpoint = API_ENDPOINTS.USER_SOCIAL_LOGIN;
        data = {
          provider: type,
          access_token: result.identityToken,
          email: result.email,
          first_name: result.fullName?.givenName || 'null',
          last_name: result.fullName?.familyName || 'null',
        };
      }

      const fcmToken = await getFcmToken();
      data = {
        ...data,
        registration_id: fcmToken,
        device_type: Platform.OS,
      };

      const header = { 'Content-Type': 'application/json' };
      const res = await apiCall('POST', endpoint, data, header);

      console.log("---social login res--", res);

      if (res.status === 200 || res.status === 201) {
        setLoading(false);
        const token = res?.data?.tokens?.access;
        if (token) {
          await AsyncStorage.setItem('userToken', JSON.stringify(token));
          await AsyncStorage.setItem('userData', JSON.stringify(res));
          await setUserData(res);
          await signIn(token);
          // showCustomAlertMessage('Success', 'User LoggedIn Successfully', 'success');
        } else {
          showCustomAlertMessage('Error', 'Login failed: No access token received', 'danger');
        }
      } else {
        setLoading(false);
        const errorMessage = res?.data?.message || 'Social Login failed';
        showCustomAlertMessage('Error', errorMessage, 'danger');
      }
    } catch (error: any) {
      setLoading(false);
      // Prefer normalized error.message from apiCall; otherwise safely extract a string
      let errorMessage = 'Social Login failed';
      if (typeof error?.message === 'string' && error.message.trim().length > 0) {
        errorMessage = error.message;
      } else if (error?.data) {
        if (typeof error.data?.error_description === 'string') {
          errorMessage = error.data.error_description;
        } else if (typeof error.data?.message === 'string') {
          errorMessage = error.data.message;
        } else if (typeof error.data?.error === 'string') {
          errorMessage = error.data.error;
        } else if (typeof error.data?.error === 'object' && error.data.error?.error_description) {
          errorMessage = String(error.data.error.error_description);
        }
      }
      showCustomAlertMessage('Error', errorMessage, 'danger');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      console.log("userInfo+++>", userInfo);
      if (userInfo?.data) {
        GoogleSignin.signOut();
        handleGoogleAppleLoginApi(userInfo, "google");
      }
    } catch (error: any) {
      console.log("error:", error)
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        showCustomAlertMessage('Error', 'User cancelled the login flow', 'danger');
      } else if (error.code === statusCodes.IN_PROGRESS) {
        showCustomAlertMessage('Warning', 'Sign-in is in progress already', 'warning');
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        showCustomAlertMessage('Error', 'Play services not available or outdated', 'danger');
      } else {
        showCustomAlertMessage('Error', 'Something went wrong', 'danger');
      }
    }
  };

  const handleForgotPassword = () => {
    navigation.navigate('ResetPassword');
  };

  const handleSignUp = () => {
    navigation.navigate('SignUp');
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
            <SignInForm
              onSignIn={handleSignIn}
              onAppleSignIn={handleAppleSignIn}
              onGoogleSignIn={handleGoogleSignIn}
              onForgotPassword={handleForgotPassword}
              onSignUp={handleSignUp}
              loading={loading}
            />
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
});

export default SignInScreen;

