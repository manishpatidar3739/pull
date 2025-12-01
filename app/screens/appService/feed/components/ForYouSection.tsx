import React from 'react';
import { View, Text, Image } from 'react-native';
import { verticalScale } from '../../../../utils/scale';
import { PULL_OF_THE_DAY_ICON, FRAME_ICON } from '../../../../theme/constantImages';
import { styles } from './styles';
import PollCard, { PollCardItem } from './PollCard';
import { Comment } from './CommentsModal';

interface ForYouSectionProps {
  pulls: PollCardItem[];
  onOptionSelect?: (pullId: string, optionId: string) => void;
  onToggleFavorite?: (pullId: string) => void;
  onShare?: (item: PollCardItem) => void;
  onMenu?: (item: PollCardItem) => void;
  onPress?: (item: PollCardItem) => void;
  onForwardToGroup?: (item: PollCardItem) => void;
  onNotInterested?: (item: PollCardItem) => void;
  onBlockUser?: (item: PollCardItem) => void;
  onReport?: (item: PollCardItem, category: string) => void;
  onAvatarPress?: (item: PollCardItem) => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  comments?: Comment[];
  onSendComment?: (text: string) => void;
  onReply?: (commentId: string, text: string) => void;
  onLike?: (commentId: string) => void;
}

const ForYouSection: React.FC<ForYouSectionProps> = ({
  pulls,
  onOptionSelect,
  onToggleFavorite,
  onShare,
  onMenu,
  onPress,
  onForwardToGroup,
  onNotInterested,
  onBlockUser,
  onReport,
  onAvatarPress,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  comments = [],
  onSendComment,
  onReply,
  onLike,
}) => {
  if (!pulls || !Array.isArray(pulls) || pulls.length === 0) {
    return (
      <View style={styles.emptyState}>
        <Text style={styles.emptyStateText}>Feed content will appear here</Text>
      </View>
    );
  }

  return (
    <>
      <View style={{paddingHorizontal:verticalScale(16),paddingTop:verticalScale(30)}}>
        {/* Pull of the Day Header */}
        <View style={styles.pullOfTheDayHeader}>
          <Image source={PULL_OF_THE_DAY_ICON} style={styles.pullOfTheDayImage} resizeMode="contain" />
          <Image source={FRAME_ICON} style={styles.frameImage} />
          <Text style={styles.timeLeftText}>
            TIME LEFT: <Text style={[styles.timeLeftText,{fontSize:verticalScale(17),fontWeight:'800'}]}>12:34</Text>
          </Text>
        </View>
        
        {/* For You Pulls */}
        {(pulls || []).map((item) => (
          <View key={item.id} style={{paddingTop:verticalScale(20)}}>
            <PollCard
              item={item}
              onOptionSelect={onOptionSelect}
              onToggleFavorite={onToggleFavorite}
              onShare={onShare}
              onMenu={onMenu}
              onPress={onPress}
              onForwardToGroup={onForwardToGroup}
              onNotInterested={onNotInterested}
              onBlockUser={onBlockUser}
              onReport={onReport}
              onAvatarPress={onAvatarPress}
              onCopyLink={onCopyLink}
              onShareTo={onShareTo}
              onWhatsApp={onWhatsApp}
              onInstagram={onInstagram}
              onCopy={onCopy}
              comments={comments}
              onSendComment={onSendComment}
              onReply={onReply}
              onLike={onLike}
            />
          </View>
        ))}
      </View>
    </>
  );
};

export default ForYouSection;

