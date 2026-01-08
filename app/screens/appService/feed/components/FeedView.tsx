import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MENU_ICON, SEARCH_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';
import ForYouSection from './ForYouSection';
import FriendsSection from './FriendsSection';
import MessageSection, { Message } from './MessageSection';
import { PollCardItem } from './PollCard';

// Re-export types from PollCard for backward compatibility
export type { PollCardItem as FriendPullItem } from './PollCard';
export type { PollOption } from './PollCard';

interface FeedViewProps {
  activeTab: string;
  isLoading?: boolean;
  onTabChange: (tab: string) => void;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onFindFriendsPress?: () => void;
  friendPulls?: PollCardItem[];
  forYouPulls?: PollCardItem[];
  forYouIndex?: number;
  friendsIndex?: number;
  onForYouIndexChange?: (index: number) => void;
  onFriendsIndexChange?: (index: number) => void;
  onFriendPullPress?: (item: PollCardItem) => void;
  onFriendPullShare?: (item: PollCardItem) => void;
  onFriendPullMenu?: (item: PollCardItem) => void;
  onFriendPullOptionSelect?: (pullId: string, optionId: string) => void;
  onFriendPullToggleFavorite?: (pullId: string) => void;
  onFriendPullForwardToGroup?: (item: PollCardItem) => void;
  onFriendPullNotInterested?: (item: PollCardItem) => void;
  onFriendPullBlockUser?: (item: PollCardItem) => void;
  onFriendPullReport?: (item: PollCardItem, category: string) => void;
  onFriendPullAvatarPress?: (item: PollCardItem) => void;
  onFriendPullToggleLike?: (pullId: string) => void;
  onFriendPullCopyLink?: () => void;
  onFriendPullShareTo?: () => void;
  onFriendPullWhatsApp?: () => void;
  onFriendPullInstagram?: () => void;
  onFriendPullCopy?: () => void;
  // Message Section Props
  pinnedMessages?: Message[];
  conversations?: Message[];
  messageSearchQuery?: string;
  onMessageSearchChange?: (query: string) => void;
  onMessagePlusPress?: () => void;
  onConversationPress?: (item: Message) => void;
  onPinnedPress?: (item: Message) => void;
}

const FeedView: React.FC<FeedViewProps> = ({
  activeTab,
  isLoading = false,
  onTabChange,
  onMenuPress,
  onSearchPress,
  onFindFriendsPress,
  friendPulls = [],
  forYouPulls = [],
  forYouIndex = 0,
  friendsIndex = 0,
  onForYouIndexChange,
  onFriendsIndexChange,
  onFriendPullPress,
  onFriendPullShare,
  onFriendPullMenu,
  onFriendPullOptionSelect,
  onFriendPullToggleFavorite,
  onFriendPullToggleLike,
  onFriendPullForwardToGroup,
  onFriendPullNotInterested,
  onFriendPullBlockUser,
  onFriendPullReport,
  onFriendPullAvatarPress,
  onFriendPullCopyLink,
  onFriendPullShareTo,
  onFriendPullWhatsApp,
  onFriendPullInstagram,
  onFriendPullCopy,
  pinnedMessages = [],
  conversations = [],
  messageSearchQuery = '',
  onMessageSearchChange,
  onMessagePlusPress,
  onConversationPress,
  onPinnedPress,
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
      {activeTab === 'ForYou' ? (
        // ForYou tab uses ReelsFeed which handles its own scrolling
        <ForYouSection
          pulls={forYouPulls || []}
          isLoading={isLoading}
          initialIndex={forYouIndex}
          onIndexChange={onForYouIndexChange}
          onOptionSelect={onFriendPullOptionSelect}
          onToggleFavorite={onFriendPullToggleFavorite}
          onToggleLike={onFriendPullToggleLike}
          onShare={onFriendPullShare}
          onMenu={onFriendPullMenu}
          onPress={onFriendPullPress}
          onForwardToGroup={onFriendPullForwardToGroup}
          onNotInterested={onFriendPullNotInterested}
          onBlockUser={onFriendPullBlockUser}
          onReport={onFriendPullReport}
          onAvatarPress={onFriendPullAvatarPress}
          onCopyLink={onFriendPullCopyLink}
          onShareTo={onFriendPullShareTo}
          onWhatsApp={onFriendPullWhatsApp}
          onInstagram={onFriendPullInstagram}
          onCopy={onFriendPullCopy}
        />
      ) : activeTab === 'Friends' ? (
        // Friends tab also uses ReelsFeed for same animation
        // <FriendsSection
        //   friendPulls={friendPulls || []}
        //   isLoading={isLoading}
        //   initialIndex={friendsIndex}
        //   onIndexChange={onFriendsIndexChange}
        //   onOptionSelect={onFriendPullOptionSelect}
        //   onToggleFavorite={onFriendPullToggleFavorite}
        //   onToggleLike={onFriendPullToggleLike}
        //   onShare={onFriendPullShare}
        //   onMenu={onFriendPullMenu}
        //   onPress={onFriendPullPress}
        //   onFindFriendsPress={onFindFriendsPress}
        //   onForwardToGroup={onFriendPullForwardToGroup}
        //   onNotInterested={onFriendPullNotInterested}
        //   onBlockUser={onFriendPullBlockUser}
        //   onReport={onFriendPullReport}
        //   onAvatarPress={onFriendPullAvatarPress}
        //   onCopyLink={onFriendPullCopyLink}
        //   onShareTo={onFriendPullShareTo}
        //   onWhatsApp={onFriendPullWhatsApp}
        //   onInstagram={onFriendPullInstagram}
        //   onCopy={onFriendPullCopy}
        // />

        <View style={{ height: '60%', alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontSize: 15, color: "white", textAlign: 'center' }}>Comming soon!</Text>
        </View>

      ) : (
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* {activeTab === 'Message' ? (
            <MessageSection
              pinnedMessages={pinnedMessages}
              conversations={conversations}
              searchQuery={messageSearchQuery}
              onSearchChange={onMessageSearchChange || (() => { })}
              onPlusPress={onMessagePlusPress}
              onConversationPress={onConversationPress}
              onPinnedPress={onPinnedPress}
            />
          ) : null} */}
          <View style={{ height: '60%', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 15, color: "white", textAlign: 'center' }}>Comming soon!</Text>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default FeedView;
