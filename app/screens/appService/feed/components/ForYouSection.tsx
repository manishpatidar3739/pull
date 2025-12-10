import React, { memo } from 'react';
import ReelsFeed from './ReelsFeed';
import { PollCardItem } from './PollCard';
import { Comment } from './CommentsModal';

interface ForYouSectionProps {
  pulls: PollCardItem[];
  initialIndex?: number;
  onIndexChange?: (index: number) => void;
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
  initialIndex = 0,
  onIndexChange,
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
  return (
    <ReelsFeed
      pulls={pulls}
      initialIndex={initialIndex}
      onIndexChange={onIndexChange}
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
  );
};

export default memo(ForYouSection);

