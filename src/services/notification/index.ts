export type {
  Notification,
  NotificationType,
  NotificationPayload,
  NotificationPayloadMap,
  NavigationTarget,
  ResolveResult,
  TargetStatus,
} from './types';

export {
  resolveNotification,
  navigateFromNotification,
  getNotificationMeta,
} from './routeResolver';

export { notificationService } from './notificationService';
