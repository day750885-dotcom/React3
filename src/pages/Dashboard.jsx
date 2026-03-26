import React from 'react';
import { 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Share2 
} from 'lucide-react';
import ActivityChart from '../components/ActivityChart';
import { cn } from '../utils/cn';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="glass-card p-6 rounded-2xl flex items-center justify-between group hover:border-primary/30 transition-all duration-300">
    <div>
      <p className="text-text-muted text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold">{value}</h3>
      {trend && (
        <p className={cn(
          "text-xs mt-2 flex items-center gap-1",
          trend > 0 ? "text-green-400" : "text-red-400"
        )}>
          <TrendingUp size={12} className={trend < 0 ? "rotate-180" : ""} />
          {Math.abs(trend)}% from last week
        </p>
      )}
    </div>
    <div className={cn(
      "p-4 rounded-xl transition-transform group-hover:scale-110 duration-300",
      color
    )}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const recentPosts = [
  { id: 1, title: 'Summer Vibes Reel', platforms: ['YouTube', 'Facebook'], status: 'success', date: '2 hours ago', thumbnail: 'https://picsum.photos/seed/post1/200/200' },
  { id: 2, title: 'Product Launch 2026', platforms: ['X', 'YouTube'], status: 'pending', date: '5 hours ago', thumbnail: 'https://picsum.photos/seed/post2/200/200' },
  { id: 3, title: 'Behind the Scenes', platforms: ['Facebook'], status: 'failed', date: '1 day ago', thumbnail: 'https://picsum.photos/seed/post3/200/200' },
  { id: 4, title: 'How to use ZynkPost', platforms: ['YouTube', 'X', 'Facebook'], status: 'success', date: '2 days ago', thumbnail: 'https://picsum.photos/seed/post4/200/200' },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, Ibrahim!</h1>
          <p className="text-text-muted">Here's what's happening with your social media today.</p>
        </div>
        <button className="btn-primary flex items-center gap-2 self-start">
          <Share2 size={18} />
          Quick Post
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Posts" 
          value="1,284" 
          icon={Share2} 
          trend={12} 
          color="bg-blue-500/20 text-blue-500" 
        />
        <StatCard 
          title="Successful" 
          value="1,240" 
          icon={CheckCircle2} 
          trend={8} 
          color="bg-green-500/20 text-green-500" 
        />
        <StatCard 
          title="Failed" 
          value="44" 
          icon={XCircle} 
          trend={-2} 
          color="bg-red-500/20 text-red-500" 
        />
        <StatCard 
          title="Accounts" 
          value="3/5" 
          icon={TrendingUp} 
          color="bg-primary/20 text-primary" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Posting Activity</h2>
            <select className="bg-accent/20 border-none rounded-lg text-sm px-3 py-1 focus:ring-1 focus:ring-primary">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <ActivityChart />
        </div>

        {/* Recent Posts Section */}
        <div className="glass-card p-6 rounded-2xl">
          <h2 className="text-xl font-bold mb-6">Recent Posts</h2>
          <div className="space-y-4">
            {recentPosts.length > 0 ? (
              recentPosts.map((post) => (
                <div key={post.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors group cursor-pointer">
                  <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border border-white/10">
                    <img src={post.thumbnail} alt={post.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate group-hover:text-primary transition-colors">{post.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn(
                        "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full",
                        post.status === 'success' ? "bg-green-500/20 text-green-400" :
                        post.status === 'pending' ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-red-500/20 text-red-400"
                      )}>
                        {post.status}
                      </span>
                      <span className="text-xs text-text-muted">• {post.date}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-text-muted">No recent posts found.</p>
              </div>
            )}
          </div>
          <button className="w-full mt-6 py-2 text-sm text-primary font-medium hover:underline">
            View all activity
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
