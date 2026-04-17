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
  const genericSubject = 'A new user';
  const realSubject = username || 'A user';

  // Define which types must be anonymous
  const anonymousTypes = ['like', 'favorite', 'share', 'poll_activity'];
  const subject = anonymousTypes.includes(type) ? genericSubject : realSubject;

  // Specific handling for comments to match: "[username] has commented on your pull..."
  if (type === 'comment') {
    return {
      title: 'New Comment',
      message: `${realSubject} has commented on your pull...`
    };
  }

  let title = rawTitle;
  let message = rawMessage;

  const cleanMessage = (m: string, t: NotificationType) => {
    if (!m) return '';

    // Type-specific natural phrasing based on Trello requirements
    switch (t) {
      case 'like':
      case 'poll_activity':
        if (m.toLowerCase().includes('voted')) {
          return `${genericSubject} has voted on your pull...`;
        }
        return `${genericSubject} has liked your pull...`;
      case 'favorite':
        return `${genericSubject} has favorite your pull...`;
      case 'share':
        return `${genericSubject} has sent your pull...`;
      case 'new_poll':
      case 'new_polls':
        return `${realSubject} has posted the pull...`;
      case 'follow':
      case 'friend_follow':
      case 'friend_request':
        if (m.toLowerCase().includes('started following')) return `${realSubject} started following you`;
        return `${realSubject} started following you`;
      case 'mention':
        return `${realSubject} mentioned you`;
      default:
        // For other types, use the subject and original message if it's already generic
        if (m.startsWith('A user') || m.startsWith('A new user')) return m;
        // If message already contains the username, we might not want to prefix it
        if (username && m.includes(username)) return m;
        return m;
    }
  };

  message = cleanMessage(rawMessage, type);

  // Consistency check for titles
  if (type === 'follow' || type === 'friend_request') title = 'New Follower';
  if (type === 'like') title = 'New Like on your Pull';
  if (type === 'share') title = 'New Share';
  if (type === 'favorite') title = 'Favorite Poll';
  if (type === 'comment') title = 'New Comment';
  if (type === 'poll_activity') title = 'New Vote on your Pull';
  if (type === 'potd' || type === 'pull_of_the_day') title = 'Pull of the Day';

  return { title, message };
}
