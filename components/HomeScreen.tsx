import React from 'react';
import { NavigationProps, Screen } from '../types';

import AudioStory1 from "@/assets/audio/choosing_the_right_path.jpg";
import AudioStory2 from "@/assets/audio/the_fountain_and_the_mayor.jpg";
import AudioStory3 from "@/assets/audio/the_lesson_of_sap.jpg";
import AudioStory4 from "@/assets/audio/friendship_and_courage.jpg";

import Human1 from "@/assets/humans/favorite_humans.jpg";
import Human2 from "@/assets/humans/hobbies.jpg";

import AI1 from "@/assets/talk with ai/doraemon.jpg";
import AI2 from "@/assets/talk with ai/spiderman.jpg";

import ProfilePicture from "@/assets/learner.jpg"

const STORIES = [
    { title: "CHOOSING THE RIGHT PATH", img: AudioStory1, caption: "Choosing the Right Path" },
    { title: "THE FOUNTAIN AND THE MAYOR", img: AudioStory2, caption: "The Fountain and the Mayor" },
    { title: "THE LESSON OF SAP", img: AudioStory3, caption: "The Lesson Sap" },
    { title: "FRIENDSHIP AND COURAGE", img: AudioStory4, caption: "Friendship and Courage" }
];

const CATEGORIES = [
    { icon: "videocam", color: "text-blue-500", border: "border-blue-50", label: "Video\nLearning" },
    { icon: "call", color: "text-blue-400", border: "border-orange-50", label: "Peer Calls", badge: true },
    { icon: "menu_book", color: "text-red-400", border: "border-red-50", label: "Stories" },
    { icon: "face", color: "text-red-600", border: "border-pink-50", label: "AI Calls" },
];

const NAV_ITEMS = [
    { icon: "home", label: "Home", active: true },
    { icon: "emoji_events", label: "Learn", screen: Screen.QUIZ },
    { icon: "call", label: "Call" },
    { icon: "person", label: "Profile" },
];

const HUMAN_PRACTICE = [
    { img: Human1, title: "Favorite Animals", sub: "Talk about your favorite animals and pets", badge: "Be first!", btn: "Join & Start Call" },
    { img: Human2, title: "Hobbies", sub: "Share your hobbies", btn: "Join & Start Call", transparentBtn: true },
];

const AI_PRACTICE = [
    { src: AI1, label: "Talk with Doraemon", bg: "bg-sky-100 dark:bg-sky-900", glow: "bg-sky-300" },
    { src: AI2, label: "Talk with Doraemon", bg: "bg-red-100 dark:bg-red-900", glow: "bg-red-300" }
];


const SectionHeader = ({ icon, colorIcon, bgIcon, title, showAll }: any) => (
    <div className="flex justify-between items-end px-1 md:px-0 mb-4 md:mb-6">
        <div className="flex items-center space-x-3">
            <div className={`p-2 ${bgIcon} rounded-lg md:rounded-xl`}>
                <span className={`material-icons-round ${colorIcon} text-xl md:text-2xl`}>{icon}</span>
            </div>
            <h2 className="text-lg md:text-2xl font-bold text-gray-800 dark:text-white">{title}</h2>
        </div>
        {showAll && (
            <button className="text-xs md:text-sm font-bold text-primary flex items-center hover:text-primary-dark hover:translate-x-1 transition-all">
                Show all <span className="material-icons-round text-sm md:text-lg ml-1">arrow_forward</span>
            </button>
        )}
    </div>
);

const ScrollSection = ({ title, icon, color, bg, children, showAll, pb = "pb-4" }: any) => (
    <div>
        <SectionHeader title={title} icon={icon} colorIcon={color} bgIcon={bg} showAll={showAll} />
        <div className={`flex space-x-4 md:space-x-8 overflow-x-auto scrollbar-hide md:scrollbar-default -mx-5 px-5 md:mx-0 md:px-0 snap-x snap-proximity ${pb}`}>
            {children}
        </div>
    </div>
);

