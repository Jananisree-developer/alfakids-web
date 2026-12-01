import React from "react";
import Header from "../components/layout/Header/Header";
import Sidebar from "../components/layout/Sidebar/Sidebar";
import BottomNav from "../components/layout/BottomNavigation/BottomNavigation";

export function MainLayout({
  children,
  activeTab,
  setActiveTab,
  activeUser,
  onSignOut,
  onSearchClick,
}) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-800 antialiased selection:bg-indigo-500 selection:text-white">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSignOut={onSignOut}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => {}}
          onSearchClick={onSearchClick}
          onNotificationClick={() => {}}
          points={activeUser?.pointsTotal || 1250}
          streak={activeUser?.streakDays || 12}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 pb-24 lg:pb-12">
          {children}
        </main>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

export default MainLayout;
