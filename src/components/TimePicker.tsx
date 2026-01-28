import type { TimeSlot } from '../types';

interface TimePickerProps {
  slots: TimeSlot[];
  selectedTime: string;
  onSelect: (time: string) => void;
}

export default function TimePicker({ slots, selectedTime, onSelect }: TimePickerProps) {
  if (slots.length === 0) {
    return (
      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h3 className="text-sm font-medium text-gray-700 mb-3">选择时间</h3>
        <p className="text-gray-500 text-center py-4">暂无可用时间段</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-medium text-gray-700 mb-3">选择时间</h3>
      <div className="grid grid-cols-4 gap-2">
        {slots.map(({ time, available }) => (
          <button
            key={time}
            onClick={() => available && onSelect(time)}
            disabled={!available}
            className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
              !available
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                : selectedTime === time
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {time}
          </button>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-2 text-center">
        <span className="inline-block w-3 h-3 bg-gray-100 rounded mr-1 align-middle"></span>
        <span className="line-through">已约满</span>
      </p>
    </div>
  );
}
