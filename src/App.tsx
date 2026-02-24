/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Truck, 
  Sun, 
  ChevronRight, 
  Star, 
  Share2, 
  Camera, 
  Image as ImageIcon, 
  Upload,
  Home,
  Tag,
  Calendar,
  PlusCircle,
  X,
  Send,
  Check,
  Utensils,
  Shirt,
  ShoppingBag,
  Heart,
  RefreshCw,
  Users
} from 'lucide-react';
import { Category, EventCategory, Deal, AppEvent, Location, Review } from './types';
import { MOCK_DEALS, MOCK_EVENTS, DHAKA_LOCATIONS } from './data';

// --- Components ---

const Button = ({ children, onClick, className = "", variant = "primary" }: any) => {
  const base = "px-6 py-3 rounded-2xl font-semibold transition-all active:scale-95 flex items-center justify-center gap-2";
  const variants: any = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30",
    secondary: "bg-white text-blue-600 border border-blue-100 hover:bg-blue-50",
    ghost: "bg-transparent text-gray-600 hover:bg-gray-100",
    dark: "bg-gray-900 text-white hover:bg-black"
  };
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Card = ({ children, className = "", onClick, ariaLabel }: any) => (
  <div 
    onClick={onClick}
    role="button"
    aria-label={ariaLabel}
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    className={`bg-white/5 rounded-2xl overflow-hidden shadow-sm border border-white/10 transition-all hover:shadow-md cursor-pointer outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
  >
    {children}
  </div>
);

const Skeleton = ({ className = "" }: { className?: string }) => (
  <div className={`bg-white/5 animate-pulse rounded-2xl ${className}`} />
);

// --- Main App ---

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<'home' | 'deals' | 'events' | 'upload'>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedEventCategory, setSelectedEventCategory] = useState<EventCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<AppEvent | null>(null);
  const [showMoreEventCats, setShowMoreEventCats] = useState(false);
  const [showSeeAll, setShowSeeAll] = useState<string | null>(null);
  const [showToast, setShowToast] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('dealspot_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem('dealspot_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
    const isAdding = !favorites.includes(id);
    setShowToast(isAdding ? 'Added to favorites!' : 'Removed from favorites');
    setTimeout(() => setShowToast(null), 2000);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setIsLoading(true);
    // Simulate fetch
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsRefreshing(false);
    setIsLoading(false);
    setShowToast('Content updated!');
    setTimeout(() => setShowToast(null), 2000);
  };

  // Theme effect
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // Filtering
  const filteredDeals = useMemo(() => {
    let deals = MOCK_DEALS;
    if (selectedCategory !== 'All') {
      deals = deals.filter(d => d.category === selectedCategory);
    }
    if (selectedLocations.length > 0) {
      deals = deals.filter(d => selectedLocations.includes(d.location));
    }
    if (searchQuery) {
      deals = deals.filter(d => 
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        d.storeName.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return deals;
  }, [selectedCategory, selectedLocations, searchQuery]);

  const filteredEvents = useMemo(() => {
    let events = MOCK_EVENTS;
    if (selectedEventCategory !== 'All') {
      events = events.filter(e => e.category === selectedEventCategory);
    }
    if (selectedLocations.length > 0) {
      events = events.filter(e => selectedLocations.includes(e.location));
    }
    if (searchQuery) {
      events = events.filter(e => 
        e.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return events;
  }, [selectedEventCategory, selectedLocations, searchQuery]);

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-gray-950 flex flex-col items-center justify-center p-8 z-50 overflow-hidden">
        {/* Background Decorative Elements - Vibrant Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-md flex flex-col items-center justify-center space-y-12 relative z-10"
        >
          {/* App Identity */}
          <div className="text-center space-y-2">
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="text-6xl font-black text-white tracking-tighter"
            >
              Deal<span className="text-blue-500">Spot</span>
            </motion.h1>
            <p className="text-blue-400 font-bold uppercase tracking-[0.5em] text-[10px]">Your Savings Hub</p>
          </div>

          {/* Value Propositions */}
          <div className="w-full space-y-6">
            {[
              { icon: <Tag className="w-6 h-6" />, title: "Discover Deals", desc: "Find the best discounts across Dhaka's top stores." },
              { icon: <Calendar className="w-6 h-6" />, title: "Track Events", desc: "Stay updated with concerts, exhibitions, and more." },
              { icon: <Share2 className="w-6 h-6" />, title: "Community Sharing", desc: "Share amazing finds and reviews with everyone." }
            ].map((prop, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                className="flex items-center gap-5 p-5 bg-white/5 border border-white/10 rounded-[24px] backdrop-blur-sm"
              >
                <div className="p-3 bg-blue-500/20 text-blue-400 rounded-2xl">
                  {prop.icon}
                </div>
                <div>
                  <h3 className="font-black text-white uppercase tracking-wider text-xs">{prop.title}</h3>
                  <p className="text-gray-400 text-[11px] font-medium leading-relaxed mt-0.5">{prop.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="w-full space-y-6 text-center">
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-sm font-medium text-gray-400 italic"
            >
              "You can start exploring by clicking Get Started!"
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="w-full px-4"
            >
              <button 
                onClick={() => setShowSplash(false)}
                className="group relative w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[28px] font-black uppercase tracking-[0.2em] text-sm shadow-[0_20px_50px_rgba(37,99,235,0.3)] transition-all active:scale-95 overflow-hidden border-b-4 border-blue-800"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <span className="relative flex items-center justify-center gap-3">
                  Get Started <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-950 transition-colors duration-300 text-white selection:bg-blue-500/30`}>
      {/* Header */}
      <header className="sticky top-0 bg-gray-900/80 backdrop-blur-md z-30 px-4 py-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Welcome to</p>
            <h1 className="text-2xl font-black text-white active:text-blue-500 transition-colors cursor-pointer">Deal<span className="text-blue-500">Spot</span></h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={handleRefresh}
              disabled={isRefreshing}
              aria-label="Refresh content"
              className={`p-2 rounded-full bg-white/5 border border-white/10 text-blue-400 transition-all active:scale-95 ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setShowLocationPicker(true)}
              aria-label="Select location"
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-[10px] font-black uppercase tracking-wider border border-blue-500/20 active:bg-blue-500 active:text-white transition-all"
            >
              <MapPin className="w-3 h-3" />
              {selectedLocations.length === 0 ? 'All Dhaka' : `${selectedLocations.length} Areas`}
            </button>
          </div>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text"
            placeholder="Search restaurants, events, shops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-blue-500 text-white placeholder:text-gray-600 outline-none transition-all"
          />
        </div>
      </header>

      <main className="pb-24 px-4">
        {activeTab === 'home' && (
          <div className="space-y-8 pt-4">
            {/* Categories */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Categories</h2>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {(['All', 'Restaurant', 'Apparel Shop', 'Retail'] as const).map((cat) => (
                  <motion.button
                    key={cat}
                    layout
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedCategory(cat)}
                    aria-label={`Filter by ${cat}`}
                    aria-pressed={selectedCategory === cat}
                    className={`relative flex flex-col items-center justify-center p-2 rounded-2xl border transition-all h-24 overflow-hidden ${
                      selectedCategory === cat 
                        ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-500/20' 
                        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {selectedCategory === cat && (
                      <motion.div
                        layoutId="activeCategoryHome"
                        className="absolute inset-0 bg-blue-600 -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <div className={`p-2 rounded-xl mb-1.5 z-10 transition-colors ${selectedCategory === cat ? 'bg-white/20' : 'bg-white/5'}`}>
                      {cat === 'All' && <Home className="w-5 h-5" />}
                      {cat === 'Restaurant' && <Utensils className="w-5 h-5" />}
                      {cat === 'Apparel Shop' && <Shirt className="w-5 h-5" />}
                      {cat === 'Retail' && <ShoppingBag className="w-5 h-5" />}
                    </div>
                    <span className={`text-[8px] font-black uppercase tracking-widest z-10 text-center leading-none transition-colors ${selectedCategory === cat ? 'text-white' : 'text-gray-500'}`}>
                      {cat === 'Apparel Shop' ? 'Apparel' : cat}
                    </span>
                  </motion.button>
                ))}
              </div>
            </section>

            {/* Sections */}
            {selectedCategory === 'All' ? (
              <>
                <Section 
                  title="Recommended for You" 
                  onSeeAll={() => setShowSeeAll('recommended')}
                  items={[...filteredDeals].sort(() => 0.5 - Math.random()).slice(0, 6)} 
                  isLoading={isLoading}
                  renderItem={(item: any) => (
                    'storeName' in item 
                      ? <DealCard key={item.id} deal={item} onClick={() => setSelectedDeal(item)} />
                      : <EventCard key={item.id} event={item} onClick={() => setSelectedEvent(item)} />
                  )}
                />
                <Section 
                  title="Expiring Soon" 
                  onSeeAll={() => setShowSeeAll('expiring')}
                  items={filteredDeals.filter(d => d.expiryDays <= 3).sort((a, b) => a.expiryDays - b.expiryDays).slice(0, 6)} 
                  isLoading={isLoading}
                  renderItem={(deal: any) => <DealCard key={deal.id} deal={deal} onClick={() => setSelectedDeal(deal)} />}
                />
                <Section 
                  title="Happening Now" 
                  onSeeAll={() => setShowSeeAll('happening')}
                  items={filteredEvents.filter(e => e.isLive).slice(0, 6)} 
                  isLoading={isLoading}
                  renderItem={(event) => <EventCard key={event.id} event={event} onClick={() => setSelectedEvent(event)} />}
                />
                <Section 
                  title="New Deals" 
                  onSeeAll={() => setShowSeeAll('new')}
                  items={filteredDeals.filter(d => d.isNew).slice(0, 6)} 
                  isLoading={isLoading}
                  renderItem={(deal) => <DealCard key={deal.id} deal={deal} onClick={() => setSelectedDeal(deal)} />}
                />
                <Section 
                  title="Top Deals" 
                  onSeeAll={() => setShowSeeAll('top')}
                  items={filteredDeals.filter(d => d.rating > 4.8).sort((a, b) => b.rating - a.rating).slice(0, 6)} 
                  isLoading={isLoading}
                  renderItem={(deal) => <DealCard key={deal.id} deal={deal} onClick={() => setSelectedDeal(deal)} />}
                />
              </>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {filteredDeals.map(deal => (
                  <DealCard key={deal.id} deal={deal} horizontal onClick={() => setSelectedDeal(deal)} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'deals' && (
          <div className="space-y-6 pt-4">
            <div className="grid grid-cols-4 gap-3">
              {(['All', 'Restaurant', 'Apparel Shop', 'Retail', 'Favorites'] as const).map((cat) => (
                <motion.button
                  key={cat}
                  layout
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`relative flex flex-col items-center justify-center p-2 rounded-2xl border transition-all h-20 overflow-hidden ${
                    selectedCategory === cat 
                      ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-500/20' 
                      : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                  }`}
                >
                  {selectedCategory === cat && (
                    <motion.div
                      layoutId="activeCategoryDeals"
                      className="absolute inset-0 bg-blue-600 -z-10"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <div className={`p-1.5 rounded-lg mb-1 z-10 transition-colors ${selectedCategory === cat ? 'bg-white/20' : 'bg-white/5'}`}>
                    {cat === 'All' && <Home className="w-4 h-4" />}
                    {cat === 'Restaurant' && <Utensils className="w-4 h-4" />}
                    {cat === 'Apparel Shop' && <Shirt className="w-4 h-4" />}
                    {cat === 'Retail' && <ShoppingBag className="w-4 h-4" />}
                    {cat === 'Favorites' && <Heart className="w-4 h-4" />}
                  </div>
                  <span className={`text-[7px] font-black uppercase tracking-widest z-10 text-center leading-none transition-colors ${selectedCategory === cat ? 'text-white' : 'text-gray-500'}`}>
                    {cat === 'Apparel Shop' ? 'Apparel' : cat}
                  </span>
                </motion.button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex gap-4 p-3 bg-white/5 rounded-2xl border border-white/10">
                    <Skeleton className="w-24 h-24 flex-shrink-0" />
                    <div className="flex-1 space-y-2 py-2">
                      <Skeleton className="w-3/4 h-4" />
                      <Skeleton className="w-1/2 h-3" />
                      <Skeleton className="w-1/4 h-3" />
                    </div>
                  </div>
                ))
              ) : (
                (selectedCategory === 'Favorites' 
                  ? filteredDeals.filter(d => favorites.includes(d.id))
                  : filteredDeals
                ).map(deal => (
                  <DealCard key={deal.id} deal={deal} horizontal onClick={() => setSelectedDeal(deal)} />
                ))
              )}
              {!isLoading && selectedCategory === 'Favorites' && favorites.length === 0 && (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                    <Heart className="w-8 h-8 text-gray-600" />
                  </div>
                  <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">No favorites yet</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div className="space-y-6 pt-4">
             <div className="flex flex-wrap gap-2">
                {(['All', 'Concert', 'Exhibition', 'Food', 'Education', 'Job', 'Tech', 'Sports', 'Art', 'Workshop', 'Community'] as const).slice(0, showMoreEventCats ? 11 : 5).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedEventCategory(cat as any)}
                    aria-pressed={selectedEventCategory === cat}
                    className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${
                      selectedEventCategory === cat 
                        ? 'bg-blue-600 border-blue-600 text-white' 
                        : 'bg-white/5 border-white/10 text-gray-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
                {!showMoreEventCats && (
                  <button 
                    onClick={() => setShowMoreEventCats(true)}
                    className="px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest bg-white/5 text-gray-500 border border-white/10"
                  >
                    + More
                  </button>
                )}
              </div>
              <div className="grid grid-cols-1 gap-4">
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="flex gap-4 p-3 bg-white/5 rounded-2xl border border-white/10">
                      <Skeleton className="w-28 h-28 flex-shrink-0" />
                      <div className="flex-1 space-y-2 py-2">
                        <Skeleton className="w-3/4 h-4" />
                        <Skeleton className="w-1/2 h-3" />
                        <Skeleton className="w-1/4 h-3" />
                      </div>
                    </div>
                  ))
                ) : (
                  filteredEvents.map(event => (
                    <EventCard key={event.id} event={event} horizontal onClick={() => setSelectedEvent(event)} />
                  ))
                )}
              </div>
          </div>
        )}

        {activeTab === 'upload' && <UploadTab />}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg border-t border-gray-100 dark:border-gray-800 px-6 py-3 flex justify-between items-center z-40">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home />} label="Home" />
        <NavButton active={activeTab === 'deals'} onClick={() => setActiveTab('deals')} icon={<Tag />} label="Deals" />
        <NavButton active={activeTab === 'events'} onClick={() => setActiveTab('events')} icon={<Calendar />} label="Events" />
        <NavButton active={activeTab === 'upload'} onClick={() => setActiveTab('upload')} icon={<PlusCircle />} label="Upload" />
      </nav>

      {/* Modals */}
      <AnimatePresence>
        {showLocationPicker && (
          <Modal onClose={() => setShowLocationPicker(false)} title="Select Areas (Max 3)">
            <div className="grid grid-cols-2 gap-2 max-h-[60vh] overflow-y-auto p-2">
              {DHAKA_LOCATIONS.map(loc => (
                <button
                  key={loc.id}
                  role="checkbox"
                  aria-checked={selectedLocations.includes(loc.name)}
                  aria-label={`Select ${loc.name}`}
                  onClick={() => {
                    if (selectedLocations.includes(loc.name)) {
                      setSelectedLocations(prev => prev.filter(l => l !== loc.name));
                    } else if (selectedLocations.length < 3) {
                      setSelectedLocations(prev => [...prev, loc.name]);
                    }
                  }}
                  className={`p-3 rounded-xl text-sm font-medium border text-left flex items-center justify-between transition-all active:scale-95 ${
                    selectedLocations.includes(loc.name)
                      ? 'bg-blue-50 border-blue-200 text-blue-600 dark:bg-blue-900/20 dark:border-blue-800'
                      : 'bg-gray-50 border-gray-100 text-gray-600 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400'
                  }`}
                >
                  {loc.name}
                  {selectedLocations.includes(loc.name) && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <div className="mt-6">
              <Button onClick={() => setShowLocationPicker(false)} className="w-full">Done</Button>
            </div>
          </Modal>
        )}

        {selectedDeal && (
          <DealDetail 
            deal={selectedDeal} 
            onClose={() => setSelectedDeal(null)} 
            onShowToast={(msg: string) => setShowToast(msg)}
            isFavorite={favorites.includes(selectedDeal.id)}
            onToggleFavorite={() => toggleFavorite(selectedDeal.id)}
          />
        )}

        {selectedEvent && (
          <EventDetail 
            event={selectedEvent} 
            onClose={() => setSelectedEvent(null)} 
            onShowToast={(msg: string) => setShowToast(msg)}
          />
        )}

        {showSeeAll && (
          <SeeAllModal 
            type={showSeeAll} 
            onClose={() => setShowSeeAll(null)} 
            deals={filteredDeals} 
            events={filteredEvents}
            onDealClick={setSelectedDeal}
            onEventClick={setSelectedEvent}
          />
        )}

        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] px-6 py-3 bg-blue-600 text-white rounded-full font-black uppercase tracking-widest text-[10px] shadow-2xl flex items-center gap-3"
          >
            <Check className="w-4 h-4" />
            {showToast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-components ---

const Section = ({ title, items, renderItem, onSeeAll, isLoading }: any) => (
  <section>
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-sm font-black uppercase tracking-widest text-white active:text-blue-500 transition-colors cursor-pointer">{title}</h2>
      <button onClick={onSeeAll} className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 hover:text-blue-400 active:scale-95 transition-all">See All</button>
    </div>
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
      {isLoading ? (
        Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="min-w-[200px] w-[200px] space-y-3">
            <Skeleton className="w-full h-32" />
            <div className="space-y-2">
              <Skeleton className="w-3/4 h-4" />
              <Skeleton className="w-1/2 h-3" />
            </div>
          </div>
        ))
      ) : (
        items.map(renderItem)
      )}
    </div>
  </section>
);

const DealCard = ({ deal, horizontal = false, onClick }: any) => (
  <Card 
    onClick={onClick}
    ariaLabel={`View details for ${deal.title} at ${deal.storeName}`}
    className={`${horizontal ? 'flex gap-4 p-3' : 'min-w-[200px] w-[200px]'} group`}
  >
    <div className={`relative ${horizontal ? 'w-24 h-24 flex-shrink-0' : 'w-full h-32'} overflow-hidden rounded-xl`}>
      <img 
        src={deal.image} 
        alt={deal.title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
        referrerPolicy="no-referrer" 
      />
      <div className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-lg">
        {deal.discount}
      </div>
      {deal.expiryDays <= 3 && (
        <div className="absolute bottom-2 right-2 bg-white/95 dark:bg-gray-900/95 text-orange-600 text-[8px] font-bold px-1.5 py-0.5 rounded-lg flex items-center gap-1 shadow-sm">
          <div className="w-1 h-1 bg-orange-600 rounded-full animate-pulse" />
          {deal.expiryDays}d left
        </div>
      )}
    </div>
    <div className={`p-2 ${horizontal ? 'flex-1 flex flex-col justify-center' : ''}`}>
      <div className="flex items-center justify-between mb-0.5">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{deal.storeName}</p>
        <div className="flex items-center gap-0.5 text-[10px] font-bold text-yellow-500">
          <Star className="w-2.5 h-2.5 fill-yellow-500" />
          {deal.rating.toFixed(1)}
        </div>
      </div>
      <h3 className="text-sm font-bold line-clamp-1 text-white group-hover:text-blue-500 active:text-blue-500 transition-colors">{deal.title}</h3>
      <div className="flex items-center justify-between mt-1.5">
        <div className="flex items-center gap-1 text-[9px] text-gray-500 font-medium">
          <MapPin className="w-2.5 h-2.5" />
          {deal.location}
        </div>
        <div className="text-[9px] text-blue-600 dark:text-blue-400 font-bold bg-blue-50 dark:bg-blue-900/20 px-1.5 py-0.5 rounded-md">
          Until {deal.validity.split(' - ')[1].split(',')[0]}
        </div>
      </div>
    </div>
  </Card>
);

const EventCard = ({ event, horizontal = false, onClick }: any) => (
  <Card 
    onClick={onClick}
    ariaLabel={`View details for ${event.title}`}
    className={`${horizontal ? 'flex gap-4 p-3' : 'min-w-[240px] w-[240px]'}`}
  >
    <div className={`relative ${horizontal ? 'w-28 h-28 flex-shrink-0' : 'w-full h-36'}`}>
      <img src={event.image} alt={event.title} className="w-full h-full object-cover rounded-xl" referrerPolicy="no-referrer" />
      {event.isLive && (
        <div className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          LIVE
        </div>
      )}
      <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-[8px] font-bold px-2 py-1 rounded-lg">
        {event.category}
      </div>
      <div className="absolute bottom-2 left-2 bg-white/90 text-blue-600 text-[8px] font-black px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
        <Users className="w-2.5 h-2.5" />
        {event.interestCount}
      </div>
    </div>
    <div className={`p-3 ${horizontal ? 'flex-1 flex flex-col justify-center' : ''}`}>
      <h3 className="text-sm font-bold line-clamp-1 text-white active:text-blue-500 transition-colors">{event.title}</h3>
      <div className="flex items-center gap-1 mt-1 text-[10px] text-gray-500">
        <MapPin className="w-3 h-3" />
        {event.location}
      </div>
      <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold mt-1 uppercase tracking-widest">{event.date}</p>
    </div>
  </Card>
);

const NavButton = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    aria-label={`Go to ${label} tab`}
    aria-current={active ? 'page' : undefined}
    className={`flex flex-col items-center gap-1 transition-all active:text-blue-500 ${active ? 'text-blue-500' : 'text-gray-500'}`}
  >
    {React.cloneElement(icon, { className: `w-5 h-5 ${active ? 'fill-blue-500/10' : ''}` })}
    <span className="text-[8px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

const Modal = ({ children, onClose, title }: any) => (
  <motion.div 
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      exit={{ y: 100 }}
      className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-t-[32px] sm:rounded-[32px] p-6 shadow-2xl"
      onClick={e => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 id="modal-title" className="text-xl font-bold dark:text-white">{title}</h2>
        <button 
          onClick={onClose} 
          aria-label="Close modal"
          className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
      {children}
    </motion.div>
  </motion.div>
);

const DealDetail = ({ deal, onClose, onShowToast, isFavorite, onToggleFavorite }: { deal: Deal, onClose: () => void, onShowToast: (msg: string) => void, isFavorite: boolean, onToggleFavorite: () => void }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [username, setUsername] = useState('');
  const [reviews, setReviews] = useState<Review[]>(deal.reviews);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: deal.title,
          text: `Check out this deal from ${deal.storeName}: ${deal.title}`,
          url: window.location.href,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        onShowToast('Link copied to clipboard!');
      } catch (err) {
        onShowToast('Failed to copy link.');
      }
    }
  };

  const handleSubmit = () => {
    if (!comment || !username || rating === 0) return;
    setIsSubmitting(true);
    
    // Simulate immediate save
    const newReview: Review = {
      id: Date.now().toString(),
      username,
      rating,
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    setTimeout(() => {
      setReviews(prev => [newReview, ...prev]);
      setComment('');
      setUsername('');
      setRating(0);
      setIsSubmitting(false);
      setShowSuccess(true);
      onShowToast('Review submitted successfully!');
      setTimeout(() => {
        setShowSuccess(false);
        onShowToast(''); // Clear toast after delay
      }, 3000);
    }, 600);
  };

  return (
    <Modal onClose={onClose} title="Deal Details">
      <div className="max-h-[70vh] overflow-y-auto space-y-6 pr-2 scrollbar-hide">
        <div className="relative h-56 rounded-2xl overflow-hidden">
          <img src={deal.image} alt={deal.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-4 left-4 bg-orange-600 text-white font-bold px-3 py-1 rounded-xl shadow-lg">
            {deal.discount}
          </div>
          <div className="absolute top-4 right-4 flex gap-2">
            <button 
              onClick={onToggleFavorite}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
              className={`p-2 rounded-full shadow-lg transition-all active:scale-90 ${isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-red-500'}`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
            <button 
              onClick={handleShare}
              aria-label="Share deal"
              className="p-2 bg-white/90 dark:bg-gray-900/90 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <Share2 className="w-5 h-5 text-blue-600" />
            </button>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">{deal.storeName}</p>
          <h1 className="text-2xl font-bold dark:text-white">{deal.title}</h1>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
            <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {deal.location}</div>
            <div className="flex items-center gap-1"><Star className="w-4 h-4 text-yellow-500 fill-yellow-500" /> {deal.rating.toFixed(1)}</div>
          </div>
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl space-y-3">
          <h3 className="font-bold text-sm uppercase tracking-wider text-gray-400">Validity & Terms</h3>
          <p className="text-sm dark:text-gray-300"><strong>Valid:</strong> {deal.validity}</p>
          <p className="text-sm dark:text-gray-300"><strong>Terms:</strong> {deal.terms}</p>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold">Rate this deal</h3>
          <div className="flex gap-2" role="group" aria-label="Rate this deal">
            {[1, 2, 3, 4, 5].map(s => (
              <button
                key={s}
                onClick={() => setRating(s)}
                aria-label={`Rate ${s} stars`}
                aria-pressed={s <= rating}
                className="focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1"
              >
                <Star 
                  className={`w-8 h-8 transition-all ${s <= rating ? 'text-yellow-500 fill-yellow-500 scale-110' : 'text-gray-300'}`} 
                />
              </button>
            ))}
          </div>
          <div className="space-y-3">
            <input 
              type="text" 
              placeholder="Your name" 
              value={username}
              onChange={e => setUsername(e.target.value)}
              className="w-full p-3 bg-gray-100 dark:bg-gray-800 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <textarea 
                placeholder="Write a comment..." 
                value={comment}
                onChange={e => setComment(e.target.value)}
                className="flex-1 p-3 bg-gray-100 dark:bg-gray-800 rounded-xl border-none focus:ring-2 focus:ring-blue-500 resize-none h-20"
              />
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`p-4 rounded-xl self-end transition-all flex items-center justify-center min-w-[56px] ${
                  showSuccess 
                    ? 'bg-green-500 text-white' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : showSuccess ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-black uppercase tracking-widest text-[10px] text-gray-500">Reviews ({reviews.length})</h3>
          <div className="space-y-4 scrollbar-hide overflow-visible">
            {reviews.map(r => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                key={r.id} 
                className="p-4 bg-white/5 border border-white/10 rounded-2xl shadow-sm"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="font-black text-xs text-white uppercase tracking-wider">{r.username}</div>
                  <div className="flex items-center gap-1 text-xs text-yellow-500">
                    <Star className="w-3 h-3 fill-yellow-500" /> {r.rating}
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{r.comment}</p>
                <p className="text-[10px] font-bold text-gray-600 mt-2 uppercase tracking-widest">{r.date}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Prominent Share Button */}
        <div className="pt-4">
          <button 
            onClick={handleShare}
            className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[24px] font-black uppercase tracking-[0.2em] text-sm shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            <Share2 className="w-5 h-5" />
            Share this deal
          </button>
        </div>
      </div>
    </Modal>
  );
};

const EventDetail = ({ event, onClose, onShowToast }: { event: AppEvent, onClose: () => void, onShowToast: (msg: string) => void }) => {
  const [isInterested, setIsInterested] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: `Check out this event: ${event.title}`,
          url: window.location.href,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          console.error('Error sharing:', err);
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        onShowToast('Link copied to clipboard!');
      } catch (err) {
        onShowToast('Failed to copy link.');
      }
    }
  };

  return (
    <Modal onClose={onClose} title="Event Details">
      <div className="space-y-6">
        <div className="relative h-56 rounded-2xl overflow-hidden">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          {event.isLive && (
            <div className="absolute top-4 left-4 bg-red-600 text-white font-bold px-3 py-1 rounded-xl shadow-lg flex items-center gap-2">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              LIVE NOW
            </div>
          )}
          <div className="absolute top-4 right-4 flex gap-2">
            <button 
              onClick={handleShare}
              aria-label="Share event"
              className="p-2 bg-white/90 dark:bg-gray-900/90 rounded-full shadow-lg hover:scale-110 transition-transform"
            >
              <Share2 className="w-5 h-5 text-blue-600" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1.5 rounded-xl flex items-center gap-2 border border-white/10">
            <Users className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-black">{event.interestCount} Interested</span>
          </div>
        </div>
        
        <AnimatePresence mode="wait">
          {!isInterested ? (
            <motion.div 
              key="details"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              <div>
                <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold px-2 py-1 rounded-lg inline-block mb-2">
                  {event.category}
                </div>
                <h1 className="text-2xl font-bold dark:text-white">{event.title}</h1>
                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {event.location}</div>
                  <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {event.date}</div>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {event.description}
              </p>
              <Button onClick={() => setIsInterested(true)} className="w-full">Interested</Button>
            </motion.div>
          ) : (
            <motion.div 
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-[32px] border border-blue-100 dark:border-blue-800 text-center space-y-4"
            >
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto shadow-xl shadow-blue-500/30">
                <Check className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-blue-600 dark:text-blue-400 uppercase tracking-tight">You're Interested!</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  We've saved this event for you. Here are the details:
                </p>
              </div>
              <div className="py-4 border-y border-blue-200/30 space-y-3 text-left">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-xl text-blue-600"><Calendar className="w-4 h-4" /></div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Starts At</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{event.date}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-xl text-blue-600"><ImageIcon className="w-4 h-4" /></div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Event Content</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white line-clamp-2">{event.description}</p>
                  </div>
                </div>
              </div>
              <Button onClick={onClose} variant="secondary" className="w-full">Close</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Modal>
  );
};

const SeeAllModal = ({ type, onClose, deals, events, onDealClick, onEventClick }: any) => {
  const title = type === 'recommended' ? 'Recommended for You' : type === 'expiring' ? 'Expiring Soon' : type === 'happening' ? 'Happening Now' : type === 'new' ? 'New Deals' : 'Top Deals';
  const items = type === 'recommended'
    ? [...deals.slice(10, 20), ...events.slice(5, 15)]
    : type === 'happening' 
    ? events.filter((e: any) => e.isLive)
    : type === 'expiring' 
    ? deals.filter((d: any) => d.expiryDays <= 3)
    : type === 'new'
    ? deals.filter((d: any) => d.isNew)
    : deals.filter((d: any) => d.isTop);

  return (
    <Modal onClose={onClose} title={title}>
      <div className="grid grid-cols-1 gap-4 max-h-[70vh] overflow-y-auto p-2">
        {items.map((item: any) => (
          type === 'happening' 
            ? <EventCard key={item.id} event={item} horizontal onClick={() => { onClose(); onEventClick(item); }} />
            : <DealCard key={item.id} deal={item} horizontal onClick={() => { onClose(); onDealClick(item); }} />
        ))}
      </div>
    </Modal>
  );
};

const UploadTab = () => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<Category>('Restaurant');
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleUpload = () => {
    if (!selectedImage) {
      alert('Please select an image first!');
      return;
    }
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      setSelectedImage(null);
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600">
          <Check className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-bold dark:text-white">Upload Successful!</h2>
        <p className="text-gray-500">Your deal has been shared with the community in the {category} category.</p>
        <Button onClick={() => setIsSuccess(false)}>Upload Another</Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pt-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold dark:text-white">Share a Deal</h2>
        <p className="text-gray-500">Help others save by sharing great discounts you find.</p>
      </div>

      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        onChange={handleImageSelect} 
        className="hidden" 
      />

      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={triggerFileInput}
          aria-label="Upload image from gallery"
          className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl hover:border-blue-500 transition-all group relative overflow-hidden h-40"
        >
          {selectedImage ? (
            <img src={selectedImage} alt="Preview" className="absolute inset-0 w-full h-full object-cover opacity-50" />
          ) : (
            <>
              <ImageIcon className="w-10 h-10 text-gray-400 group-hover:text-blue-500 mb-2" />
              <span className="font-bold text-sm text-gray-400">Gallery</span>
            </>
          )}
        </button>
        <button 
          onClick={triggerFileInput}
          aria-label="Take photo with camera"
          className="flex flex-col items-center justify-center p-8 bg-white dark:bg-gray-800 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl hover:border-blue-500 transition-all group h-40"
        >
          <Camera className="w-10 h-10 text-gray-400 group-hover:text-blue-500 mb-2" />
          <span className="font-bold text-sm text-gray-400">Camera</span>
        </button>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-gray-400">Category</label>
          <div className="grid grid-cols-3 gap-3" role="radiogroup" aria-label="Select category">
            {(['Restaurant', 'Apparel Shop', 'Retail'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                role="radio"
                aria-checked={category === cat}
                aria-label={cat}
                className={`py-4 rounded-2xl text-[10px] font-bold uppercase tracking-tighter border transition-all flex flex-col items-center justify-center gap-2 ${
                  category === cat 
                    ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20' 
                    : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-400'
                }`}
              >
                <div className={`p-2 rounded-xl ${category === cat ? 'bg-white/20' : 'bg-gray-50 dark:bg-gray-700/50'}`}>
                  {cat === 'Restaurant' && <Utensils className="w-5 h-5" />}
                  {cat === 'Apparel Shop' && <Shirt className="w-5 h-5" />}
                  {cat === 'Retail' && <ShoppingBag className="w-5 h-5" />}
                </div>
                {cat === 'Apparel Shop' ? 'Apparel' : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <Input id="deal-title" label="Deal Title" placeholder="e.g., 50% Off Winter Sale" />
          <Input id="store-name" label="Store Name" placeholder="e.g., Aarong" />
          <div className="grid grid-cols-2 gap-4">
            <Input id="discount-percent" label="Discount %" placeholder="e.g., 50" />
            <Input id="end-date" label="End Date" placeholder="YYYY-MM-DD" type="date" />
          </div>
          <div className="space-y-2">
            <label htmlFor="deal-description" className="text-xs font-bold uppercase text-gray-400">Description</label>
            <textarea 
              id="deal-description"
              className="w-full p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none h-32"
              placeholder="Tell us more about the deal..."
            />
          </div>
        </div>

        <Button 
          onClick={handleUpload} 
          className="w-full py-4"
          variant={isUploading ? 'ghost' : 'primary'}
        >
          {isUploading ? 'Uploading...' : <><Upload className="w-5 h-5" /> Share Deal</>}
        </Button>
      </div>
    </div>
  );
};

const Input = ({ label, id, ...props }: any) => {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="text-xs font-bold uppercase text-gray-400">{label}</label>
      <input 
        id={inputId}
        {...props}
        className="w-full p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
      />
    </div>
  );
};
