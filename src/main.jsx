import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import ProServices from './pages/ProServices.jsx'
import HrServices from './pages/HrServices.jsx'
import StudyAbroadPage from './pages/StudyAbroadPage.jsx'
import B2B from './pages/B2B.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route path='' element={<Home />} />
      <Route path='about' element={<About />} />
      <Route path='pro-services' element={<ProServices />} />
      <Route path='hr-services' element={<HrServices />} />
      <Route path='study-abroad' element={<StudyAbroadPage />} />
      <Route path='b2b' element={<B2B />} />
      <Route path='contact' element={<Contact />} />
      <Route path='privacy' element={<Privacy />} />
      <Route path='terms' element={<Terms />} />
      <Route path='*' element={<NotFound />} />
    </Route>
  )
)

function NotFound() {
  return (
    <main className='mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 pt-32 text-center'>
      <p className='text-sm font-semibold uppercase tracking-wider text-gold-700'>Error 404</p>
      <h1 className='mt-3 text-4xl font-bold text-navy-900'>This page does not exist.</h1>
      <a href='/' className='mt-8 rounded-full bg-navy-800 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-900'>
        Back to home
      </a>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
