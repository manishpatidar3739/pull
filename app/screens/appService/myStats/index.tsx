import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MyStatsView from './components/MyStatsView';

const MyStatsScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'voting' | 'pull'>('voting');
  const [showInfoModal, setShowInfoModal] = useState(false);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleInfo = () => {
    console.log('Info pressed');
    setShowInfoModal(true);
  };

  const handleCloseInfoModal = () => {
    setShowInfoModal(false);
  };

  const handleTabChange = (tab: 'voting' | 'pull') => {
    setActiveTab(tab);
  };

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
        <View style={styles.safeArea}>
          <MyStatsView 
            activeTab={activeTab}
            showInfoModal={showInfoModal}
            onBack={handleBack}
            onInfo={handleInfo}
            onTabChange={handleTabChange}
            onCloseInfoModal={handleCloseInfoModal}
          />
        </View>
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
  safeArea: {
    flex: 1,
  },
});

export default MyStatsScreen;












