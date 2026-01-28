// 检查浏览器是否支持通知
export function isNotificationSupported(): boolean {
  return 'Notification' in window;
}

// 请求通知权限
export async function requestNotificationPermission(): Promise<boolean> {
  if (!isNotificationSupported()) {
    console.log('此浏览器不支持通知');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
}

// 发送通知
export function sendNotification(title: string, options?: NotificationOptions): void {
  if (!isNotificationSupported()) return;

  if (Notification.permission === 'granted') {
    const notification = new Notification(title, {
      icon: '/car-icon.svg',
      badge: '/car-icon.svg',
      ...options,
    });

    // 点击通知时聚焦到页面
    notification.onclick = () => {
      window.focus();
      notification.close();
    };

    // 5秒后自动关闭
    setTimeout(() => notification.close(), 5000);
  }
}

// 发送新预约通知
export function notifyNewBooking(customerName: string, serviceName: string, date: string, time: string): void {
  sendNotification('新预约提醒 🚗', {
    body: `${customerName} 预约了 ${serviceName}\n时间: ${date} ${time}`,
    tag: 'new-booking',
    requireInteraction: true,
  });
}

// 播放提示音
export function playNotificationSound(): void {
  // 创建一个简单的提示音
  const audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 800;
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}
