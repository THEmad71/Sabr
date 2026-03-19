import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { DonationList } from './pages/DonationList';
import { EventDetails } from './pages/EventDetails';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Donate } from './pages/Donate';
import { Volunteer } from './pages/Volunteer';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/donations',
    element: <DonationList />,
  },
  {
    path: '/events/:id',
    element: <EventDetails />,
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/contact',
    element: <Contact />,
  },
  {
    path: '/donate',
    element: <Donate />,
  },
  {
    path: '/volunteer',
    element: <Volunteer />,
  },
]);