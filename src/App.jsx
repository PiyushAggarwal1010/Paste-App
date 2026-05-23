import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Pastes from './components/Pastes';
import ViewPaste from './components/ViewPaste';

const router= createBrowserRouter(
  [
    {
      path:"/",
      element: <div>
        <Navbar />
        <Home />
      </div>
    },
    {
      path:"/pastes",
      element: <div>
        <Navbar />
        <Pastes />
      </div>
    },
    {
      path:"/pastes/:pasteId",
      element: <div>
        <Navbar />
        <ViewPaste />
      </div>
    },
  ]
)

function App() {
  return (
    <div className='min-h-screen bg-gray-100 text-gray-800'>
      <div className='max-w-5xl mx-auto px-4 py-6'>
        <RouterProvider router={router} />
      </div>
    </div>
  ) 
}

export default App