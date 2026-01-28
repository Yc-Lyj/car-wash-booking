import { useEffect, useState } from 'react';
import Header from '../components/Header';
import ServiceCard from '../components/ServiceCard';
import { getServices } from '../utils/storage';
import type { Service } from '../types';

export default function HomePage() {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    setServices(getServices());
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-safe">
      <Header title="汽车美容洗车预约" showAdmin />

      {/* 店铺信息 */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white px-4 py-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-3xl">
            🚗
          </div>
          <div>
            <h2 className="text-xl font-bold">靓车汽车美容</h2>
            <p className="text-white/80 text-sm mt-1">专业洗车 · 精致美容 · 贴心服务</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm text-white/80">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            09:00-18:00
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            XX路XX号
          </span>
        </div>
      </div>

      {/* 服务列表 */}
      <div className="px-4 py-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">选择服务</h3>
        <div className="space-y-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>

      {/* 底部提示 */}
      <div className="px-4 pb-6">
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <h4 className="text-yellow-800 font-medium flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            温馨提示
          </h4>
          <ul className="text-yellow-700 text-sm mt-2 space-y-1">
            <li>• 请提前10分钟到店</li>
            <li>• 如需取消预约请提前联系</li>
            <li>• 雨天可能影响服务效果，建议晴天预约</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
