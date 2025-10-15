import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Platform, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { 
  BACK_WHITE_ICON,
  TOTAL_VOTE_ICON,
  PUBLIC_AGREEMENT_ICON,
  PUBLIC_DISAGREEMENT_ICON,
  TOTAL_SENDS_ICON,
  TOTAL_FAVORITES_ICON,
  TOTAL_COMMENTS_ICON,
} from '../../../../theme/constantImages';
import StatsInfoModal from './StatsInfoModal';
import { styles } from './styles';

interface MyStatsViewProps {
  activeTab: 'voting' | 'pull';
  onBack: () => void;
  onInfo: () => void;
  onTabChange: (tab: 'voting' | 'pull') => void;
}

const MyStatsView: React.FC<MyStatsViewProps> = ({ 
  activeTab, 
  onBack, 
  onInfo, 
  onTabChange 
}) => {
  const [showInfoModal, setShowInfoModal] = useState(false);

  const handleInfoPress = () => {
    console.log('Info button pressed');
    setShowInfoModal(true);
  };

  const handleCloseModal = () => {
    console.log('Modal closed');
    setShowInfoModal(false);
  };
  return (
    <>
      {/* Header with Gradient */}
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        {/* Status Bar Spacer */}
        <View style={styles.statusBarSpacer} />
        
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Image source={BACK_WHITE_ICON} style={styles.backIcon} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Stats</Text>
          <TouchableOpacity style={styles.infoButton} onPress={handleInfoPress}>
            <View style={styles.infoIconCircle}>
              <Text style={styles.infoIconText}>i</Text>
            </View>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => onTabChange('voting')}
        >
          <Text style={[
            styles.tabText, 
            activeTab === 'voting' && styles.tabTextActive
          ]}>
            My Voting Stats
          </Text>
          {activeTab === 'voting' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.tab}
          onPress={() => onTabChange('pull')}
        >
          <Text style={[
            styles.tabText, 
            activeTab === 'pull' && styles.tabTextActive
          ]}>
            My Pull Stats
          </Text>
          {activeTab === 'pull' && <View style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      {/* Tab Border */}
      <View style={styles.tabBorder} />

      {/* Content */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'voting' ? (
          <View style={styles.statsContainer}>
            {/* Total Votes Cast */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleBlue]}>
                <Image source={TOTAL_VOTE_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Total Votes Cast</Text>
            </View>

            {/* Public Agreement */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleGreen]}>
                <Image source={PUBLIC_AGREEMENT_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Public Agreement</Text>
            </View>

            {/* Public Disagreement */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleRed]}>
                <Image source={PUBLIC_DISAGREEMENT_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Public Disagreement</Text>
            </View>
          </View>
        ) : (
          <View style={styles.statsContainer}>
            {/* Total Sends */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleRed]}>
                <Image source={TOTAL_SENDS_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Total Sends</Text>
            </View>

            {/* Total Favorite */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleYellow]}>
                <Image source={TOTAL_FAVORITES_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Total Favorite</Text>
            </View>

            {/* Total Comments Received */}
            <View style={styles.statCard}>
              <View style={[styles.iconCircle, styles.iconCircleBlue]}>
                <Image source={TOTAL_COMMENTS_ICON} style={styles.statIcon} />
              </View>
              <Text style={styles.statNumber}>5</Text>
              <Text style={styles.statLabel}>Total Comments Received</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Stats Info Modal */}
      <StatsInfoModal 
        visible={showInfoModal}
        onClose={handleCloseModal}
      />
    </>
  );
};

export default MyStatsView;

