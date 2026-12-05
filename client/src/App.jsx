import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';

//Auth
import SignIn from './Auth/SignIn.jsx';
import SignUp from './Auth/SignUp.jsx';
import ForgotPassword from './Auth/ForgotPassword.jsx';
import ResetPassword from './Auth/ResetPassword.jsx';

//Dashboard
//import Admin from './dashboard/Admin.jsx';

//Layout & Pages
import Layout from './pages/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Safaris from './pages/Safaris.jsx';
import Experiences from './pages/Experiences.jsx';
import Destinations from './pages/Destinations.jsx';

import { ContestantProvider } from './context/ContestantContext.jsx';
import GoogleCallback from './Auth/GoogleCallback.jsx'; //For google oauth
import TourDetails from './components/tours/TourDetails.jsx';
import DestinationDetails from './components/destinations/DestinationDetails.jsx';
import HotelBookings from './components/hotels/HotelBookings.jsx';

// Protected route
// const ProtectedRoute = ({ children }) => {
//   const isAuthenticated = !!localStorage.getItem('accessToken');
//   return isAuthenticated ? children : <Navigate to="/login" replace />;
// };

const App = () => {

  return (
    <ContestantProvider>
      <Router>
        <ScrollToTop />
          <Routes>
              {/* Page routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<Home/>} />
                <Route path="/about" element={<About/>} />
                <Route path="/safaris" element={<Safaris/>} />
                <Route path="/experiences" element={<Experiences/>} />
                <Route path="/destinations" element={<Destinations />} />
                <Route path="/contact" element={<Contact/>} />

                {/* for safari component */}
                <Route path="/scheduled-safaris/:slug" element={<TourDetails />} />
                {/* for destinations */}
                <Route path="/destinations/:slug" element={<DestinationDetails />} />
                {/* for hotel bookings */}
                <Route path="/hotel-bookings" element={<HotelBookings />} />
                <Route path="/hotel-bookings/:slug" element={<HotelBookings />} />

              </Route>
                
              {/* <Route path="/testadmin" element={<Admin/>} /> */}
              
              {/* Auth routes */}
                <Route path="/login" element={<SignIn />} />
                <Route path="/register" element={<SignUp />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/reset-password/:token" element={<ResetPassword/>}/>  
                {/* Google OAuth callback */}
                <Route path="/auth/google/callback" element={<GoogleCallback />}/>

              {/* Protected admin route */}
                {/* <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <Admin />
                    </ProtectedRoute>
                  }
                /> */}
                
              {/* 404 fallback */}
                <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
      </Router>
    </ContestantProvider>
  )
}

export default App;
