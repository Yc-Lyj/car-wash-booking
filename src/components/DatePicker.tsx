import { getNextDays } from '../utils/date';

interface DatePickerProps {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function DatePicker({ selectedDate, onSelect }: DatePickerProps) {
  const dates = getNextDays(7); // 显示未来7天

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h3 className="text-sm font-medium text-gray-700 mb-3">选择日期</h3>
      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {dates.map(({ date, label, weekday }) => (
          <button
            key={date}
            onClick={() => onSelect(date)}
            className={`flex-shrink-0 flex flex-col items-center px-4 py-2 rounded-xl transition-colors ${
              selectedDate === date
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="text-xs opacity-75">{weekday}</span>
            <span className="text-sm font-medium mt-0.5">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
