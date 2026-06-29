import React from 'react';
import{createBrowserRouter,RouterProvider} from 'react-router-dom';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import AppLayout from './components/AppLayout.jsx';
import Skills from './components/Skills.jsx';

function App() {
const router=createBrowserRouter([
  {
    path:"/",
    element:<AppLayout></AppLayout>,
    
    children:[
        {
          path: '/',element:<Hero></Hero>
        },
        ,
        {
          path: '/about',element:<About></About>
        },
        {
          path: '/skills',element:<Skills></Skills>
        },
        {
          path: '/projects',element:<Projects></Projects>
        },
        {
          path: '/contact',element:<Contact></Contact>
        }

      ]
    
  }
])


  return(
    <RouterProvider router={router}></RouterProvider>


  )
  
  }

export default App


