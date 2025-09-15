import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './main.css'
import App from './App.tsx'
import ErrorPage from "./components/error-page/error-page.tsx";
import DashboardPage from "./components/dashboard-page/dashboard-page.tsx";
import AboutPage from "./components/about-page/about-page.tsx";
import ProjectsPage from "./components/projects-page/projects-page.tsx";
import './assets/color.css';
const router = createBrowserRouter([
  {
    element: <App />,
    errorElement: <ErrorPage isVisible />,
    children: [
      { path: '/', element: <DashboardPage /> },
      { path: '/about',   element: <AboutPage /> },
      { path: '/projects',  element: <ProjectsPage /> },
      {
        path: '*',
        element: <ErrorPage code="404" message="Not found" isVisible />,
      },
    ],
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
