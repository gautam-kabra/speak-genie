import React, { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { AudioPlayerScreen } from './components/AudioPlayerScreen';
import { QuizScreen } from './components/QuizScreen';
import { Screen, Story } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const handleStorySelect = (story: Story) => {
    setSelectedStory(story);
    navigateTo(Screen.PLAYER);
  };

  const goBack = () => {
    setCurrentScreen(Screen.HOME);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-sans text-gray-800 dark:text-gray-100 transition-colors duration-300">
      {currentScreen === Screen.HOME && (
        <HomeScreen onNavigate={navigateTo} onStorySelect={handleStorySelect} />
      )}
      {currentScreen === Screen.PLAYER && (
        <AudioPlayerScreen
          onNavigate={navigateTo}
          onBack={goBack}
          selectedStory={selectedStory}
        />
      )}
      {currentScreen === Screen.QUIZ && (
        <div className="flex justify-center items-start pt-4 pb-20 sm:pt-10 min-h-screen">
          <QuizScreen onNavigate={navigateTo} onBack={goBack} />
        </div>
      )}
    </div>
  );
}

export default App;