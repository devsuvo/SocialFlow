'use client';

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Calendar, Send, BarChart2, MessageCircle, RefreshCw, 
  Check, Play, ArrowRight, Instagram, Linkedin, Twitter, Facebook, 
  Trash2, Plus, Clock, Smile, Image as ImageIcon, CheckCircle, Flame
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Post {
  id: string;
  platform: 'Instagram' | 'LinkedIn' | 'X' | 'Facebook';
  text: string;
  time: string;
  day: string;
}

export default function InteractiveDashboardDemo() {
  const [activeTab, setActiveTab] = useState<'composer' | 'calendar' | 'analytics' | 'inbox'>('composer');
  const [mounted, setMounted] = useState(false);

  // AI Composer States
  const [composerPlatform, setComposerPlatform] = useState<'Instagram' | 'LinkedIn' | 'X' | 'Facebook'>('X');
  const [composerTopic, setComposerTopic] = useState('An elegant social media post celebrating the launch of our SaaS brand SocialFlow');
  const [composerTone, setComposerTone] = useState('Engaging and witty');
  const [generatedCaption, setGeneratedCaption] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [composerImage, setComposerImage] = useState('https://picsum.photos/seed/tech/600/400');

  // Calendar States
  const [posts, setPosts] = useState<Post[]>([
    { id: '1', platform: 'X', text: 'Plan smarter, schedule faster, grow everywhere! Discover the ultimate dashboard. 🚀', time: '10:15 AM', day: 'Mon' },
    { id: '2', platform: 'LinkedIn', text: 'Excited to announce the private beta of SocialFlow is now open for enterprise teams. 📈', time: '11:30 AM', day: 'Wed' },
    { id: '3', platform: 'Instagram', text: 'Visual aesthetic is everything. Check out our new drag-and-drop calendar UI design! ✨', time: '02:45 PM', day: 'Wed' },
    { id: '4', platform: 'Facebook', text: 'We are live! Let us know what platforms your marketing agency uses most. 👇', time: '09:00 AM', day: 'Thu' },
  ]);

  // Unified Inbox States
  const [inboxComments, setInboxComments] = useState([
    { id: '1', author: 'Sarah Jenkins', avatar: 'SJ', platform: 'Instagram', comment: 'Loving the clean visual design of this! Can we schedule reels?', status: 'pending', time: '5m ago' },
    { id: '2', author: 'Mark Dev', avatar: 'MD', platform: 'LinkedIn', comment: 'Is there a developer API available for Custom Enterprise integrations?', status: 'pending', time: '12m ago' },
    { id: '3', author: 'Chloe Grace', avatar: 'CG', platform: 'X', comment: 'Finally! A scheduler that doesnt crash when importing bulk CSV sheets.', status: 'approved', time: '2h ago' },
  ]);

  useEffect(() => {
    const handle = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(handle);
  }, []);

  const handleGenerateCaption = async () => {
    if (!composerTopic.trim()) return;
    setIsGenerating(true);
    setGeneratedCaption('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: composerPlatform,
          topic: composerTopic,
          tone: composerTone,
        }),
      });

      const data = await response.json();
      if (response.ok && data.caption) {
        setGeneratedCaption(data.caption);
      } else {
        setGeneratedCaption('Failed to generate caption. Falling back to draft format.');
      }
    } catch (err) {
      console.error(err);
      setGeneratedCaption('An error occurred. Check your network connection.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddToCalendar = () => {
    if (!generatedCaption) return;
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const randomDay = days[Math.floor(Math.random() * days.length)];
    const randomTime = `${Math.floor(Math.random() * 4) + 9}:00 ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    
    const newPost: Post = {
      id: Date.now().toString(),
      platform: composerPlatform,
      text: generatedCaption,
      time: randomTime,
      day: randomDay,
    };

    setPosts([newPost, ...posts]);
    setGeneratedCaption('');
    setComposerTopic('');
    
    // Switch to Calendar Tab to show success
    setActiveTab('calendar');
  };

  const handleApproveComment = (id: string) => {
    setInboxComments(inboxComments.map(c => c.id === id ? { ...c, status: 'approved' } : c));
  };

  const handleTrashPost = (id: string) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  // Recharts Mock Data
  const analyticsData = [
    { name: 'Mon', Reach: 4200, Clicks: 240, Eng: 380 },
    { name: 'Tue', Reach: 5100, Clicks: 310, Eng: 420 },
    { name: 'Wed', Reach: 7800, Clicks: 490, Eng: 690 },
    { name: 'Thu', Reach: 6200, Clicks: 380, Eng: 510 },
    { name: 'Fri', Reach: 9400, Clicks: 610, Eng: 840 },
    { name: 'Sat', Reach: 11000, Clicks: 750, Eng: 990 },
    { name: 'Sun', Reach: 12500, Clicks: 890, Eng: 1120 },
  ];

  const heatmapData = [
    { day: 'Mon', hours: [20, 40, 80, 95, 60, 30] },
    { day: 'Tue', hours: [30, 50, 85, 90, 75, 40] },
    { day: 'Wed', hours: [45, 70, 90, 100, 80, 50] },
    { day: 'Thu', hours: [35, 60, 80, 90, 70, 45] },
    { day: 'Fri', hours: [50, 80, 95, 100, 90, 60] },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'composer':
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Form Side */}
            <div className="md:col-span-7 space-y-4">
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl w-fit">
                {(['X', 'LinkedIn', 'Instagram', 'Facebook'] as const).map((plat) => (
                  <button
                    key={plat}
                    onClick={() => setComposerPlatform(plat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                      composerPlatform === plat
                        ? 'bg-violet-600 text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    {plat === 'Instagram' && <Instagram className="w-3.5 h-3.5" />}
                    {plat === 'LinkedIn' && <Linkedin className="w-3.5 h-3.5" />}
                    {plat === 'X' && <Twitter className="w-3.5 h-3.5" />}
                    {plat === 'Facebook' && <Facebook className="w-3.5 h-3.5" />}
                    <span>{plat}</span>
                  </button>
                ))}
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                  What is this post promoting?
                </label>
                <textarea
                  value={composerTopic}
                  onChange={(e) => setComposerTopic(e.target.value)}
                  placeholder="Enter custom keywords or launch goals to let Gemini compose content..."
                  className="w-full h-24 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-violet-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    Tone / Persona
                  </label>
                  <select
                    value={composerTone}
                    onChange={(e) => setComposerTone(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500"
                  >
                    <option>Engaging and witty</option>
                    <option>Professional and educational</option>
                    <option>Bold and revolutionary</option>
                    <option>Informative and clean</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1.5">
                    Visual Attachment
                  </label>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setComposerImage('https://picsum.photos/seed/office/600/400')}
                      className="flex-1 py-2 px-3 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] rounded-lg text-slate-500 dark:text-slate-400 font-semibold"
                    >
                      Image Preset A
                    </button>
                    <button 
                      onClick={() => setComposerImage('https://picsum.photos/seed/creative/600/400')}
                      className="flex-1 py-2 px-3 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-[10px] rounded-lg text-slate-500 dark:text-slate-400 font-semibold"
                    >
                      Image Preset B
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={handleGenerateCaption}
                  disabled={isGenerating}
                  className="flex-1 py-2.5 px-4 bg-violet-600 hover:bg-violet-700 disabled:bg-violet-600/60 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer shadow-md shadow-violet-500/10"
                >
                  <Sparkles className={`w-3.5 h-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                  <span>{isGenerating ? 'AI Writing Caption...' : 'Generate AI Caption with Gemini'}</span>
                </button>
              </div>

              {/* Live Gemini Output Draft */}
              {generatedCaption && (
                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-950/20 border border-violet-500/10 space-y-2 animate-fadeIn">
                  <div className="flex justify-between items-center text-[10px] font-bold text-violet-600 dark:text-violet-400">
                    <span>GEMINI CAPTION SUGGESTION</span>
                    <span>Tone: {composerTone}</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {generatedCaption}
                  </p>
                  <button
                    onClick={handleAddToCalendar}
                    className="w-full mt-2 py-1.5 px-3 bg-violet-600 text-white text-[11px] font-bold rounded-lg hover:bg-violet-700 transition cursor-pointer"
                  >
                    Insert to Calendar & Queue Post
                  </button>
                </div>
              )}
            </div>

            {/* Simulated Live Post Preview Pane */}
            <div className="md:col-span-5 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800/80 p-5 space-y-4">
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold">
                <span>SIMULATED FEED PREVIEW</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 text-[9px]">Live Rendering</span>
              </div>

              {/* Main Simulated Mock */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm">
                <div className="p-3.5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/50">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs font-bold">SF</div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100">SocialFlow Hub</div>
                      <div className="text-[9px] text-slate-400 flex items-center gap-1">
                        <span>Sponsored</span>
                        <Clock className="w-2.5 h-2.5" />
                      </div>
                    </div>
                  </div>
                  {composerPlatform === 'Instagram' && <Instagram className="w-4 h-4 text-pink-500" />}
                  {composerPlatform === 'LinkedIn' && <Linkedin className="w-4 h-4 text-blue-500" />}
                  {composerPlatform === 'X' && <Twitter className="w-4 h-4 text-slate-400" />}
                  {composerPlatform === 'Facebook' && <Facebook className="w-4 h-4 text-blue-600" />}
                </div>

                {/* Attached Visual */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-200">
                  <img src={composerImage} alt="Post Visual" className="object-cover w-full h-full" />
                </div>

                {/* Copy Text */}
                <div className="p-3.5 space-y-2">
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed min-h-[50px] line-clamp-4">
                    {generatedCaption || composerTopic || "Your generated caption preview displays dynamically here..."}
                  </p>
                  <div className="flex items-center gap-4 text-[10px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/50">
                    <span className="cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 font-semibold">❤️ Like</span>
                    <span className="cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 font-semibold">💬 Comment</span>
                    <span className="cursor-pointer hover:text-slate-600 dark:hover:text-slate-300 font-semibold">🔗 Share</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'calendar':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Active Queue Calendar View
              </h4>
              <span className="text-[10px] text-violet-500 font-semibold">Total scheduled: {posts.length}</span>
            </div>

            {/* Grid for Calendar columns (Mon - Fri) */}
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => {
                const dayPosts = posts.filter((p) => p.day === day);
                return (
                  <div key={day} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/50 min-h-[160px]">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{day}</span>
                      <span className="text-[9px] text-slate-400 px-1.5 py-0.2 bg-slate-200 dark:bg-slate-800 rounded">
                        {dayPosts.length} posts
                      </span>
                    </div>

                    <div className="space-y-2">
                      {dayPosts.map((post) => (
                        <div
                          key={post.id}
                          className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm relative group hover:border-violet-500/40 transition duration-200"
                        >
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[9px] text-slate-400 flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5 text-violet-500" />
                              <span>{post.time}</span>
                            </span>
                            {post.platform === 'Instagram' && <Instagram className="w-3 h-3 text-pink-500" />}
                            {post.platform === 'LinkedIn' && <Linkedin className="w-3 h-3 text-blue-500" />}
                            {post.platform === 'X' && <Twitter className="w-3 h-3 text-slate-400" />}
                            {post.platform === 'Facebook' && <Facebook className="w-3 h-3 text-blue-600" />}
                          </div>
                          <p className="text-[10px] text-slate-600 dark:text-slate-400 line-clamp-3">
                            {post.text}
                          </p>
                          <button
                            onClick={() => handleTrashPost(post.id)}
                            className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 p-1 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950 rounded text-red-500 transition"
                          >
                            <Trash2 className="w-2.5 h-2.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/60">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block">Consolidated Reach</span>
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1 block">48.2k</span>
                <span className="text-[9px] text-emerald-500 font-semibold block mt-1">▲ 14.5% versus last week</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/60">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block">Total Link Clicks</span>
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1 block">3,480</span>
                <span className="text-[9px] text-emerald-500 font-semibold block mt-1">▲ 22.1% versus last week</span>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/60">
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block">Conversion Rate</span>
                <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mt-1 block">4.92%</span>
                <span className="text-[9px] text-cyan-400 font-semibold block mt-1">Optimal brand status achieved</span>
              </div>
            </div>

            {/* Charts rendering with hydration protection */}
            {mounted && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Follower Reach Area Chart */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 h-[220px]">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block mb-3">Weekly Reach Performance</span>
                  <ResponsiveContainer width="100%" height="85%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorReach" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '10px', color: '#fff' }} />
                      <Area type="monotone" dataKey="Reach" stroke="#7C3AED" strokeWidth={2} fillOpacity={1} fill="url(#colorReach)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Click Rates Bar Chart */}
                <div className="p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 h-[220px]">
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 block mb-3">Post Link Clicks Analysis</span>
                  <ResponsiveContainer width="100%" height="85%">
                    <BarChart data={analyticsData}>
                      <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip contentStyle={{ background: '#0f172a', border: 'none', borderRadius: '8px', fontSize: '10px', color: '#fff' }} />
                      <Bar dataKey="Clicks" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Posting Times Heatmap */}
            <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-100 dark:border-slate-800/60">
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Follower Activity Heatmap (Best Posting Times)</span>
                <span className="text-[10px] flex items-center gap-1 text-amber-500">
                  <Flame className="w-3.5 h-3.5 fill-amber-500" />
                  <span>Peak Activity at 12:00 PM - 3:00 PM</span>
                </span>
              </div>
              <div className="space-y-1.5 font-mono text-[9px]">
                {heatmapData.map((row) => (
                  <div key={row.day} className="flex items-center gap-2">
                    <span className="w-8 font-bold text-slate-400">{row.day}</span>
                    <div className="flex-1 grid grid-cols-6 gap-1">
                      {row.hours.map((val, idx) => {
                        let bg = 'bg-slate-200 dark:bg-slate-900';
                        if (val > 80) bg = 'bg-violet-600';
                        else if (val > 60) bg = 'bg-violet-400';
                        else if (val > 40) bg = 'bg-violet-200 dark:bg-violet-950/50';
                        return (
                          <div
                            key={idx}
                            title={`Engagement intensity: ${val}%`}
                            className={`h-4 rounded ${bg} transition duration-200 hover:scale-105`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
                <div className="flex justify-between text-slate-400 pt-1 text-[8px]">
                  <span>9:00 AM</span>
                  <span>12:00 PM</span>
                  <span>3:00 PM</span>
                  <span>6:00 PM</span>
                  <span>9:00 PM</span>
                  <span>12:00 AM</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'inbox':
        return (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Unified Inbox List */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold mb-1">
                <span>INBOX COMMENTS ({inboxComments.filter(c => c.status === 'pending').length} PENDING)</span>
                <span className="text-violet-500 cursor-pointer hover:underline">Mark all approved</span>
              </div>

              <div className="space-y-2">
                {inboxComments.map((comment) => (
                  <div
                    key={comment.id}
                    className="p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl relative group transition hover:border-violet-500/30"
                  >
                    <div className="flex gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400 flex items-center justify-center text-xs font-bold shrink-0">
                        {comment.avatar}
                      </div>
                      <div className="space-y-1 pr-12">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-100">{comment.author}</span>
                          <span className="text-[9px] text-slate-400">{comment.time}</span>
                          {comment.platform === 'Instagram' && <Instagram className="w-3 h-3 text-pink-500" />}
                          {comment.platform === 'LinkedIn' && <Linkedin className="w-3 h-3 text-blue-500" />}
                          {comment.platform === 'X' && <Twitter className="w-3 h-3 text-slate-400" />}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {comment.comment}
                        </p>
                      </div>
                    </div>

                    {/* Pending Action Controls */}
                    {comment.status === 'pending' ? (
                      <button
                        onClick={() => handleApproveComment(comment.id)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 py-1 px-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer transition shadow-sm"
                      >
                        <Check className="w-3 h-3" />
                        <span>Approve</span>
                      </button>
                    ) : (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-500 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>Approved</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Team Workspace Workflow Gate */}
            <div className="md:col-span-6 bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 space-y-4">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                Workflow Approvals & Client Collab
              </span>

              <div className="p-3.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400">ACTIVE CLIENT WORKSPACE</span>
                  <span className="px-2 py-0.5 rounded bg-violet-500/10 text-violet-500 text-[9px] font-bold">Client Review Gate</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {"\"Ensure all upcoming visual posts for the August Launch Campaign require direct approval verification from "}<span className="text-slate-900 dark:text-slate-200 font-bold">Aura Media Partners</span>{".\""}
                </p>
                <div className="flex items-center gap-1.5 p-2 bg-slate-50 dark:bg-slate-950 rounded border border-slate-100 dark:border-slate-800/50">
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-[10px] text-slate-500">Auto-reject posts flagged with negative sentiment</span>
                </div>
              </div>

              <div className="p-3 bg-violet-600/5 border border-violet-500/10 rounded-xl text-[11px] text-slate-500 dark:text-slate-400 flex gap-2.5 items-start leading-relaxed">
                <Sparkles className="w-4 h-4 text-violet-500 shrink-0" />
                <p>
                  {"Our smart approval workflow automatically emails and notifies your clients, prompting them with customized click-to-verify pages that don't require workspace logins."}
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <section id="demo-section" className="py-24 bg-white dark:bg-bg-dark border-b border-slate-100 dark:border-slate-800 scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-600 dark:text-violet-400">
            Interactive Product Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight font-display text-slate-900 dark:text-slate-100 mt-3">
            Experience the SocialFlow Workspace
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
            {"Don't just take our word for it. Try our fully functional live dashboard components below. Compose content with Gemini AI, verify the calendar queue, inspect analytics, or approve replies."}
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="border border-slate-200 dark:border-slate-800 shadow-2xl rounded-3xl bg-white dark:bg-slate-900 overflow-hidden">
          
          {/* Top simulated browser bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-400 font-mono ml-4 truncate max-w-[180px]">app.socialflow.co/demo</span>
            </div>

            {/* App Level Navigation Tabs */}
            <div className="flex items-center gap-1 mt-3 sm:mt-0 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('composer')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'composer'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Post Composer</span>
              </button>
              <button
                onClick={() => setActiveTab('calendar')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'calendar'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Content Calendar</span>
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'analytics'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>Analytics Suite</span>
              </button>
              <button
                onClick={() => setActiveTab('inbox')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap cursor-pointer ${
                  activeTab === 'inbox'
                    ? 'bg-violet-600 text-white shadow-md'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Unified Inbox & Teams</span>
              </button>
            </div>
          </div>

          {/* Active Work Area Content */}
          <div className="p-6 sm:p-8 bg-white dark:bg-slate-900">
            {renderTabContent()}
          </div>
        </div>

      </div>
    </section>
  );
}
