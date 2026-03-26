import React from 'react';
import { 
  Youtube, 
  Facebook, 
  Twitter, 
  Plus, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  RefreshCw
} from 'lucide-react';
import { cn } from '../utils/cn';

const AccountCard = ({ platform, icon: Icon, color, status, username, followers }) => (
  <div className="glass-card p-6 rounded-2xl border border-white/5 hover:border-white/20 transition-all group">
    <div className="flex items-start justify-between mb-6">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      <div className={cn(
        "flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
        status === 'connected' ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
      )}>
        {status === 'connected' ? (
          <><CheckCircle2 size={12} /> Connected</>
        ) : (
          <><AlertCircle size={12} /> Disconnected</>
        )}
      </div>
    </div>

    <div className="mb-6">
      <h3 className="text-xl font-bold">{platform}</h3>
      {status === 'connected' ? (
        <div className="mt-1">
          <p className="text-text-muted text-sm">{username}</p>
          <p className="text-primary text-xs font-semibold mt-1">{followers} Followers</p>
        </div>
      ) : (
        <p className="text-text-muted text-sm mt-1">Not linked to ZynkPost yet.</p>
      )}
    </div>

    <div className="flex gap-2">
      {status === 'connected' ? (
        <>
          <button className="flex-1 bg-white/5 hover:bg-white/10 py-2 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
            <RefreshCw size={14} /> Sync
          </button>
          <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-colors">
            <ExternalLink size={16} />
          </button>
        </>
      ) : (
        <button className="w-full btn-primary flex items-center justify-center gap-2">
          <Plus size={18} /> Connect
        </button>
      )}
    </div>
  </div>
);

const Accounts = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Connected Accounts</h1>
          <p className="text-text-muted">Manage your social media connections and permissions.</p>
        </div>
        <div className="flex items-center gap-2 bg-accent/20 px-4 py-2 rounded-xl border border-white/10">
          <span className="text-sm font-medium">Usage:</span>
          <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[60%]"></div>
          </div>
          <span className="text-xs font-bold">3/5</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AccountCard 
          platform="YouTube" 
          icon={Youtube} 
          color="bg-red-600" 
          status="connected" 
          username="@ibrahim_vlogs" 
          followers="12.4K" 
        />
        <AccountCard 
          platform="Facebook" 
          icon={Facebook} 
          color="bg-blue-600" 
          status="connected" 
          username="Ibrahim Issa Official" 
          followers="4.2K" 
        />
        <AccountCard 
          platform="X (Twitter)" 
          icon={Twitter} 
          color="bg-white text-black" 
          status="connected" 
          username="@ibra_dev" 
          followers="850" 
        />
        <AccountCard 
          platform="Instagram" 
          icon={Plus} 
          color="bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500" 
          status="disconnected" 
        />
        <AccountCard 
          platform="TikTok" 
          icon={Plus} 
          color="bg-black" 
          status="disconnected" 
        />
        <div className="border-2 border-dashed border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-4 hover:border-primary/30 transition-all cursor-pointer group">
          <div className="p-4 bg-accent/20 rounded-full group-hover:bg-primary/20 transition-colors">
            <Plus className="text-text-muted group-hover:text-primary" size={32} />
          </div>
          <div>
            <p className="font-bold">Request Platform</p>
            <p className="text-xs text-text-muted mt-1">Don't see your favorite platform? Let us know!</p>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 rounded-2xl">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0">
            <AlertCircle size={48} className="text-primary" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl font-bold mb-2">Security & Permissions</h2>
            <p className="text-text-muted mb-4">
              ZynkPost only requests the minimum permissions needed to publish content on your behalf. 
              We never store your passwords and all connections are secured via official OAuth protocols.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <button className="text-sm font-semibold text-primary hover:underline">View Privacy Policy</button>
              <button className="text-sm font-semibold text-primary hover:underline">Revoke All Access</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accounts;
