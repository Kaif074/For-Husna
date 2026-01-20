import StartScreen from './pages/StartScreen';
import MessageScreen from './pages/MessageScreen';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Start',
    path: '/',
    element: <StartScreen />
  },
  {
    name: 'Messages',
    path: '/messages',
    element: <MessageScreen />
  }
];

export default routes;
