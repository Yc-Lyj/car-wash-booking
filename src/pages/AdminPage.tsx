import { useEffect, useState, useCallback } from 'react';
import Header from '../components/Header';
import { getBookings, updateBookingStatus, deleteBooking } from '../utils/storage';
import { formatDate } from '../utils/date';
import { requestNotificationPermission, notifyNewBooking, playNotificationSound } from '../utils/notification';
import type { Booking, BookingStatus } from '../types';

const statusConfig: Record<BookingStatus, { label: string; color: string; bg: string }> = {
  pending: { label: '待确认', color: 'text-yellow-700', bg: 'bg-yellow-100' },
  confirmed: { label: '已确认', color: 'text-blue-700', bg: 'bg-blue-100' },
  completed: { label: '已完成', color: 'text-green-700', bg: 'bg-green-100' },
  cancelled: { label: '已取消', color: 'text-gray-500', bg: 'bg-gray-100' },
};

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<BookingStatus | 'all'>('all');
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  // 加载预约列表
  const loadBookings = useCallback(() => {
    const allBookings = getBookings();
    // 按创建时间倒序排列
    allBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    setBookings(allBookings);
  }, []);

  useEffect(() => {
    loadBookings();

    // 检查通知权限状态
    if ('Notification' in window) {
      setNotificationEnabled(Notification.permission === 'granted');
    }

    // 监听新预约事件
    const handleNewBooking = (event: CustomEvent<Booking>) => {
      loadBookings();
      const booking = event.detail;

      // 发送通知
      if (notificationEnabled) {
        notifyNewBooking(booking.customerName, booking.serviceName, booking.date, booking.time);
        playNotificationSound();
      }
    };

    window.addEventListener('newBooking', handleNewBooking as EventListener);

    // 轮询检查新预约（用于跨标签页同步）
    const interval = setInterval(() => {
      const currentCount = bookings.length;
      const newBookings = getBookings();
      if (newBookings.length > currentCount) {
        loadBookings();
        const latestBooking = newBookings[newBookings.length - 1];
        if (notificationEnabled) {
          notifyNewBooking(latestBooking.customerName, latestBooking.serviceName, latestBooking.date, latestBooking.time);
          playNotificationSound();
        }
      }
    }, 5000);

    return () => {
      window.removeEventListener('newBooking', handleNewBooking as EventListener);
      clearInterval(interval);
    };
  }, [loadBookings, notificationEnabled, bookings.length]);

  // 启用通知
  const handleEnableNotification = async () => {
    const granted = await requestNotificationPermission();
    setNotificationEnabled(granted);
    if (granted) {
      playNotificationSound();
    }
  };

  // 更新状态
  const handleStatusChange = (bookingId: string, status: BookingStatus) => {
    updateBookingStatus(bookingId, status);
    loadBookings();
  };

  // 删除预约
  const handleDelete = (bookingId: string) => {
    if (confirm('确定要删除这条预约吗？')) {
      deleteBooking(bookingId);
      loadBookings();
    }
  };

  // 过滤预约
  const filteredBookings = filter === 'all' ? bookings : bookings.filter((b) => b.status === filter);

  // 统计数据
  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    today: bookings.filter((b) => b.date === new Date().toISOString().split('T')[0]).length,
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-safe">
      <Header title="预约管理" showBack />

      {/* 通知提醒 */}
      {!notificationEnabled && (
        <div className="mx-4 mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </div>
            <div className="flex-1">
              <h4 className="text-blue-800 font-medium">开启新预约提醒</h4>
              <p className="text-blue-600 text-sm mt-1">开启后，有新预约时将收到通知提醒</p>
            </div>
            <button
              onClick={handleEnableNotification}
              className="flex-shrink-0 px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
            >
              开启
            </button>
          </div>
        </div>
      )}

      {/* 统计卡片 */}
      <div className="px-4 py-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            <div className="text-xs text-gray-500 mt-1">总预约</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-xs text-gray-500 mt-1">待确认</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-primary-600">{stats.today}</div>
            <div className="text-xs text-gray-500 mt-1">今日预约</div>
          </div>
        </div>
      </div>

      {/* 过滤器 */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { key: 'all', label: '全部' },
            { key: 'pending', label: '待确认' },
            { key: 'confirmed', label: '已确认' },
            { key: 'completed', label: '已完成' },
            { key: 'cancelled', label: '已取消' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as BookingStatus | 'all')}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === key
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* 预约列表 */}
      <div className="px-4 pb-4 space-y-3">
        {filteredBookings.length === 0 ? (
          <div className="bg-white rounded-xl p-8 text-center text-gray-500">
            <svg className="w-12 h-12 mx-auto text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            暂无预约记录
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <div key={booking.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-lg font-semibold text-gray-900">{booking.customerName}</span>
                    <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${statusConfig[booking.status].bg} ${statusConfig[booking.status].color}`}>
                      {statusConfig[booking.status].label}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {booking.phone}
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    {booking.licensePlate}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-primary-600 font-medium">{booking.serviceName}</span>
                      <span className="text-gray-400 mx-2">|</span>
                      <span className="text-gray-600">{formatDate(booking.date)} {booking.time}</span>
                    </div>
                  </div>
                  {booking.note && (
                    <p className="text-gray-500 text-sm mt-2 bg-gray-50 rounded px-2 py-1">
                      备注: {booking.note}
                    </p>
                  )}
                </div>

                {/* 操作按钮 */}
                {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                  <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                    {booking.status === 'pending' && (
                      <button
                        onClick={() => handleStatusChange(booking.id, 'confirmed')}
                        className="flex-1 py-2 bg-blue-50 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                      >
                        确认预约
                      </button>
                    )}
                    {booking.status === 'confirmed' && (
                      <button
                        onClick={() => handleStatusChange(booking.id, 'completed')}
                        className="flex-1 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors"
                      >
                        完成服务
                      </button>
                    )}
                    <button
                      onClick={() => handleStatusChange(booking.id, 'cancelled')}
                      className="flex-1 py-2 bg-gray-50 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                    >
                      取消预约
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
