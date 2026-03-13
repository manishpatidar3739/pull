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
  onUnblockUser?: (item: PollCardItem) => void;
  onReport?: (item: PollCardItem, category: string) => void;
  onAvatarPress?: (item: PollCardItem) => void;
  onCopyLink?: () => void;
  onShareTo?: () => void;
  onWhatsApp?: () => void;
  onInstagram?: () => void;
  onCopy?: () => void;
  onToggleLike?: (pullId: string) => void;
  isLoading?: boolean;
  isRefreshing?: boolean;
  onRefresh?: () => void;
  autoOpenCommentsPollId?: string;
  onDeletePull?: (pullId: string) => void;
  onShareSuccess?: () => void;
  potdExpiresAt?: string | null;
  potdIsExpired?: boolean;
}

function ForYouSection({
  pulls,
  initialIndex = 0,
  onIndexChange,
  onOptionSelect,
  onToggleFavorite,
  onToggleLike,
  onShare,
  onMenu,
  onPress,
  onForwardToGroup,
  onNotInterested,
  onBlockUser,
  onUnblockUser,
  onReport,
  onAvatarPress,
  onCopyLink,
  onShareTo,
  onWhatsApp,
  onInstagram,
  onCopy,
  isLoading = false,
  isRefreshing = false,
  onRefresh,
  autoOpenCommentsPollId,
  onDeletePull,
  onShareSuccess,
  potdExpiresAt,
  potdIsExpired,
}: ForYouSectionProps) {
  return (
    <ReelsFeed
      pulls={pulls}
      isLoading={isLoading}
      isRefreshing={isRefreshing}
      onRefresh={onRefresh}
      initialIndex={initialIndex}
      onIndexChange={onIndexChange}
      onOptionSelect={onOptionSelect}
      onToggleFavorite={onToggleFavorite}
      onToggleLike={onToggleLike}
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
      autoOpenCommentsPollId={autoOpenCommentsPollId}
      onDeletePull={onDeletePull}
      onShareSuccess={onShareSuccess}
      potdExpiresAt={potdExpiresAt}
      potdIsExpired={potdIsExpired}
    />
  );
}

export default ForYouSection;

