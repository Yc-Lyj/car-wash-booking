import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import Header from '../components/Header';
import DatePicker from '../components/DatePicker';
import TimePicker from '../components/TimePicker';
import BookingForm from '../components/BookingForm';
import { getServices, getBookedSlots, saveBooking, generateId } from '../utils/storage';
import { generateTimeSlots } from '../utils/date';
import type { Service, Booking } from '../types';

export default function BookingPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();
  const [service, setService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedTime, setSelectedTime] = useState('');

  useEffect(() => {
    const services = getServices();
    const found = services.find((s) => s.id === serviceId);
    if (found) {
      setService(found);
    } else {
      navigate('/');
    }
  }, [serviceId, navigate]);

  // 获取已预约的时间段
  const bookedSlots = useMemo(() => {
    return getBookedSlots(selectedDate);
  }, [selectedDate]);

  // 生成可用时间段
  const timeSlots = useMemo(() => {
    return generateTimeSlots('09:00', '18:00', 30, bookedSlots, selectedDate);
  }, [bookedSlots, selectedDate]);

  // 日期变化时重置时间选择
  const handleDateChange = (date: string) => {
    setSelectedDate(date);
    setSelectedTime('');
  };

  // 提交预约
  const handleSubmit = (formData: { customerName: string; phone: string; licensePlate: string; note: string }) => {
    if (!service || !selectedTime) return;

    const booking: Booking = {
      id: generateId(),
      customerName: formData.customerName,
      phone: formData.phone,
      licensePlate: formData.licensePlate,
      serviceId: service.id,
      serviceName: service.name,
      date: selectedDate,
      time: selectedTime,
      status: 'pending',
      createdAt: new Date().toISOString(),
      note: formData.note || undefined,
    };

    saveBooking(booking);

    // 触发自定义事件，通知管理页面有新预约
    window.dispatchEvent(new CustomEvent('newBooking', { detail: booking }));

    // 跳转到成功页面
    navigate('/success', {
      state: {
        booking,
        service,
      },
    });
  };

  if (!service) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-safe">
      <Header title="预约服务" showBack />

      {/* 服务信息 */}
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center text-2xl">
            {service.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">{service.name}</h2>
            <p className="text-sm text-gray-500">{service.description}</p>
          </div>
          <div className="text-right">
            <span className="text-primary-600 font-bold text-xl">¥{service.price}</span>
            <p className="text-xs text-gray-400">约{service.duration}分钟</p>
          </div>
        </div>
      </div>

      {/* 预约表单 */}
      <div className="px-4 py-4 space-y-4">
        <DatePicker selectedDate={selectedDate} onSelect={handleDateChange} />
        <TimePicker slots={timeSlots} selectedTime={selectedTime} onSelect={setSelectedTime} />
        <BookingForm onSubmit={handleSubmit} disabled={!selectedTime} />
      </div>
    </div>
  );
}
