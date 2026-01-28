import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { formatDate } from '../utils/date';
import type { Booking, Service } from '../types';

interface LocationState {
  booking: Booking;
  service: Service;
}

export default function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState | null;

  if (!state) {
    return <Navigate to="/" replace />;
  }

  const { booking, service } = state;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 成功图标 */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">预约成功</h1>
        <p className="text-gray-500">我们已收到您的预约，请准时到店</p>

        {/* 预约详情卡片 */}
        <div className="w-full max-w-md mt-8 bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-primary-600 text-white px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{service.icon}</span>
              <div>
                <h3 className="font-semibold">{service.name}</h3>
                <p className="text-white/80 text-sm">¥{service.price}</p>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">预约时间</span>
              <span className="text-gray-900 font-medium">
                {formatDate(booking.date)} {booking.time}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">客户姓名</span>
              <span className="text-gray-900">{booking.customerName}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">联系电话</span>
              <span className="text-gray-900">{booking.phone}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-500">车牌号</span>
              <span className="text-gray-900 font-medium">{booking.licensePlate}</span>
            </div>
            {booking.note && (
              <div className="flex justify-between py-2">
                <span className="text-gray-500">备注</span>
                <span className="text-gray-900">{booking.note}</span>
              </div>
            )}
          </div>
        </div>

        {/* 温馨提示 */}
        <div className="w-full max-w-md mt-4 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <p className="text-yellow-800 text-sm">
            <span className="font-medium">温馨提示：</span>
            请提前10分钟到店，如需取消预约请提前联系我们。
          </p>
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="px-4 py-4 pb-safe">
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    </div>
  );
}
