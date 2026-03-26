import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { name: 'Mon', posts: 4, views: 2400 },
  { name: 'Tue', posts: 7, views: 1398 },
  { name: 'Wed', posts: 5, views: 9800 },
  { name: 'Thu', posts: 12, views: 3908 },
  { name: 'Fri', posts: 9, views: 4800 },
  { name: 'Sat', posts: 15, views: 3800 },
  { name: 'Sun', posts: 10, views: 4300 },
];

const ActivityChart = () => {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPosts" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FF6600" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#FF6600" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#94A3B8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="#94A3B8" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(value) => `${value}`}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1C2541', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              color: '#fff'
            }}
            itemStyle={{ color: '#FF6600' }}
          />
          <Area 
            type="monotone" 
            dataKey="posts" 
            stroke="#FF6600" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorPosts)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ActivityChart;
