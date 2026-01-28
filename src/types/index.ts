// 服务类型
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // 服务时长（分钟）
  icon: string;
}

// 预约信息
export interface Booking {
  id: string;
  customerName: string;
  phone: string;
  licensePlate: string; // 车牌号
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: BookingStatus;
  createdAt: string;
  note?: string; // 备注
}

// 预约状态
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

// 时间段
export interface TimeSlot {
  time: string;
  available: boolean;
}

// 营业时间配置
export interface BusinessHours {
  openTime: string; // HH:mm
  closeTime: string; // HH:mm
  slotDuration: number; // 每个时间段的分钟数
}
