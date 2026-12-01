import React from 'react';
import SEO from '../../components/SEO/SEO';
import { Users, Sparkles, MessageCircle, Heart } from 'lucide-react';

export function CommunityPage({ submissions = [] }) {
  return (
    <div className="space-y-6">
      <SEO 
        title="Community"
        description="Join safe learning communities, connect with creators, teachers, and schools."
        keywords="kids community, safe social network, kid creators, learning group, schools community, AlfaKidz"
      />
      <div className="bg-gradient-to-tr from-pink-500 to-rose-500 rounded-3xl p-6 text-white space-y-2 shadow-lg">
        <span className="text-[10px] font-black uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">
          🌟 Safe Kid Community
        </span>
        <h2 className="text-xl font-black">Creator Community Hub</h2>
        <p className="text-xs text-pink-100 font-medium">
          See what kids around the world are building, drawing, and discovering!
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {submissions.map((sub) => (
          <div key={sub.id} className="bg-white rounded-3xl p-4 border border-slate-200/60 shadow-xs space-y-3">
            <div className="flex items-center gap-3">
              <img src={sub.userAvatar} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <h4 className="text-xs font-black text-slate-900">{sub.userName}</h4>
                <p className="text-[10px] text-slate-400 font-bold">{sub.timeAgo || 'Just now'}</p>
              </div>
            </div>

            <p className="text-xs font-semibold text-slate-700">{sub.caption || sub.title}</p>

            {sub.mediaUrl && (
              <img src={sub.mediaUrl} className="w-full h-48 object-cover rounded-2xl" />
            )}

            <div className="flex items-center gap-4 text-xs font-bold text-slate-500 pt-2 border-t border-slate-100">
              <span className="flex items-center gap-1"><Heart size={14} className="text-rose-500" /> {sub.likesCount}</span>
              <span className="flex items-center gap-1"><MessageCircle size={14} className="text-indigo-500" /> {sub.commentsCount || 0}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommunityPage;
