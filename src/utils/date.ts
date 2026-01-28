import { format, addDays, parse, isBefore, setHours, setMinutes } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import type { TimeSlot } from '../types';

// 获取未来N天的日期列表
export function getNextDays(days: number): { date: string; label: string; weekday: string }[] {
  const result = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const date = addDays(today, i);
    result.push({
      date: format(date, 'yyyy-MM-dd'),
      label: i === 0 ? '今天' : i === 1 ? '明天' : format(date, 'M月d日'),
      weekday: format(date, 'EEE', { locale: zhCN }),
    });
  }

  return result;
}

// 生成时间段列表
export function generateTimeSlots(
  openTime: string = '09:00',
  closeTime: string = '18:00',
  slotDuration: number = 30,
  bookedSlots: string[] = [],
  selectedDate: string
): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const today = new Date();
  const isToday = format(today, 'yyyy-MM-dd') === selectedDate;

  const [openHour, openMinute] = openTime.split(':').map(Number);
  const [closeHour, closeMinute] = closeTime.split(':').map(Number);

  let currentTime = setMinutes(setHours(new Date(), openHour), openMinute);
  const endTime = setMinutes(setHours(new Date(), closeHour), closeMinute);

  while (isBefore(currentTime, endTime)) {
    const timeStr = format(currentTime, 'HH:mm');
    const isBooked = bookedSlots.includes(timeStr);

    // 如果是今天，检查时间是否已过
    let isPast = false;
    if (isToday) {
      const slotDateTime = parse(`${selectedDate} ${timeStr}`, 'yyyy-MM-dd HH:mm', new Date());
      isPast = isBefore(slotDateTime, today);
    }

    slots.push({
      time: timeStr,
      available: !isBooked && !isPast,
    });

    // 增加时间间隔
    currentTime = new Date(currentTime.getTime() + slotDuration * 60 * 1000);
  }

  return slots;
}

// 格式化日期显示
export function formatDate(dateStr: string): string {
  const date = parse(dateStr, 'yyyy-MM-dd', new Date());
  return format(date, 'yyyy年M月d日 EEEE', { locale: zhCN });
}

// 格式化时间显示
export function formatDateTime(dateStr: string, timeStr: string): string {
  return `${formatDate(dateStr)} ${timeStr}`;
}
