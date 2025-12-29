import React, { useState } from 'react';
import { NavigationProps } from '../types';

const SUGGESTIONS = [
    "My Best Friend", "Cricket Basics", "Solar System", "Healthy Habits",
    "Animals & Birds", "School Picnic"
];

const DIFFICULTY_CONFIG = [
    {
        id: 'easy',
        label: 'Easy',
        icon: 'lightbulb',
        desc: 'Short sentences & gentle vocabulary.',
        style: {
            active: 'bg-green-50 border-green-200 ring-1 ring-green-200 dark:bg-green-900/20 dark:border-green-800',
            inactive: 'bg-green-50/50 border-transparent hover:bg-green-50 dark:bg-gray-800 dark:hover:bg-gray-700',
            text: 'text-green-700 dark:text-green-400',
            icon: 'text-green-600 dark:text-green-400',
            badge: 'bg-green-200 dark:bg-green-800 text-green-800 dark:text-green-100'
        }
    },
    {
        id: 'medium',
        label: 'Medium',
        icon: 'auto_awesome',
        desc: 'Everyday situations with detail.',
        style: {
            active: 'bg-[#FFF9EE] border-[#FFC107] dark:bg-orange-900/20 dark:border-orange-500',
            inactive: 'bg-[#FFF9EE]/50 border-transparent hover:bg-[#FFF9EE] dark:bg-gray-800 dark:hover:bg-gray-700',
            text: 'text-orange-600 dark:text-orange-400',
            icon: 'text-orange-500 dark:text-orange-400',
            badge: 'bg-[#FFECB3] dark:bg-orange-800 text-orange-800 dark:text-orange-100'
        }
    },
    {
        id: 'hard',
        label: 'Hard',
        icon: 'psychology',
        desc: 'Longer thinking and tricky choices.',
        style: {
            active: 'bg-purple-50 border-purple-200 ring-1 ring-purple-200 dark:bg-purple-900/20 dark:border-purple-800',
            inactive: 'bg-purple-50/50 border-transparent hover:bg-purple-50 dark:bg-gray-800 dark:hover:bg-gray-700',
            text: 'text-purple-700 dark:text-purple-400',
            icon: 'text-purple-600 dark:text-purple-400',
            badge: 'bg-purple-200 dark:bg-purple-800 text-purple-800 dark:text-purple-100'
        }
    }
] as const;

export const QuizScreen: React.FC<NavigationProps> = ({ onBack }) => {
    const [topic, setTopic] = useState('');
    const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');

    const isTopicEmpty = topic.length === 0;

    return (
        <div className="w-full max-w-md md:max-w-6xl mx-auto p-4 md:p-8 font-inter transition-all duration-300">
            <div className="mb-6 md:mb-8">
                <button
                    onClick={onBack}
                    className="flex items-center text-primary-dark font-bold hover:opacity-80 transition-colors w-fit group"
                >
                    <span className="material-icons-round mr-2 text-2xl group-hover:-translate-x-1 transition-transform">arrow_back</span>
                    <span className="text-lg">Back</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
                <div className="flex flex-col gap-6 md:gap-8">
                    <div className="bg-white dark:bg-card-dark rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-xs font-bold text-primary tracking-wide uppercase mb-3">Learn Tab</div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Craft a custom quiz</h1>
                        <p className="text-gray-500 dark:text-gray-400 text-base mb-6 leading-relaxed">
                            Pick a topic, choose difficulty, and we will build four fun questions instantly.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                                <span className="material-icons-round text-sm mr-1.5">auto_awesome</span> AI Powered
                            </span>
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                4 Questions
                            </span>
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300">
                                Instant play
                            </span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-card-dark rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700 h-full">
                        <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase mb-2">Step 1</div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Choose a topic</h2>
                        <div className="relative mb-6">
                            <input
                                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-5 py-4 text-base text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                                placeholder='e.g. "My school day" or "Planets in space"'
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                maxLength={60}
                            />
                            <span className="absolute right-4 top-5 text-xs font-medium text-gray-400">{topic.length}/60</span>
                        </div>
                        <div className="space-y-3">
                            <p className="text-sm font-medium text-gray-500">Suggestions:</p>
                            <div className="flex flex-wrap gap-2">
                                {SUGGESTIONS.map((tag) => (
                                    <button
                                        key={tag}
                                        onClick={() => setTopic(tag)}
                                        className="px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-200 transition-colors"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col gap-6 md:gap-8">
                    <div className="bg-white dark:bg-card-dark rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase mb-2">Step 2</div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Pick a challenge level</h2>
                        <div className="space-y-4">
                            {DIFFICULTY_CONFIG.map((level) => {
                                const isSelected = difficulty === level.id;
                                return (
                                    <label key={level.id} className="cursor-pointer group block relative">
                                        <input
                                            className="peer sr-only"
                                            name="difficulty"
                                            type="radio"
                                            checked={isSelected}
                                            onChange={() => setDifficulty(level.id as any)}
                                        />
                                        <div className={`p-5 rounded-2xl border transition-all duration-200 ${isSelected ? level.style.active : level.style.inactive} ${isSelected && level.id === 'medium' ? 'border-2' : ''}`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <span className={`font-bold text-lg ${level.style.text}`}>{level.label}</span>
                                                <span className={`material-icons-round text-xl ${level.style.icon}`}>{level.icon}</span>
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400">{level.desc}</p>
                                            {isSelected && (
                                                <div className={`mt-3 inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${level.style.badge}`}>
                                                    Selected
                                                </div>
                                            )}
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <div className="bg-primary rounded-3xl p-6 md:p-8 text-white shadow-lg shadow-primary/30 relative overflow-hidden">
                        <div className="absolute -right-12 -top-12 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                        <div className="relative z-10">
                            <div className="text-xs font-bold text-green-100 uppercase mb-3 tracking-wide">What you'll get</div>
                            <h3 className="text-xl font-bold mb-4">Friendly quiz with instant feedback</h3>
                            <ul className="space-y-3">
                                {['Bite-sized explanations for every answer.', 'Tone automatically matches the learner profile.'].map((item, idx) => (
                                    <li key={idx} className="flex items-start text-sm md:text-base text-white/90 font-medium">
                                        <span className="w-2 h-2 rounded-full bg-white mt-2 mr-3 flex-shrink-0"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="hidden md:block pt-2">
                        <button
                            className={`w-full py-4 rounded-xl shadow-none text-center transition-colors font-bold text-lg ${!isTopicEmpty ? 'bg-gray-300 text-gray-700 hover:bg-gray-400 cursor-pointer shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                        >
                            Generate Quiz
                        </button>
                    </div>
                </div>
            </div>

            <div className="md:hidden pt-4 pb-6 sticky bottom-0 z-20 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark">
                <button
                    className={`w-full py-4 rounded-xl shadow-none text-center transition-colors font-bold text-lg ${!isTopicEmpty ? 'bg-primary text-white hover:bg-primary-dark cursor-pointer shadow-lg shadow-primary/30' : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'}`}
                    disabled={isTopicEmpty}
                >
                    Generate Quiz
                </button>
            </div>
        </div>
    );
};