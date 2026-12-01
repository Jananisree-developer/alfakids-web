import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MenuButton from './MenuButton';
import Greeting from './Greeting';
import SearchButton from './SearchButton';
import NotificationButton from './NotificationButton';
import ProfileAvatar from './ProfileAvatar';
import { useSelector } from 'react-redux';

export default function Header({
  userName = "",
  userAvatar = "",
  isOnline = true,
  notificationCount = 1,
  notifications = [],
  notificationsOpen = false,
  onMenuClick,
  onSearchClick,
  onNotificationClick,
  onCloseNotifications,
  onProfileClick
}) {
  const { id, username, profilepicture } = useSelector((state) => state.user);
console.log("detaisl",id,username,profilepicture);

  return (
    <motion.header
      id="alfakidz-header"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="bg-white h-[72px] rounded-[20px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex items-center justify-between px-2 sm:px-4 md:px-6 gap-1.5 sm:gap-3 md:gap-4 select-none w-full shrink-0 relative"
    >
      {/* 1. Left Section - Menu Button */}
      <div className='block md:hidden'>
        <MenuButton onClick={onMenuClick} />
      </div>

      {/* 2. Greeting Section */}
      <Greeting name={username} />

      {/* 3. Right Section - Actions & Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3.5 shrink-0 relative">
        {/* Search Action */}
        <SearchButton onClick={onSearchClick} />

        {/* Notification Action with relative dropdown */}
        <div className="relative">
          <NotificationButton 
            onClick={onNotificationClick} 
            badgeCount={notificationCount} 
          />

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute right-0 mt-3 w-64 sm:w-72 bg-white border border-slate-100 rounded-2xl shadow-xl p-4 z-50 text-xs font-sans"
              >
                <div className="flex justify-between items-center pb-2 border-b border-slate-100 mb-2">
                  <span className="font-extrabold text-slate-800">Notifications</span>
                  <button 
                    onClick={onCloseNotifications} 
                    className="text-[10px] text-[#5B5FEF] font-bold hover:underline"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-0.5">
                  {notifications.length === 0 ? (
                    <p className="text-slate-400 text-center py-4 font-semibold">No notifications yet!</p>
                  ) : (
                    notifications.map(n => (
                      <div key={n.id} className="p-2.5 hover:bg-slate-50 rounded-xl transition-all cursor-pointer border border-transparent hover:border-slate-100">
                        <div className="flex justify-between items-start gap-1">
                          <h5 className="font-bold text-slate-800 line-clamp-1">{n.title}</h5>
                          {n.time && <span className="text-[8px] text-slate-400 font-bold shrink-0">{n.time}</span>}
                        </div>
                        <p className="text-[10px] text-slate-500 mt-0.5 leading-normal">{n.desc}</p>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile Avatar */}
        <ProfileAvatar 
          src={profilepicture} 
          onClick={onProfileClick} 
          isOnline={isOnline} 
        />
      </div>
    </motion.header>
  );
}
