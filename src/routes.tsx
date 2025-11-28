import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import BlogPage from './pages/BlogPage';
import ROICalculatorPage from './pages/ROICalculatorPage';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Início',
    path: '/',
    element: <HomePage />,
    visible: true
  },
  {
    name: 'Projetos',
    path: '/projetos',
    element: <ProjectsPage />,
    visible: true
  },
  {
    name: 'Insights',
    path: '/blog',
    element: <BlogPage />,
    visible: true
  },
  {
    name: 'Calculadora ROI',
    path: '/calculadora-roi',
    element: <ROICalculatorPage />,
    visible: true
  }
];

export default routes;
