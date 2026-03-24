import React from 'react';
import type { LucideIcon } from 'lucide-react';
import AnimatedCard from './AnimatedCard';

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  change: string;
  changeType: 'positive' | 'negative';
  delay?: number;
  gradient?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  icon: Icon, 
  change, 
  changeType,
  delay = 0,
  gradient = 'from-blue-500 to-blue-600'
}) => {
  const isPositive = changeType === 'positive';
  
  return (
    <AnimatedCard delay={delay} className="overflow-hidden">
      {/* Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
      
      <div className="relative p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div 
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg`}
          >
            <Icon size={24} className="text-white" />
          </div>
          
          <div
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-sm font-semibold ${
              isPositive 
                ? 'bg-emerald-50 text-emerald-600' 
                : 'bg-red-50 text-red-600'
            }`}
          >
            <span>{isPositive ? '↑' : '↓'}</span>
            <span>{change}</span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-3xl font-bold text-slate-900">
            {value}
          </h3>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>
        </div>

        {/* Decorative Element */}
        <div
          className="absolute -bottom-2 -right-2 w-20 h-20 rounded-full bg-gradient-to-br opacity-10"
          style={{
            background: `linear-gradient(135deg, ${gradient.includes('blue') ? '#3B82F6' : gradient.includes('green') ? '#10B981' : gradient.includes('purple') ? '#8B5CF6' : '#F59E0B'} 0%, transparent 70%)`
          }}
        />
      </div>
    </AnimatedCard>
  );
};

export default StatCard;
