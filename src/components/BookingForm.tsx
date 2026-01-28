import { useState } from 'react';

interface BookingFormProps {
  onSubmit: (data: { customerName: string; phone: string; licensePlate: string; note: string }) => void;
  disabled?: boolean;
}

export default function BookingForm({ onSubmit, disabled = false }: BookingFormProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      newErrors.customerName = '请输入您的姓名';
    }

    if (!phone.trim()) {
      newErrors.phone = '请输入手机号';
    } else if (!/^1[3-9]\d{9}$/.test(phone)) {
      newErrors.phone = '请输入正确的手机号';
    }

    if (!licensePlate.trim()) {
      newErrors.licensePlate = '请输入车牌号';
    } else if (!/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(licensePlate.toUpperCase())) {
      newErrors.licensePlate = '请输入正确的车牌号';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        customerName: customerName.trim(),
        phone: phone.trim(),
        licensePlate: licensePlate.toUpperCase().trim(),
        note: note.trim(),
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl p-4 shadow-sm space-y-4">
      <h3 className="text-sm font-medium text-gray-700">填写信息</h3>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          姓名 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="请输入您的姓名"
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.customerName ? 'border-red-500' : 'border-gray-200'
          } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
        />
        {errors.customerName && (
          <p className="text-red-500 text-xs mt-1">{errors.customerName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          手机号 <span className="text-red-500">*</span>
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="请输入手机号"
          maxLength={11}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.phone ? 'border-red-500' : 'border-gray-200'
          } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
        />
        {errors.phone && (
          <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          车牌号 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={licensePlate}
          onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
          placeholder="如：京A12345"
          maxLength={8}
          className={`w-full px-4 py-3 rounded-lg border ${
            errors.licensePlate ? 'border-red-500' : 'border-gray-200'
          } focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent`}
        />
        {errors.licensePlate && (
          <p className="text-red-500 text-xs mt-1">{errors.licensePlate}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">备注（选填）</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="如有特殊需求请在此说明"
          rows={2}
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={disabled}
        className={`w-full py-3 rounded-lg font-medium transition-colors ${
          disabled
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-primary-600 text-white hover:bg-primary-700 active:bg-primary-800'
        }`}
      >
        {disabled ? '请先选择日期和时间' : '确认预约'}
      </button>
    </form>
  );
}