const UserStatsHeader = () => (
    <div className="bg-primary pt-8 pb-16 px-6 md:px-10 relative rounded-b-[3rem] md:rounded-3xl shadow-glow md:mb-12 transition-all duration-300">
        <div className="flex justify-between items-center mb-6 md:mb-8">
            <div className="flex items-center space-x-4">
                <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-white/20 overflow-hidden bg-pink-300 shadow-md">
                    <img alt="Profile" className="w-full h-full object-cover" src={ProfilePicture} />
                </div>
                <div>
                    <p className="text-green-100 text-xs md:text-sm font-semibold tracking-wide">Welcome Back</p>
                    <h1 className="text-white text-xl md:text-3xl font-bold">Lorenzo</h1>
                </div>
            </div>
            <div className="flex items-center space-x-3">
                <button className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-sm hover:bg-white/30 transition">
                    <span className="material-icons-round text-sm md:text-base">dark_mode</span>
                </button>
                <div className="bg-white/20 backdrop-blur-sm px-3 md:px-4 py-1.5 rounded-full flex items-center space-x-2 border border-white/10">
                    <span className="material-icons-round text-yellow-300 text-sm md:text-lg">diamond</span>
                    <span className="text-white font-bold text-sm md:text-base">2,403</span>
                </div>
            </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 md:p-6 text-white relative overflow-hidden md:max-w-2xl">
            <div className="absolute -right-6 -top-6 w-24 h-24 bg-accent-green/20 rounded-full blur-xl" />
            <div className="flex items-center space-x-4 w-full">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white/40 flex items-center justify-center font-bold text-sm md:text-base bg-white/10 shadow-inner">L3</div>
                <div className="flex-1">
                    <div className="flex justify-between text-xs md:text-sm font-semibold mb-2 text-green-50">
                        <span>XP PROGRESS <span className="text-green-200 text-[10px] ml-1">●</span></span>
                        <span>Next: L4</span>
                    </div>
                    <div className="h-2 w-full bg-black/20 rounded-full overflow-hidden backdrop-blur-sm">
                        <div className="h-full bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" style={{ width: "42%" }} />
                    </div>
                    <div className="text-[10px] md:text-xs text-green-100 mt-1.5 font-medium flex justify-between">
                        <span>420 XP</span><span>1000 XP</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

export const HomeScreen: React.FC<NavigationProps> = ({ onNavigate, onStorySelect }) => {
    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-background-light dark:bg-background-dark font-sans text-gray-800 dark:text-gray-100 transition-colors duration-300">
            
            <aside className="hidden md:flex flex-col w-72 bg-white dark:bg-surface-dark border-r border-gray-100 dark:border-gray-800 h-screen sticky top-0 z-50 p-6 shadow-sm">
                <div className="flex items-center space-x-3 mb-12 px-2 text-primary font-bold text-2xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <span className="material-icons-round text-primary text-2xl">school</span>
                    </div>
                    <span>Speak Genie</span>
                </div>
                <nav className="space-y-3 flex-1">
                    {NAV_ITEMS.map((item, idx) => (
                        <button key={idx} onClick={() => item.screen && onNavigate(item.screen)}
                            className={`w-full flex items-center space-x-4 px-4 py-3.5 rounded-xl font-medium transition-all group ${item.active ? 'bg-primary/10 text-primary font-bold shadow-sm' : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-gray-400'}`}>
                            <span className={`material-icons-round text-xl ${!item.active && 'group-hover:text-gray-700 dark:group-hover:text-gray-200'}`}>{item.icon}</span>
                            <span className="text-base">{item.label}</span>
                        </button>
                    ))}
                </nav>
                <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-700">
                    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-4 text-white shadow-lg shadow-green-500/20 mb-6">
                        <div className="flex justify-between items-start mb-2"><span className="font-bold text-sm">Pro Plan</span><span className="bg-white/20 text-[10px] px-2 py-0.5 rounded font-bold">ACTIVE</span></div>
                        <p className="text-xs text-green-50 mb-3">Upgrade for unlimited AI calls.</p>
                        <button className="w-full bg-white text-primary text-xs font-bold py-2 rounded-lg hover:bg-green-50 transition">View Details</button>
                    </div>
                </div>
            </aside>

            <main className="flex-1 w-full md:h-screen md:overflow-y-auto">
                <div className="w-full max-w-md md:max-w-7xl mx-auto md:p-8">
                    
                    <UserStatsHeader />

                    <div className="px-5 md:px-0 -mt-8 md:-mt-0 relative z-10 space-y-8 md:space-y-12 pb-32 md:pb-12">
                        
                        <div className="grid grid-cols-4 md:flex md:justify-start md:gap-8 gap-2">
                            {CATEGORIES.map((cat, idx) => (
                                <div key={idx} className="flex flex-col items-center group cursor-pointer md:w-28">
                                    <div className={`w-16 h-16 md:w-20 md:h-20 rounded-[2rem] bg-white dark:bg-gray-800 shadow-soft flex items-center justify-center mb-3 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 border-2 ${cat.border} dark:border-gray-700 relative`}>
                                        <span className={`material-icons-round ${cat.color} text-3xl md:text-4xl`}>{cat.icon}</span>
                                        {cat.badge && <div className="absolute top-3 right-3 md:top-4 md:right-4 w-3 h-3 md:w-4 md:h-4 bg-red-400 rounded-full border-2 border-white dark:border-gray-800 animate-pulse" />}
                                    </div>
                                    <span className="text-[11px] md:text-sm font-bold text-gray-600 dark:text-gray-300 text-center leading-tight whitespace-pre-line group-hover:text-primary transition-colors">{cat.label}</span>
                                </div>
                            ))}
                        </div>

                        <ScrollSection title="Audio Stories" icon="auto_stories" bg="bg-green-100 dark:bg-green-900/30" color="text-green-600 dark:text-green-400" showAll pb="pb-6">
                            {STORIES.map((s, idx) => (
                                <div key={idx} className="flex-shrink-0 w-32 md:w-48 flex flex-col space-y-3 group cursor-pointer snap-start" onClick={() => onStorySelect?.(s as any)}>
                                    <div className="h-44 md:h-64 w-full rounded-2xl overflow-hidden relative shadow-md group-hover:shadow-xl group-hover:translate-y-[-4px] transition-all duration-300">
                                        <img alt={s.caption} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" src={s.img} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute bottom-3 left-3 right-3"><h3 className="text-white text-xs md:text-sm font-bold leading-tight drop-shadow-md line-clamp-2">{s.title}</h3></div>
                                        <div className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300"><span className="material-icons-round text-primary text-lg">play_arrow</span></div>
                                    </div>
                                    <p className="text-[10px] md:text-sm font-semibold text-gray-600 dark:text-gray-400 text-center leading-tight px-1 group-hover:text-primary transition-colors">{s.caption}</p>
                                </div>
                            ))}
                        </ScrollSection>

                        <ScrollSection title="Practice with Humans" icon="call" bg="bg-purple-100 dark:bg-purple-900/30" color="text-purple-500">
                            {HUMAN_PRACTICE.map((card, idx) => (
                                <div key={idx} className="flex-shrink-0 w-64 md:w-80 h-36 md:h-48 rounded-2xl overflow-hidden relative shadow-md group cursor-pointer snap-start hover:shadow-lg transition-shadow">
                                    <img alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={card.img} />
                                    <div className={`absolute inset-0 ${card.transparentBtn ? 'bg-black/50 group-hover:bg-black/40' : 'bg-black/40 group-hover:bg-black/30'} transition-colors`} />
                                    {card.badge && <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-white border border-white/30">{card.badge}</div>}
                                    <div className="absolute bottom-3 left-3 right-3">
                                        <h3 className="text-white font-bold text-sm md:text-lg mb-0.5">{card.title}</h3>
                                        <p className="text-white/90 text-[10px] md:text-xs mb-3">{card.sub}</p>
                                        <button className={`w-full ${card.transparentBtn ? 'bg-white/30 backdrop-blur-sm text-white border border-white/50 hover:bg-white/40' : 'bg-white text-green-600 hover:bg-gray-50'} text-xs md:text-sm font-bold py-2 rounded-lg shadow-sm transition transform active:scale-95`}>{card.btn}</button>
                                    </div>
                                </div>
                            ))}
                        </ScrollSection>

                        <ScrollSection title="Practice with AI" icon="smart_toy" bg="bg-pink-100 dark:bg-pink-900/30" color="text-pink-500">
                            {AI_PRACTICE.map((item, idx) => (
                                <div key={idx} className="flex-shrink-0 w-36 md:w-44 group cursor-pointer">
                                    <div className={`h-36 md:h-44 w-full rounded-2xl ${item.bg} flex items-center justify-center mb-3 relative overflow-hidden transition-transform hover:scale-105 duration-300`}>
                                        <div className={`w-20 h-20 ${item.glow} rounded-full blur-2xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2`} />
                                        <img alt={item.label} className="w-24 md:w-32 h-auto relative z-10 drop-shadow-xl" src={item.src} />
                                    </div>
                                    <p className="text-[11px] md:text-sm font-bold text-gray-600 dark:text-gray-300 text-center group-hover:text-primary transition-colors">{item.label}</p>
                                </div>
                            ))}
                        </ScrollSection>
                    </div>
                </div>
            </main>

            <div className="md:hidden fixed bottom-0 left-0 right-0 w-full bg-white dark:bg-surface-dark border-t border-gray-100 dark:border-gray-700 py-3 px-6 flex justify-between items-center z-50">
                {NAV_ITEMS.map((item, idx) => (
                    <button key={idx} onClick={() => item.screen && onNavigate(item.screen)} className={`flex flex-col items-center space-y-1 transition ${item.active ? 'text-primary' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}>
                        <div className={item.active ? "w-10 h-8 rounded-full flex items-center justify-center bg-green-50 dark:bg-green-900/30" : ""}>
                            <span className="material-icons-round text-2xl">{item.icon}</span>
                        </div>
                        <span className="text-[10px] font-medium">{item.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};