import { useState } from 'react'
import './App.css'
import {Route, BrowserRouter as Router ,Routes} from 'react-router-dom'
import LandingPage from './pages/landing'
import Authentication from './pages/authentication'
import { AuthProvider } from './contexts/AuthContext';
import VideoMeetConponent from './pages/videoMeet.jsx'
import HomeComponent from './pages/home.jsx'
import History from './pages/history.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
       

       <Router>
         <AuthProvider>
            <Routes>
              <Route path='' element={<LandingPage/>}/>
              <Route path='/auth' element={<Authentication/>}/>
               <Route path='/home' element={<HomeComponent/>}/>
               <Route path='/history' element={<History/>}/>
              <Route path='/:url' element={<VideoMeetConponent/>}/>
             </Routes>
          </AuthProvider> 
       </Router>
    </div>
  )
}

export default App
