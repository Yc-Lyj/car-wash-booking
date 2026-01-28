import type { Booking, Service } from '../types';

const BOOKINGS_KEY = 'car_wash_bookings';
const SERVICES_KEY = 'car_wash_services';

// 默认服务列表
export const defaultServices: Service[] = [
  {
    id: '1',
    name: '普通洗车',
    description: '外部清洗 + 内部吸尘',
    price: 30,
    duration: 30,
    icon: '🚿',
  },
  {
    id: '2',
    name: '精细洗车',
    description: '全车精洗 + 内饰清洁 + 轮毂清洗',
    price: 60,
    duration: 45,
    icon: '✨',
  },
  {
    id: '3',
    name: '打蜡护理',
    description: '精洗 + 全车打蜡 + 轮胎上光',
    price: 120,
    duration: 90,
    icon: '💎',
  },
  {
    id: '4',
    name: '内饰深度清洁',
    description: '座椅清洗 + 顶棚清洗 + 除味杀菌',
    price: 200,
    duration: 120,
    icon: '🧹',
  },
  {
    id: '5',
    name: '全车镀晶',
    description: '漆面修复 + 纳米镀晶 + 长效保护',
    price: 800,
    duration: 240,
    icon: '🔮',
  },
];

// 获取所有预约
export function getBookings(): Booking[] {
  const data = localStorage.getItem(BOOKINGS_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// 保存预约
export function saveBooking(booking: Booking): void {
  const bookings = getBookings();
  bookings.push(booking);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}

// 更新预约状态
export function updateBookingStatus(bookingId: string, status: Booking['status']): void {
  const bookings = getBookings();
  const index = bookings.findIndex(b => b.id === bookingId);
  if (index !== -1) {
    bookings[index].status = status;
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  }
}

// 删除预约
export function deleteBooking(bookingId: string): void {
  const bookings = getBookings();
  const filtered = bookings.filter(b => b.id !== bookingId);
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(filtered));
}

// 获取服务列表
export function getServices(): Service[] {
  const data = localStorage.getItem(SERVICES_KEY);
  if (!data) {
    // 初始化默认服务
    localStorage.setItem(SERVICES_KEY, JSON.stringify(defaultServices));
    return defaultServices;
  }
  try {
    return JSON.parse(data);
  } catch {
    return defaultServices;
  }
}

// 生成唯一ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 获取某天已预约的时间段
export function getBookedSlots(date: string): string[] {
  const bookings = getBookings();
  return bookings
    .filter(b => b.date === date && b.status !== 'cancelled')
    .map(b => b.time);
}
