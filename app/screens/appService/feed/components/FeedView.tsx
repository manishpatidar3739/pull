import React, { useRef, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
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

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface FeedViewProps {
  activeTab: string;
  isLoading?: boolean;
  isConversationsLoading?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  onTabChange: (tab: string) => void;
  onMenuPress: () => void;
  onSearchPress: () => void;
  onFindFriendsPress?: () => void;
  unreadMessagesCount?: number;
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
  onFriendPullUnblockUser?: (item: PollCardItem) => void;
  onFriendPullReport?: (item: PollCardItem, category: string) => void;
  onFriendPullAvatarPress?: (item: PollCardItem) => void;
  onFriendPullToggleLike?: (pullId: string) => void;
  onFriendPullCopyLink?: () => void;
  onFriendPullShareTo?: () => void;
  onFriendPullWhatsApp?: () => void;
  onFriendPullInstagram?: () => void;
  onFriendPullCopy?: () => void;
  onFriendPullDelete?: (pullId: string) => void;
  onFriendPullCommentUpdate?: (pullId: string) => void;
  onShareSuccess?: (pullId: string) => void;
  onSwipeToTrending?: () => void;
  // Message Section Props
  pinnedMessages?: Message[];
  conversations?: Message[];
  messageSearchQuery?: string;
  autoOpenCommentsPollId?: string;
  onMessageSearchChange?: (query: string) => void;
  onMessagePlusPress?: () => void;
  onConversationPress?: (item: Message) => void;
  onPinnedPress?: (item: Message) => void;
  onConversationLongPress?: (item: Message) => void;
  potdExpiresAt?: string | null;
  potdIsExpired?: boolean;
  onForYouLoadMore?: () => void;
  onFriendsLoadMore?: () => void;
  isForYouLoadingMore?: boolean;
  isFriendsLoadingMore?: boolean;
}

const TABS = ['Message', 'ForYou', 'Friends'] as const;
type TabType = (typeof TABS)[number];

const FeedView: React.FC<FeedViewProps> = (props) => {
  const {
    activeTab,
    isLoading = false,
    isConversationsLoading = false,
    isRefreshing = false,
    onRefresh,
    onTabChange,
    onMenuPress,
    onSearchPress,
    onFindFriendsPress,
    unreadMessagesCount = 0,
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
    onFriendPullUnblockUser,
    onFriendPullReport,
    onFriendPullAvatarPress,
    onFriendPullCopyLink,
    onFriendPullShareTo,
    onFriendPullWhatsApp,
    onFriendPullInstagram,
    onFriendPullCopy,
    onFriendPullDelete,
    onFriendPullCommentUpdate,
    onShareSuccess,
    onSwipeToTrending,
    pinnedMessages = [],
    conversations = [],
    messageSearchQuery = '',
    autoOpenCommentsPollId,
    onMessageSearchChange,
    onMessagePlusPress,
    onConversationPress,
    onPinnedPress,
    onConversationLongPress,
    potdExpiresAt,
    potdIsExpired,
    onForYouLoadMore,
    onFriendsLoadMore,
    isForYouLoadingMore = false,
    isFriendsLoadingMore = false,
  } = props;

  const flatListRef = useRef<FlatList>(null);
  const isFirstRender = useRef(true);
  const isNavigating = useRef(false);

  // Sync scroll position when activeTab changes
  useEffect(() => {
    const index = TABS.indexOf(activeTab as any);
    if (index !== -1) {
      if (isFirstRender.current) {
        isFirstRender.current = false;
        return;
      }
      flatListRef.current?.scrollToIndex({ index, animated: true });
    }
  }, [activeTab]);

  const handleMomentumScrollEnd = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);

    if (index >= 0 && index < TABS.length) {
      const newTab = TABS[index];
      if (newTab !== activeTab) {
        onTabChange(newTab);
      }
    }
  }, [activeTab, onTabChange]);

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (activeTab === 'Friends' && onSwipeToTrending && !isNavigating.current) {
      const offsetX = event.nativeEvent.contentOffset.x;
      const threshold = 50;
      const maxScroll = (TABS.length - 1) * SCREEN_WIDTH;

      if (offsetX > maxScroll + threshold) {
        isNavigating.current = true;
        onSwipeToTrending();
        // Reset navigation flag after a delay to allow for screen change
        setTimeout(() => {
          isNavigating.current = false;
        }, 1000);
      }
    }
  }, [activeTab, onSwipeToTrending]);

  const renderSection = useCallback(({ item }: { item: string }) => {
    switch (item) {
      case 'Message':
        return (
          <View style={{ width: SCREEN_WIDTH }}>
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled={true}
            >
              <MessageSection
                pinnedMessages={pinnedMessages}
                conversations={conversations}
                searchQuery={messageSearchQuery}
                onSearchChange={onMessageSearchChange || (() => { })}
                onPlusPress={onMessagePlusPress}
                onConversationPress={onConversationPress}
                onConversationLongPress={onConversationLongPress}
                isLoading={isConversationsLoading}
                onPinnedPress={onPinnedPress}
              />
            </ScrollView>
          </View>
        );
      case 'ForYou':
        return (
          <View style={{ width: SCREEN_WIDTH }}>
            <ForYouSection
              pulls={forYouPulls || []}
              isLoading={isLoading}
              isRefreshing={isRefreshing}
              onRefresh={onRefresh}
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
              onUnblockUser={onFriendPullUnblockUser}
              onReport={onFriendPullReport}
              onAvatarPress={onFriendPullAvatarPress}
              onCopyLink={onFriendPullCopyLink}
              onShareTo={onFriendPullShareTo}
              onWhatsApp={onFriendPullWhatsApp}
              onInstagram={onFriendPullInstagram}
              onCopy={onFriendPullCopy}
              onDeletePull={onFriendPullDelete}
              onShareSuccess={onShareSuccess}
              onCommentUpdate={onFriendPullCommentUpdate}
              autoOpenCommentsPollId={autoOpenCommentsPollId}
              potdExpiresAt={potdExpiresAt}
              potdIsExpired={potdIsExpired}
              onLoadMore={onForYouLoadMore}
              isLoadingMore={isForYouLoadingMore}
            />
          </View>
        );
      case 'Friends':
        return (
          <View style={{ width: SCREEN_WIDTH }}>
            <FriendsSection
              friendPulls={friendPulls || []}
              isLoading={isLoading}
              isRefreshing={isRefreshing}
              onRefresh={onRefresh}
              initialIndex={friendsIndex}
              onIndexChange={onFriendsIndexChange}
              onOptionSelect={onFriendPullOptionSelect}
              onToggleFavorite={onFriendPullToggleFavorite}
              onToggleLike={onFriendPullToggleLike}
              onShare={onFriendPullShare}
              onMenu={onFriendPullMenu}
              onPress={onFriendPullPress}
              onFindFriendsPress={onFindFriendsPress}
              onForwardToGroup={onFriendPullForwardToGroup}
              onNotInterested={onFriendPullNotInterested}
              onBlockUser={onFriendPullBlockUser}
              onUnblockUser={onFriendPullUnblockUser}
              onReport={onFriendPullReport}
              onAvatarPress={onFriendPullAvatarPress}
              onCopyLink={onFriendPullCopyLink}
              onShareTo={onFriendPullShareTo}
              onWhatsApp={onFriendPullWhatsApp}
              onInstagram={onFriendPullInstagram}
              onCopy={onFriendPullCopy}
              onDeletePull={onFriendPullDelete}
              onShareSuccess={onShareSuccess}
              onCommentUpdate={onFriendPullCommentUpdate}
              onLoadMore={onFriendsLoadMore}
              isLoadingMore={isFriendsLoadingMore}
            />
          </View>
        );
      default:
        return null;
    }
  }, [
    pinnedMessages,
    conversations,
    messageSearchQuery,
    onMessageSearchChange,
    onMessagePlusPress,
    onConversationPress,
    onPinnedPress,
    onConversationLongPress,
    isConversationsLoading,
    forYouPulls,
    isLoading,
    forYouIndex,
    onForYouIndexChange,
    onFriendPullOptionSelect,
    onFriendPullToggleFavorite,
    onFriendPullToggleLike,
    onFriendPullShare,
    onFriendPullMenu,
    onFriendPullPress,
    onFriendPullForwardToGroup,
    onFriendPullNotInterested,
    onFriendPullBlockUser,
    onFriendPullUnblockUser,
    onFriendPullReport,
    onFriendPullAvatarPress,
    onFriendPullCopyLink,
    onFriendPullShareTo,
    onFriendPullWhatsApp,
    onFriendPullInstagram,
    onFriendPullCopy,
    onFriendPullDelete,
    onShareSuccess,
    friendPulls,
    friendsIndex,
    onFriendsIndexChange,
    onFindFriendsPress,
    onForYouLoadMore,
    onFriendsLoadMore,
    isForYouLoadingMore,
    isFriendsLoadingMore,
  ]);

  const initialIdx = useMemo(() => {
    const idx = TABS.indexOf(activeTab as any);
    return idx === -1 ? 1 : idx;
  }, []); // Only on mount

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#0E2A42', '#0E1928', '#0E1015']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        locations={[0, 0.5, 1]}
        style={styles.headerGradient}
      >
        <View style={styles.statusBarSpacer} />
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
            <Image source={MENU_ICON} style={styles.menuIcon} />
          </TouchableOpacity>

          <View style={styles.tabsContainer}>
            <TouchableOpacity
              style={styles.tab}
              onPress={() => {
                onTabChange('Message');
              }}
            >
                <Text style={[
                  styles.tabText,
                  activeTab === 'Message' && styles.tabTextActive
                ]} allowFontScaling={false}>
                  Message
                </Text>
                {unreadMessagesCount > 0 && (
                  <View style={styles.messageBadgeContainer}>
                    <Text style={styles.messageBadgeText}>
                      {unreadMessagesCount > 99 ? '99+' : unreadMessagesCount}
                    </Text>
                  </View>
                )}
              {activeTab === 'Message' && <View style={styles.activeIndicator} />}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === 'ForYou' && styles.tabActive]}
              onPress={() => onTabChange('ForYou')}
            >
              <Text style={[
                styles.tabText,
                activeTab === 'ForYou' && styles.tabTextActive
              ]} allowFontScaling={false}>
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
              ]} allowFontScaling={false}>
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

      <View style={styles.headerBorder} />

      <FlatList
        ref={flatListRef}
        data={TABS as any}
        renderItem={renderSection}
        keyExtractor={(item) => item}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        onScrollToIndexFailed={(info) => {
          console.log('Scroll to index failed:', info);
          flatListRef.current?.scrollToOffset({ offset: SCREEN_WIDTH * info.index, animated: false });
        }}
        initialScrollIndex={initialIdx}
        getItemLayout={(_, index) => ({
          length: SCREEN_WIDTH,
          offset: SCREEN_WIDTH * index,
          index,
        })}
        removeClippedSubviews={Platform.OS === 'android'}
      />
    </View>
  );
};


export default FeedView;
