import { createBrowserRouter } from 'react-router-dom'
import App from '@/App'
import LandingPage from '@/pages/landing-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <LandingPage /> },
    ],
  },
])
