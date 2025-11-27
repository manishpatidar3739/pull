import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON, REQUEST_ICON, COMMENT_ICON, SHARE_ICON, THREE_DOT_ICON, USER_AVATAR_ICON, STATES_ICON, STAR_FILLED_ICON, STAR_UNFILLED_ICON, RIGHT_ARROW_ICON, PULL_OF_THE_DAY_ICON, FRAME_ICON, CHECK_CIRCLE_ICON, RADIO_BUTTON_UNCHECKED_ICON } from '../../../../theme/constantImages';
import { colors } from '../../../../theme/colors';
import { styles } from './styles';
import { verticalScale } from '../../../../utils/scale';

export interface PollOption {
  id: string;
  text: string;
  percentage?: number;
}

export interface FriendPullItem {
  id: string;
  friendName: string;
  friendAvatar?: string;
  question: string;
  options: PollOption[];
  views: number;
  comments: number;
  shares?: number;
  selectedOptionId?: string;
  isFavorite?: boolean;
}

interface FeedViewProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onFindFriendsPress?: () => void;
  friendPulls?: FriendPullItem[];
  forYouPulls?: FriendPullItem[];
  onFriendPullPress?: (item: FriendPullItem) => void;
  onFriendPullShare?: (item: FriendPullItem) => void;
  onFriendPullMenu?: (item: FriendPullItem) => void;
  onFriendPullOptionSelect?: (pullId: string, optionId: string) => void;
  onFriendPullToggleFavorite?: (pullId: string) => void;
}

