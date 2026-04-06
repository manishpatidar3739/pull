import { Platform } from 'react-native';

export type NotificationType = 'like' | 'comment' | 'mention' | 'share' | 'follow' | 'favorite' | 'friend_request' | 'poll_activity' | string;

export interface AnonymizedContent {
  title: string;
  message: string;
}

/**
 * Anonymizes notification content based on type.
 * Ensures natural phrasing like "A user liked your Pull".
 */
export function getAnonymizedContent(
  type: NotificationType,
  rawTitle: string,
  rawMessage: string,
  username?: string
): AnonymizedContent {
  // Comments always show real name
  if (type === 'comment') {
    return { title: rawTitle, message: rawMessage };
  }

  let title = rawTitle;
  let message = rawMessage;

  // Anonymize the title if it starts with a username
  // For background notifications, the title often has "manish01 Liked your..."
  const cleanTitle = (t: string) => {
    if (!t) return 'New Notification';
    // If it starts with "New " or "A user ", it's already anonymized/generic
    if (t.startsWith('New ') || t.startsWith('A user ')) return t;
    // Replace leading username with "A user"
    return t.replace(/^[^\s]+/, 'A user');
  };

  const cleanMessage = (m: string, t: NotificationType) => {
    if (!m) return '';
    
    // Type-specific natural phrasing
    switch (t) {
      case 'like':
        if (m.toLowerCase().includes('voted')) return 'A user voted on your Pull';
        return 'A user liked your Pull';
      case 'follow':
      case 'friend_follow':
      case 'friend_request':
        return 'A user started following you';
      case 'share':
        return 'A user shared your Pull';
      case 'favorite':
        return 'A user favorited your Pull';
      case 'mention':
        return 'A user mentioned you';
      default:
        // Fallback: replace first word with "A user"
        return m.replace(/^[^\s]+/, 'A user');
    }
  };

  title = cleanTitle(rawTitle);
  message = cleanMessage(rawMessage, type);

  // Consistency check for titles to avoid "A user Follower"
  if (type === 'follow' || type === 'friend_request') title = 'New Follower';
  if (type === 'like') title = 'New Like on your Pull';
  if (type === 'share') title = 'New Share';
  if (type === 'favorite') title = 'Favorite Poll';

  return { title, message };
}
