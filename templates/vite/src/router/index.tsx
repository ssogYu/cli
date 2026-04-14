import { createBrowserRouter } from 'react-router-dom';
import App from '@/App';
import { AppFrame } from '@/layouts/AppFrame';
import { DashboardPage } from '@/pages/DashboardPage';
import { InsightsPage } from '@/pages/InsightsPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        element: <AppFrame />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: 'insights',
            element: <InsightsPage />,
          },
        ],
      },
    ],
  },
]);
