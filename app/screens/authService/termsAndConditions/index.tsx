import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import TermsAndConditionsContent from './components/TermsAndConditionsContent';

const TermsAndConditionsScreen = ({ navigation, route }: any) => {
  const [accepted, setAccepted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Get user data from route params
  const userData = route?.params?.userData || {};

  const handleAccept = async () => {
    if (!accepted) {
      return;
    }

    try {
      setLoading(true);
      
      // Here you can save user data and proceed to next screen
      console.log('User accepted terms:', userData);
      
      // TODO: Navigate to next screen or complete onboarding
      // For now, just log
      setLoading(false);
      
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigation.goBack();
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
          <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <TermsAndConditionsContent
              accepted={accepted}
              onAcceptToggle={() => setAccepted(!accepted)}
              onBack={handleBack}
              onAccept={handleAccept}
              loading={loading}
            />
          </ScrollView>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
});

export default TermsAndConditionsScreen;

