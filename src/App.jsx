import './App.css'
import Layout from './components/Layout'
import { createBrowserRouter, Route, RouterProvider, Routes, useLocation } from 'react-router-dom'
// import Home from "./pages/Home";
// import About from "./pages/About";
// import Contact from "./pages/Contact";
import Login from "./pages/Login";
// import Shop from "./pages/Shop";
import Signup from './pages/Signup';
import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase/firebase';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, userLogin, userLogout } from './features/Authslice';
import { addUserlog } from './features/filterSlice';
import { useState } from 'react';
import ProtectedRoute2 from './components/protected/ProtectLogin';
import { ToastContainer } from 'react-toastify';



import { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home"));
const Shop = lazy(() => import("./pages/Shop"));
const Contact = lazy(() => import("./pages/Contact"));
const About = lazy(() => import("./pages/About"));

const router = createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children: [
    {
      index: true,
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <ProtectedRoute2>
            <Home />
          </ProtectedRoute2>
        </Suspense>
      ),
    },
    {
      path: '/shop',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <ProtectedRoute2>
            <Shop />
          </ProtectedRoute2>

        </Suspense>
      ),
    },
    {
      path: '/about',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <About />
        </Suspense>
      ),
    },
    {
      path: '/contact',
      element: (
        <Suspense fallback={<div>Loading...</div>}>
          <Contact />
        </Suspense>
      )
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/signup',
      element: <Signup />
    },


  ]
}
])


function App() {
  const [load,setLoad] = useState(false)
  const dispatch = useDispatch()
  const userlog = useSelector((state) => state.filter.userlog)
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        dispatch(userLogin({
          uid: user.uid,
          email: user.email,
          name: user.displayName,
          photo: user.photoURL,
        }));
      } else {
        dispatch(userLogout());
      }
    });

    return () => unsubscribe();
  }, [dispatch]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'))
    if (user) {
      dispatch(addUserlog(user))
      setLoad(true)
    }

  }, [])
  useEffect(() => {
    if (userlog) {
      console.log('set', userlog)
      localStorage.setItem('user', JSON.stringify(userlog))
    }
    else {
      localStorage.removeItem('user')
    }
  }, [userlog])

  return (
    <div className='tagesschrift-regular'>
      <RouterProvider router={router} />
      <ToastContainer />
    </div>
  )
}

export default App