const FeedView: React.FC<FeedViewProps> = ({
  activeTab,
  onTabChange,
  onMenuPress,
  onSearchPress,
  onFindFriendsPress,
  friendPulls = [],
  forYouPulls = [],
  onFriendPullPress,
  onFriendPullShare,
  onFriendPullMenu,
  onFriendPullOptionSelect,
  onFriendPullToggleFavorite,
}) => {
  return (
    <View style={styles.container}>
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
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>
          
          <View style={styles.tabsContainer}>
            <TouchableOpacity 
              style={styles.tab}
              onPress={() => onTabChange('Message')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'Message' && styles.tabTextActive
              ]}>
                Message
              </Text>
              {activeTab === 'Message' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.tab, activeTab === 'ForYou' && styles.tabActive]}
              onPress={() => onTabChange('ForYou')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'ForYou' && styles.tabTextActive
              ]}>
                For You
              </Text>
              {activeTab === 'ForYou' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.tab}
              onPress={() => onTabChange('Friends')}
            >
              <Text style={[
                styles.tabText, 
                activeTab === 'Friends' && styles.tabTextActive
              ]}>
                Friends
              </Text>
              {activeTab === 'Friends' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity style={styles.searchButton} onPress={onSearchPress}>
            <Image source={SEARCH_ICON} style={styles.searchIcon} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
      
      {/* Header Border */}
      <View style={styles.headerBorder} />

      {/* Content Area */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === 'Friends' ? (
          friendPulls && friendPulls.length > 0 ? (
            friendPulls.map((item) => (
              <View key={item.id} style={styles.friendPullCardWrapper}>
                {/* Timestamp */}
                
                {/* Card */}
                <View style={styles.friendPullCard}>
                  {/* Header with Avatar and Star */}
                  <View style={styles.friendPullHeader}>
                    <View style={styles.friendPullAvatarContainer}>
                      <Text style={styles.friendPullAvatarText}>
                        {item.friendName.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <TouchableOpacity
                      style={styles.friendPullStarButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        onFriendPullToggleFavorite?.(item.id);
                      }}
                      activeOpacity={0.7}
                    >
                      <Image 
                        source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON} 
                        style={styles.friendPullStarIcon} 
                      />
                    </TouchableOpacity>
                  </View>
                  
                  {/* Question */}
                  <Text style={styles.friendPullQuestion}>
                    {item.question}
                  </Text>
                  
                  {/* Poll Options */}
                  <View style={styles.friendPullOptionsContainer}>
                    {item.options.map((option) => {
                      const isSelected = item.selectedOptionId === option.id;
                      const hasSelection = item.selectedOptionId !== undefined;
                      const percentage = option.percentage ?? 0;
                      // Only show percentage and progress bar after user has made a selection
                      const showPercentageAndBar = hasSelection && option.percentage !== undefined && option.percentage !== null;
                      return (
                        <TouchableOpacity
                          key={option.id}
                          style={[
                            styles.friendPullOption,
                            isSelected && styles.friendPullOptionSelected
                          ]}
                          onPress={(e) => {
                            e.stopPropagation();
                            onFriendPullOptionSelect?.(item.id, option.id);
                          }}
                          activeOpacity={0.7}
                        >
                          <View style={styles.friendPullOptionRow}>
                            <Image 
                              source={isSelected ? CHECK_CIRCLE_ICON : RADIO_BUTTON_UNCHECKED_ICON} 
                              style={styles.friendPullRadioIcon} 
                              resizeMode="contain"
                            />
                            <View style={styles.friendPullOptionContent}>
                              <Text style={styles.friendPullOptionText} numberOfLines={2} ellipsizeMode="tail">{option.text}</Text>
                              {showPercentageAndBar && (
                                <Text style={styles.friendPullOptionPercentage}>{percentage}%</Text>
                              )}
                            </View>
                          </View>
                          {showPercentageAndBar && (
                            <View style={[
                              styles.friendPullProgressBarContainer,
                              isSelected && styles.friendPullProgressBarContainerSelected
                            ]}>
                              <View 
                                style={[
                                  styles.friendPullProgressBar,
                                  { width: `${percentage}%` },
                                  isSelected && styles.friendPullProgressBarSelected
                                ]} 
                              />
                            </View>
                          )}
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                  
                  {/* Footer with Icons */}
                  <View style={styles.friendPullFooter}>
                    <View style={styles.friendPullIconButton}>
                      <Image source={STATES_ICON} style={styles.friendPullIcon} />
                      <Text style={styles.friendPullIconText}>{item.views.toLocaleString()}</Text>
                    </View>
                    <View style={styles.friendPullIconButton}>
                      <Image source={COMMENT_ICON} style={styles.friendPullIcon} />
                      <Text style={styles.friendPullIconText}>{item.comments}</Text>
                    </View>
                    <View style={{flexDirection:'row'}}>

                    <TouchableOpacity
                      style={[styles.friendPullIconButton,{paddingRight:10}]}
                      onPress={(e) => {
                        e.stopPropagation();
                        onFriendPullShare?.(item);
                      }}
                      activeOpacity={0.7}
                    >
                      <Image source={SHARE_ICON} style={styles.friendPullIcon} />
                      {item.shares !== undefined && (
                        <Text style={styles.friendPullIconText}>{item.shares}</Text>
                      )}
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.friendPullIconButton}
                      onPress={(e) => {
                        e.stopPropagation();
                        onFriendPullMenu?.(item);
                      }}
                      activeOpacity={0.7}
                    >
                      <Image source={THREE_DOT_ICON} style={styles.friendPullIcon} />
                    </TouchableOpacity>
                    </View>

                  </View>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.friendsEmptyState}>
              {/* Friends Icon */}
              <View style={styles.friendsIconContainer}>
                <Image 
                  source={REQUEST_ICON} 
                  style={styles.friendsIcon}
                  resizeMode="contain"
                />
              </View>
              
              {/* Main Message */}
              <Text style={styles.friendsEmptyTitle}>No Friend Polls Yet</Text>
              
              {/* Subtext */}
              <Text style={styles.friendsEmptySubtext}>
                Follow friends to see their polls here
              </Text>
              
              {/* Find Friends Button */}
              <TouchableOpacity
                style={styles.findFriendsButton}
                onPress={onFindFriendsPress}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  locations={[0, 0.5, 1]}
                  style={styles.findFriendsButton}
                >
                  <Text style={styles.findFriendsPlusIcon}>+</Text>
                  <Text style={styles.findFriendsButtonText}>Find Friends</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          )
        ) : activeTab === 'ForYou' ? (
          forYouPulls && forYouPulls.length > 0 ? (
            <>
            <View style={{paddingHorizontal:verticalScale(16),paddingTop:verticalScale(30)}}>
              {/* Pull of the Day Header */}
              <View style={styles.pullOfTheDayHeader}>
                <Image source={PULL_OF_THE_DAY_ICON} style={styles.pullOfTheDayImage} resizeMode="contain" />
                <Image source={FRAME_ICON} style={styles.frameImage} />
                  <Text style={styles.timeLeftText}>TIME LEFT: <Text style={[styles.timeLeftText,{fontSize:verticalScale(17),fontWeight:'800'}]}>12:34</Text></Text>
              </View>
              
              {/* For You Pulls */}
              {forYouPulls.map((item) => (
                <View key={item.id} style={{paddingTop:verticalScale(20)}}>
                  {/* Card */}
                  <View style={styles.friendPullCard}>
                    {/* Header with Avatar and Star */}
                    <View style={styles.friendPullHeader}>
                      <View style={styles.friendPullAvatarContainer}>
                        <Text style={styles.friendPullAvatarText}>
                          {item.friendName.charAt(0).toUpperCase()}
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={styles.friendPullStarButton}
                        onPress={(e) => {
                          e.stopPropagation();
                          onFriendPullToggleFavorite?.(item.id);
                        }}
                        activeOpacity={0.7}
                      >
                        <Image 
                          source={item.isFavorite ? STAR_FILLED_ICON : STAR_UNFILLED_ICON} 
                          style={styles.friendPullStarIcon} 
                        />
                      </TouchableOpacity>
                    </View>
                    
                    {/* Question */}
                    <Text style={styles.friendPullQuestion}>
                      {item.question}
                    </Text>
                    
                    {/* Poll Options */}
                    <View style={styles.friendPullOptionsContainer}>
                      {item.options.map((option) => {
                        const isSelected = item.selectedOptionId === option.id;
                        const hasSelection = item.selectedOptionId !== undefined;
                        // Use fixed percentage from data, don't change based on selection
                        const percentage = option.percentage ?? 0;
                        // Only show percentage and progress bar after user has made a selection
                        const showPercentageAndBar = hasSelection && option.percentage !== undefined && option.percentage !== null;
                        
                        return (
                          <TouchableOpacity
                            key={option.id}
                            style={[
                              styles.friendPullOption,
                              isSelected && styles.friendPullOptionSelected
                            ]}
                            onPress={(e) => {
                              e.stopPropagation();
                              onFriendPullOptionSelect?.(item.id, option.id);
                            }}
                            activeOpacity={0.7}
                          >
                            <View style={styles.friendPullOptionRow}>
                              <Image 
                                source={isSelected ? CHECK_CIRCLE_ICON : RADIO_BUTTON_UNCHECKED_ICON} 
                                style={styles.friendPullRadioIcon} 
                                resizeMode="contain"
                              />
                              <View style={styles.friendPullOptionContent}>
                                <Text style={styles.friendPullOptionText} numberOfLines={2} ellipsizeMode="tail">{option.text}</Text>
                                {showPercentageAndBar && (
                                  <Text style={styles.friendPullOptionPercentage}>{percentage}%</Text>
                                )}
                              </View>
                            </View>
                            {showPercentageAndBar && (
                              <View style={[
                                styles.friendPullProgressBarContainer,
                                isSelected && styles.friendPullProgressBarContainerSelected
                              ]}>
                                <View 
                                  style={[
                                    styles.friendPullProgressBar,
                                    { width: `${percentage}%` },
                                    isSelected && styles.friendPullProgressBarSelected
                                  ]} 
                                />
                              </View>
                            )}
                          </TouchableOpacity>
                        );
                      })}
                    </View>
                    
                    {/* Footer with Icons */}
                    <View style={styles.friendPullFooter}>
                      <View style={styles.friendPullIconButton}>
                        <Image source={STATES_ICON} style={styles.friendPullIcon} />
                        <Text style={styles.friendPullIconText}>{item.views.toLocaleString()}</Text>
                      </View>
                      <View style={styles.friendPullIconButton}>
                        <Image source={COMMENT_ICON} style={styles.friendPullIcon} />
                        <Text style={styles.friendPullIconText}>{item.comments}</Text>
                      </View>
                      <View style={{flexDirection:'row'}}>
                        <TouchableOpacity
                          style={[styles.friendPullIconButton,{paddingRight:10}]}
                          onPress={(e) => {
                            e.stopPropagation();
                            onFriendPullShare?.(item);
                          }}
                          activeOpacity={0.7}
                        >
                          <Image source={SHARE_ICON} style={styles.friendPullIcon} />
                          {item.shares !== undefined && (
                            <Text style={styles.friendPullIconText}>{item.shares}</Text>
                          )}
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.friendPullIconButton}
                          onPress={(e) => {
                            e.stopPropagation();
                            onFriendPullMenu?.(item);
                          }}
                          activeOpacity={0.7}
                        >
                          <Image source={THREE_DOT_ICON} style={styles.friendPullIcon} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
              </View>
            </>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>Feed content will appear here</Text>
            </View>
          )
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Feed content will appear here</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default FeedView;

