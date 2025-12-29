import React from 'react';
import { NavigationProps, Screen } from '../types';
import AudioStory4 from "@/assets/audio/friendship_and_courage.jpg";

const DEFAULT_STORY = {
    title: "FRIENDSHIP AND COURAGE",
    caption: "Friendship and Courage",
    img: AudioStory4,
    description: "A heartwarming story about friendship and courage in the winter forest."
};

const MEDIA_CONTROLS = [
    { icon: 'skip_previous', size: 'text-4xl md:text-5xl', wrapper: 'text-gray-800 dark:text-white hover:text-primary transition-colors' },
    { icon: 'play_arrow', size: 'text-4xl md:text-5xl ml-1', wrapper: 'w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-xl hover:scale-105 transition-all duration-300' },
    { icon: 'skip_next', size: 'text-4xl md:text-5xl', wrapper: 'text-gray-800 dark:text-white hover:text-primary transition-colors' },
];

export const AudioPlayerScreen: React.FC<NavigationProps> = ({ onBack, onNavigate, selectedStory }) => {
    const { caption, description, img } = selectedStory || DEFAULT_STORY;

    return (
        <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 md:items-center md:justify-center md:py-8">
            <div className="w-full h-screen md:h-auto max-w-md md:max-w-6xl md:bg-white md:dark:bg-surface-dark md:rounded-[3rem] md:shadow-2xl md:p-12 md:flex md:items-stretch md:gap-16 relative z-10 bg-transparent flex flex-col md:flex-row overflow-hidden md:min-h-[600px] md:max-h-[85vh]">
                
                <div className="w-full md:hidden absolute top-0 left-0 right-0 h-3/4 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none z-0"></div>

                <header className="px-6 pt-8 pb-4 flex items-center justify-between w-full md:absolute md:top-8 md:left-12 md:right-12 md:w-auto md:px-0 md:pt-0 z-20">
                    <button onClick={onBack} className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 md:bg-gray-100 md:dark:bg-gray-700 text-text-light dark:text-text-dark shadow-sm hover:shadow-md transition-all hover:scale-105 group">
                        <span className="material-icons-round group-hover:-translate-x-0.5 transition-transform">arrow_back</span>
                    </button>
                    
                    <h1 className="text-xs font-bold tracking-[0.2em] text-text-muted-light dark:text-text-muted-dark uppercase md:text-sm">
                        Now Playing
                    </h1>
                    
                    <div className="flex items-center space-x-3">
                        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 md:bg-gray-100 md:dark:bg-gray-700 text-text-light dark:text-text-dark shadow-sm hover:shadow-md transition-shadow">
                            <span className="material-icons-round text-xl">playlist_play</span>
                        </button>
                        <button className="relative w-10 h-10 flex items-center justify-center rounded-full bg-primary text-white shadow-glow hover:shadow-md transition-shadow">
                            <span className="material-icons-round text-xl">assignment_turned_in</span>
                            <span className="absolute -top-1 -right-1 bg-yellow-400 text-black text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full border-2 border-white dark:border-gray-800">7</span>
                        </button>
                    </div>
                </header>

                <div className="w-full md:w-1/2 px-6 md:px-0 mt-4 md:mt-20 md:mb-12 flex flex-col justify-center items-center relative z-10">
                    <div className="relative aspect-square w-full max-w-[320px] md:max-w-full rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20 md:shadow-none md:ring-0 image-container group">
                        <img alt={caption} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000" src={img} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none md:hidden"></div>
                    </div>
                </div>

                <div className="w-full md:w-1/2 px-8 md:px-0 flex flex-col flex-1 md:h-full md:justify-center md:pt-20 md:pb-12 z-20 bg-background-light dark:bg-background-dark md:bg-transparent rounded-t-[2.5rem] md:rounded-none mt-6 md:mt-0 pt-8 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] md:shadow-none">
                    <div className="flex items-start justify-between mb-6 md:mb-8">
                        <div className="flex-1 pr-4">
                            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight mb-2 md:mb-4 line-clamp-2">{caption}</h2>
                            <p className="text-sm md:text-lg text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 md:line-clamp-none">{description}</p>
                        </div>
                        <button className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all">
                            <span className="material-icons-round text-2xl">favorite_border</span>
                        </button>
                    </div>

                    <div className="mb-8 md:mb-auto">
                        <button onClick={() => onNavigate(Screen.QUIZ)} className="w-full py-4 px-5 bg-primary hover:bg-primary-dark text-white rounded-2xl shadow-lg hover:shadow-green-500/30 transition-all duration-300 flex items-center justify-between group transform active:scale-[0.98]">
                            <div className="flex items-center">
                                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                    <span className="material-icons-round md:text-2xl">quiz</span>
                                </div>
                                <div className="text-left">
                                    <span className="block font-bold text-sm md:text-base">Take the Quiz</span>
                                    <span className="block text-xs text-green-100 font-medium">Test your understanding</span>
                                </div>
                            </div>
                            <span className="material-icons-round opacity-60 group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
                        </button>
                    </div>

                    <div className="mt-auto pb-8 md:pb-0">
                        <div className="mb-3 md:mb-6 group">
                            <div className="relative h-1.5 md:h-2 bg-gray-200 dark:bg-gray-700 rounded-full w-full cursor-pointer">
                                <div className="absolute top-0 left-0 h-full bg-primary rounded-full w-1/3 group-hover:bg-primary-dark transition-colors"></div>
                                <div className="absolute top-1/2 left-1/3 w-4 h-4 bg-white border-[3px] border-primary rounded-full transform -translate-y-1/2 -translate-x-1/2 shadow-md scale-0 group-hover:scale-100 transition-transform duration-200"></div>
                            </div>
                            <div className="flex justify-between mt-2 text-xs md:text-sm font-bold text-gray-400 dark:text-gray-500">
                                <span className="text-gray-800 dark:text-white">0:00</span>
                                <span>2:18</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <button className="text-gray-400 dark:text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors">
                                <span className="material-icons-round text-2xl md:text-3xl">shuffle</span>
                            </button>
                            
                            <div className="flex items-center space-x-4 md:space-x-8">
                                {MEDIA_CONTROLS.map((ctrl, i) => (
                                    <button key={i} className={ctrl.wrapper}>
                                        <span className={`material-icons-round ${ctrl.size}`}>{ctrl.icon}</span>
                                    </button>
                                ))}
                            </div>

                            <button className="text-gray-400 dark:text-gray-500 hover:text-gray-800 dark:hover:text-white transition-colors">
                                <span className="material-icons-round text-2xl md:text-3xl">repeat</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};