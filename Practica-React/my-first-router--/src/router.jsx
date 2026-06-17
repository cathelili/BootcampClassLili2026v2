import { createBrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import AboutUs from './pages/AboutUs.jsx'
import Team from './pages/Team.jsx'
const router = createBrowserRouter([
    {
      path: '/',
      element: <App />,
      children: [
        {

        path: '/about',
        element: <AboutUs />,
        children: [
            {
        path: '/about',
        element: <Team />,
            }
        ]

      }
    ],
    },
    
  ])

  export default router