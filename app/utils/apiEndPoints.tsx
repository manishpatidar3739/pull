export default {
  // Authentication
  USER_SIGNIN: 'users/auth/login/',
  USER_SIGNUP: 'users/auth/register/send-otp/',
  USER_VERIFY: 'users/auth/register/verify-otp/',
  USER_REGISTER: 'users/auth/register/',
  FORGOT_PASSWORD: 'users/auth/forgot-password/',
  CHANGE_PASSWORD_VERIFY: 'users/change-password/verify/',
  VERIFY_FORGOT_PASSWORD: 'users/auth/reset-password/',
  VERIFY_RESET_PASSWORD_OTP: 'users/auth/reset-password/verify-otp/',
  CHANGE_PASSWORD: 'users/change-password/',

  USER_PROFILE: 'users/profile/',
  TOGGLE_GHOST_MODE: 'users/profile/ghost-mode/',
  USER_POLLS: 'users/', // Complete with user_id/polls/
  OTHER_USER_PROFILE: (user_id: string | number) => `users/${user_id}/profile-with-polls/`,
  USER_SOCIAL_LOGIN: 'users/auth/social-login/',
  USER_LOGOUT: 'users/auth/logout/',
  USER_APPLE_LOGIN: 'users/auth/apple/login/',
  USER_GOOGLE_CALLBACK: 'users/auth/google/login/',
  USER_BLOCK: (user_id: string | number) => `users/${user_id}/block/`,
  USER_UNBLOCK: (user_id: string | number) => `users/${user_id}/unblock/`,
  BLOCKED_USERS_LIST: 'users/blocked/',

  // Polls
  POLLS_LIST: 'polls/', // GET for list, POST for create
  CREATE_POLL: 'polls/create/',
  POLL_DETAILS: (poll_id: string | number) => `polls/${poll_id}/`,
  POLL_EDIT: (poll_id: string | number) => `polls/${poll_id}/edit/`,
  POLL_DELETE: (poll_id: string | number) => `polls/${poll_id}/delete/`,
  POLL_VOTE: (poll_id: string | number) => `polls/${poll_id}/vote/`,
  POLL_CATEGORIES: 'polls/categories/',
  POLL_BY_CATEGORY: (category_id: string | number) => `polls/categories/${category_id}/polls/`,
  POLL_FAVORITE: (poll_id: string | number) => `polls/${poll_id}/favorite/`,
  POLL_LIKE: (poll_id: string | number) => `polls/${poll_id}/like/`,
  POLL_ENGAGEMENT_START: (poll_id: string | number) => `polls/${poll_id}/engagement/start/`,
  POLL_ENGAGEMENT_END: (engagement_id: string | number) => `polls/engagement/${engagement_id}/end/`,
  POLL_REPORT: (poll_id: string | number) => `polls/${poll_id}/report/`,
  POLL_NOT_INTERESTED: (poll_id: string | number) => `polls/${poll_id}/not-interested/`,

  // Comments
  POLL_COMMENTS: (poll_id: string | number) => `polls/${poll_id}/comments/`,
  CREATE_COMMENT: (poll_id: string | number) => `polls/${poll_id}/comments/create/`,
  COMMENT_DETAILS: (comment_id: string | number) => `polls/comments/${comment_id}/`,
  COMMENT_DELETE: (comment_id: string | number) => `polls/comments/${comment_id}/`,
  COMMENT_REPORT: (comment_id: string | number) => `polls/comments/${comment_id}/report/`,
  COMMENT_LIKE: (comment_id: string | number) => `polls/comments/${comment_id}/like/`,
  COMMENT_REPLY: (comment_id: string | number) => `polls/comments/${comment_id}/reply/`,

  // Other Poll Features
  POLL_OF_THE_DAY: 'polls/get-poll-of-the-day/',
  POLL_OF_THE_DAY_HISTORY: 'polls/poll-of-the-day-history/',
  TRENDING_POLLS: 'polls/trends/',
  FAVORITE_POLLS: 'polls/likes/',
  POLL_ANALYTICS: 'polls/analytics/overview/',
  POLL_ANALYTICS_DETAILS: 'polls/analytics/poll/', // Complete with {poll_id}/
  USERS_LIST: 'users/users/',
  FOLLOW_USER: (user_id: string | number) => `users/${user_id}/follow/`,
  UNFOLLOW_USER: (user_id: string | number) => `users/${user_id}/unfollow/`,
  FOLLOW_TOGGLE: 'users/profile/follow-toggle/',
  USER_FOLLOWERS: (user_id: string | number) => `users/users/${user_id}/followers/`,
  USER_FOLLOWING: (user_id: string | number) => `users/users/${user_id}/following/`,
  FRIEND_POLLS: 'polls/friend-polls/',
  FRIENDS_LIST: 'users/friends/',
  FRIENDS_LIST_FOR_GROUP: (user_id: string | number) => `users/users/${user_id}/friends-list/`,
  REPORT_ISSUE: 'users/report-issue/',
  REPORT_USER: 'users/report-user/',
  MY_STATS: 'users/me/stats/',
  POLL_FILTERS: 'polls/poll-filters/',

  // Sharing
  SHARE_PROFILE: 'users/profile/share/',
  SHARE_POLL: 'polls/share/',

  // Account Management
  DELETE_ACCOUNT: 'users/account/delete/',

  // Notifications
  NOTIFICATION_SETTINGS_TOGGLE: 'notifications/settings/toggle/',
  NOTIFICATION_SETTINGS: 'notifications/settings/toggle/',
  NOTIFICATIONS_LIST: 'notifications/',
  MARK_NOTIFICATION_READ: (id?: string | number) => id ? `notifications/${id}/read/` : 'notifications/read-all/',
  CLEAR_ALL_NOTIFICATIONS: 'notifications/clear-all/',

  // Red alert counts for tabs
  USER_ME_IS: 'users/me/',

  // Messaging
  SOCKET_BASE_URL: 'wss://api.pullapp.net/ws/chat/',
  GET_ROOM_MESSAGES: (room_type: string, room_id: string | number, page?: number) => `chat/${room_type}/${room_id}/messages/${page ? `?page=${page}` : ''}`,
  GET_ROOM_ONLINE_USERS: (room_type: string, room_id: string | number) => `chat/${room_type}/${room_id}/online/`,

  COMMUNITIES_LIST: 'chat/communities/',
  COMMUNITY_DETAILS: (community_id: string | number) => `chat/communities/${community_id}/`,
  COMMUNITY_JOIN: (community_id: string | number) => `chat/communities/${community_id}/join/`,
  COMMUNITY_LEAVE: (community_id: string | number) => `chat/communities/${community_id}/leave/`,
  COMMUNITY_CREATE: 'chat/communities/create/',
  COMMUNITY_MEMBERS_ADD: (community_id: string | number) => `chat/communities/${community_id}/members/add/`,
  // action: 'promote' | 'demote' | 'mute' | 'unmute' | 'kick' | 'assign_creator'
  COMMUNITY_MEMBER_ACTION: (community_id: string | number, user_id: string | number, action: string) => `chat/communities/${community_id}/members/${user_id}/${action}/`,

  DIRECT_CHATS_LIST: 'chat/direct/',
  DIRECT_CHAT_CREATE: (user_id: string | number) => `chat/direct/${user_id}/create`,

  GROUPS_LIST: 'chat/groups/',
  GROUP_DETAILS: (group_id: string | number) => `chat/groups/${group_id}/`,
  GROUP_JOIN_CANCEL: (group_id: string | number) => `chat/groups/${group_id}/join/`,
  GROUP_LEAVE: (group_id: string | number) => `chat/groups/${group_id}/leave/`,
  GROUP_CREATE: 'chat/groups/create/',
  GROUP_MEMBERS_ADD: (group_id: string | number) => `chat/groups/${group_id}/members/add/`,
  // action: 'promote' | 'demote' | 'mute' | 'unmute' | 'kick'
  GROUP_MEMBER_ACTION: (group_id: string | number, user_id: string | number, action: string) => `chat/groups/${group_id}/members/${user_id}/${action}/`,
  GROUP_CHAT_CLEAR: (group_id: string | number) => `chat/group/${group_id}/clear/`,
  ROOM_MUTE_TOGGLE: (room_type: string, room_id: string | number) => `chat/${room_type}/${room_id}/mute/`,
  CHAT_MEDIA_UPLOAD: (room_type: string, room_id: string | number) => `chat/${room_type}/${room_id}/upload/`,
  PINNED_CHATS_LIST: 'chat/pinned/',
  CHAT_PIN_TOGGLE: (chat_id: string | number) => `chat/direct/${chat_id}/pin/`,
  GROUP_PIN_TOGGLE: (group_id: string | number) => `chat/group/${group_id}/pin/`,
  COMMUNITY_PIN_TOGGLE: (community_id: string | number) => `chat/community/${community_id}/pin/`,
  DIRECT_CHAT_CLEAR: (chat_id: string | number) => `chat/direct/${chat_id}/clear/`,
  MESSAGE_PIN: (message_id: string | number) => `chat/messages/${message_id}/pin/`,
  CHAT_MESSAGES_DELETE: 'chat/messages/delete/',
  MARK_MESSAGES_READ: 'chat/messages/mark-read/',

  // Mark the "Messages" tab as visited/read
  CHAT_MESSAGES_TAB_VISIT: 'chat/messages-tab-visit/',
  CHAT_SHARE_POLL: 'chat/share/poll/',
  CHAT_SHARE_PROFILE: 'chat/share/profile/',
  RATE_APP: 'users/rate-app/',
};
