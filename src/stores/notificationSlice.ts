import type { StateCreator } from "zustand";

type Notification = {
  id: string;
  title?: string;
  text: string;
  error?: boolean;
  show: boolean;
};

export type NotificationSliceType = {
  notifications: Notification[];
  addNotification: (
    payload: Omit<Notification, "show" | "id">
  ) => Notification["id"];
  showNotification: (
    payload: Omit<Notification, "show" | "id">,
    timeout: number
  ) => void;
  hideNotification: (id: Notification["id"]) => void;
  removeNotification: (id: Notification["id"]) => void;
};

export const createNotificationSlice: StateCreator<NotificationSliceType> = (
  set,
  get
) => ({
  notifications: [],
  addNotification: (payload) => {
    const notificationId = crypto.randomUUID();
    set((state) => ({
      notifications: [
        ...state.notifications,
        { id: notificationId, ...payload, show: false },
      ],
    }));
    return notificationId;
  },
  showNotification: (payload, timeout) => {
    const notificationId = get().addNotification(payload);
    setTimeout(() => {
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === notificationId ? { ...n, show: true } : n
        ),
      }));
    }, 10);
    setTimeout(() => {
      get().hideNotification(notificationId);
    }, timeout);
  },
  hideNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, show: false } : n
      ),
    }));
    setTimeout(() => get().removeNotification(id), 1000);
  },
  removeNotification: (id) => {
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    }));
  },
});
