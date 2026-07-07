import React, { useState } from 'react';
import { ShoppingBag, Heart, Bell, User, Layout, HelpCircle } from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  currentUser: UserType | null;
  setCurrentUser: (user: UserType | null) => void;
  usersList: UserType[];
  cartSize: number;
  unreadCount: number;
  setSelectedProductId: (id: number | null) => void;
}

export default function Navbar({
  currentView,
  setCurrentView,
  currentUser,
  setCurrentUser,
  usersList,
  cartSize,
  unreadCount,
  setSelectedProductId
}: NavbarProps) {
  const [showRoleSelector, setShowRoleSelector] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleRoleChange = (userId: number | null) => {
    if (userId === null) {
      setCurrentUser(null);
      setCurrentView('login');
    } else {
      const selected = usersList.find(u => u.id === userId);
      if (selected) {
        // Enforce secure login first: set credentials to preselect, log out, and force login page
        setCurrentUser(null);
        setCurrentView('login');
        localStorage.setItem('velora_preselect_role', selected.role);
        localStorage.setItem('velora_preselect_email', selected.email);
      }
    }
    setShowRoleSelector(false);
    setShowProfileDropdown(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/5" id="nav-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Brand Logo - Styled as minimalist luxury brand */}
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => { 
              if (currentUser) {
                setCurrentView('home'); 
                setSelectedProductId(null); 
              }
            }}
          >
            <span className="font-sans text-xl sm:text-2xl font-black tracking-[0.25em] text-white">
              VELORA
              <span className="text-sm font-light tracking-[0.1em] text-zinc-500 block -mt-1 uppercase">STREETWEAR</span>
            </span>
          </div>

          {/* Core Navigation Links */}
          {currentUser && (
            <nav className="hidden md:flex space-x-10 text-sm font-medium tracking-widest uppercase">
              <button
                onClick={() => { setCurrentView('home'); setSelectedProductId(null); }}
                className={`transition-colors py-2 ${currentView === 'home' ? 'text-white border-b border-white' : 'text-zinc-400 hover:text-white'}`}
              >
                HOME
              </button>
              <button
                onClick={() => { setCurrentView('shop'); setSelectedProductId(null); }}
                className={`transition-colors py-2 ${currentView === 'shop' ? 'text-white border-b border-white' : 'text-zinc-400 hover:text-white'}`}
              >
                SHOP
              </button>
              <button
                onClick={() => { setCurrentView('about'); setSelectedProductId(null); }}
                className={`transition-colors py-2 ${currentView === 'about' ? 'text-white border-b border-white' : 'text-zinc-400 hover:text-white'}`}
              >
                ABOUT
              </button>
            </nav>
          )}

          {/* Action Tools */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            
            {/* Quick Multi-role Showcase Switcher */}
            {currentUser ? (
              <div className="relative">
                <button
                  id="role-showcase-btn"
                  onClick={() => setShowRoleSelector(!showRoleSelector)}
                  className="flex items-center space-x-1.5 px-3 py-1.5 border border-[#c19a6b]/40 rounded-full bg-[#141414] text-xs font-semibold text-[#c19a6b] tracking-wider uppercase hover:bg-[#c19a6b]/10 transition-all cursor-pointer"
                >
                  <Layout className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Role: {currentUser.role}</span>
                </button>

                {showRoleSelector && (
                  <div id="role-showcase-drop" className="absolute right-0 mt-3 w-72 origin-top-right rounded-lg bg-[#121212] border border-white/10 p-2 shadow-2xl focus:outline-none z-50">
                    <div className="px-4 py-2 border-b border-white/5">
                      <p className="text-[10px] font-semibold tracking-widest text-[#c19a6b] uppercase">UAS DEMO PANEL</p>
                      <p className="text-xs text-zinc-400 font-medium mt-0.5">Switch profiles to view distinct roles:</p>
                    </div>
                    <div className="py-1 space-y-1">
                      <button
                        onClick={() => handleRoleChange(null)}
                        className={`w-full flex items-center justify-between px-3 py-2 text-left rounded text-xs transition-colors ${!currentUser ? 'bg-white/10 text-white font-semibold' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}
                      >
                        <span>1. Guest User (Log Out)</span>
                        <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">Exit</span>
                      </button>
                      {usersList.map((usr) => (
                        <button
                          key={usr.id}
                          onClick={() => handleRoleChange(usr.id)}
                          className={`w-full flex items-center justify-between px-3 py-2 text-left rounded text-xs transition-colors ${currentUser?.id === usr.id ? 'bg-white/10 text-white font-semibold' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}
                        >
                          <div className="truncate pr-2">
                            <p className="font-medium">{usr.name}</p>
                            <p className="text-[9px] text-zinc-500 truncate">{usr.email}</p>
                          </div>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold tracking-wider ${
                            usr.role === 'admin' ? 'bg-purple-900/40 text-purple-300' :
                            usr.role === 'seller' ? 'bg-amber-900/40 text-amber-300' :
                            'bg-blue-900/40 text-blue-300'
                          }`}>
                            {usr.role}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-950/20 border border-amber-800/40 text-[#c19a6b] font-mono text-[9px] uppercase font-bold tracking-wider animate-pulse">
                <span className="w-1.5 h-1.5 rounded-full bg-[#c19a6b] block" />
                Secure Gateway
              </div>
            )}

            {/* Notification trigger -> ONLY if user is buyer */}
            {currentUser && currentUser.role === 'buyer' && (
              <button
                id="noti-bell-btn"
                onClick={() => setCurrentView('buyer-notifications')}
                className="relative p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#c19a6b] rounded-full ring-2 ring-[#0A0A0A]" />
                )}
              </button>
            )}

            {/* Cart trigger -> Viewable by guest & buyer */}
            {(!currentUser || currentUser.role === 'buyer') && (
              <button
                id="cart-btn"
                onClick={() => setCurrentView('cart')}
                className="relative p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartSize > 0 && (
                  <span className="absolute -top-1 -right-1 flex items-center justify-center bg-white text-black text-[9px] font-black w-4.5 h-4.5 rounded-full">
                    {cartSize}
                  </span>
                )}
              </button>
            )}

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                id="profile-dropdown-btn"
                onClick={() => {
                  if (currentUser) {
                    setShowProfileDropdown(!showProfileDropdown);
                  } else {
                    setCurrentView('login');
                  }
                }}
                className="flex items-center space-x-1 p-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <User className="w-5 h-5" />
                {currentUser && <span className="hidden lg:inline text-xs font-semibold ml-1">{currentUser.name.split(' ')[0]}</span>}
              </button>

              {showProfileDropdown && currentUser && (
                <div id="profile-drop" className="absolute right-0 mt-3 w-52 origin-top-right rounded-lg bg-[#121212] border border-white/10 p-1 shadow-2xl z-50">
                  <div className="px-4 py-2.5 border-b border-white/5">
                    <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Logged In As</p>
                    <p className="text-xs font-semibold text-white truncate mt-0.5">{currentUser.name}</p>
                    <p className="text-[10px] text-zinc-400 capitalize mt-0.5">{currentUser.role} Account</p>
                  </div>
                  <div className="py-1">
                    {currentUser.role === 'buyer' && (
                      <>
                        <button
                          onClick={() => { setCurrentView('buyer-dashboard'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          Account Dashboard
                        </button>
                        <button
                          onClick={() => { setCurrentView('buyer-orders'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          My Orders
                        </button>
                        <button
                          onClick={() => { setCurrentView('buyer-wishlist'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          My Wishlist
                        </button>
                      </>
                    )}
                    {currentUser.role === 'seller' && (
                      <>
                        <button
                          onClick={() => { setCurrentView('seller-dashboard'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          Seller Analytics
                        </button>
                        <button
                          onClick={() => { setCurrentView('seller-products'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          My Products
                        </button>
                      </>
                    )}
                    {currentUser.role === 'admin' && (
                      <>
                        <button
                          onClick={() => { setCurrentView('admin-dashboard'); setShowProfileDropdown(false); }}
                          className="w-full text-left px-4 py-2 text-xs text-zinc-300 hover:bg-white/5 hover:text-white transition-colors"
                        >
                          Admin Console
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleRoleChange(null)}
                      className="w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors border-t border-white/5 mt-1"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
}
