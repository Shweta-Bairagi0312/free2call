import './App.css';
import {Route, BrowserRouter as Router,Routes} from 'react-router-dom'
import LandingPage from './pages/landing';
import Authentication from './pages/authentication';
import {AuthProvider} from './contexts/AuthContext';
import Videomeet from './pages/videomeet';
import HomeComponent from './pages/Home'

function App() {
  return(
    <div className="App">
    <Router>
      <AuthProvider>
      <Routes>
        <Route path = '/' element={<LandingPage/>}/>
        <Route path = '/auth' element={<Authentication/>}/>
        <Route path = '/home' element={<HomeComponent/>}/>

        <Route path = '/:url' element={<Videomeet/>}/>



      </Routes>
      </AuthProvider>
    </Router>
    </div>
  )
}

export default App;
