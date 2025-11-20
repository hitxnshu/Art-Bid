import React from 'react';
import { useNotification } from '../../../contexts/NotificationContext';
import styles from './NotificationToast.module.css';

const NotificationToast = () => {
  const { notifications, removeNotification } = useNotification();

  return (
    <div className={styles.container}>
      {notifications.map(notification => (
        <div
          key={notification.id}
          className={`${styles.toast} ${styles[notification.type]}`}
        >
          <div className={styles.content}>
            <i className={`fas ${getIcon(notification.type)}`}></i>
            <span>{notification.message}</span>
          </div>
          <button
            onClick={() => removeNotification(notification.id)}
            className={styles.closeBtn}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

const getIcon = (type) => {
  switch (type) {
    case 'success': return 'fa-check-circle';
    case 'error': return 'fa-exclamation-circle';
    case 'warning': return 'fa-exclamation-triangle';
    default: return 'fa-info-circle';
  }
};

export default NotificationToast;