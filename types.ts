/// <reference types="vite/client" />

export enum Screen {
  HOME = 'HOME',
  PLAYER = 'PLAYER',
  QUIZ = 'QUIZ',
}

export interface Story {
  title: string;
  caption: string;
  img: string;
  description: string;
}

export interface NavigationProps {
  onNavigate: (screen: Screen) => void;
  onBack?: () => void;
  onStorySelect?: (story: Story) => void;
  selectedStory?: Story | null;
}