import React, { useState, useContext, useCallback, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MyStatsView from './components/MyStatsView';
import { UserContext } from '../../../utils/UserContext';
import { apiCall } from '../../../utils/httpClient';
import apiEndPoints from '../../../utils/apiEndPoints';
import { useFocusEffect } from '@react-navigation/native';

const MyStatsScreen = ({ navigation }: any) => {
  const [activeTab, setActiveTab] = useState<'voting' | 'pull'>('voting');
  const [showInfoModal, setShowInfoModal] = useState(false);
  const { userData }: any = useContext(UserContext);
  const [isLoading, setIsLoading] = useState(false);
  const [stats, setStats] = useState<any>(null);

  const fetchStats = useCallback(async () => {
    const accessToken = userData?.data?.tokens?.access;
    if (!accessToken) return;

    try {
      setIsLoading(true);
      const headers = { Authorization: `Bearer ${accessToken}` };
      const response = await apiCall('GET', apiEndPoints.MY_STATS, null, headers);
      if (response?.status === 200) {
        setStats(response.data);
      }
    } catch (error) {
      console.error('Fetch stats error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [userData]);

  useFocusEffect(
    useCallback(() => {
      fetchStats();
    }, [fetchStats])
  );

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
            isLoading={isLoading}
            stats={stats}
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












