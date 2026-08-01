import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import UserHome from './users/UserHome'
import AdminDshbrd from './admin/pages/AdminDshbrd'
import MngUser from './admin/pages/MngUser'
import LogSignUp from './pages/LogSignUp'
import Contact from './pages/Contact'
import About from './pages/About'
import UserDesigns from './users/UserDesigns'
import UserChat from './users/UserChat'
import Favorites from './users/Favorites'
import Profile from './users/Profile'
import AdminSettings from './admin/pages/AdminSetting'
import AdminProfile from './admin/pages/AdProfile'
import Designs from './admin/pages/Designs'
import Booking from './users/Booking'
import PriceEstimator from './users/PriceEstimate'
import AdminBookings from './admin/pages/AdminBooking'
import AdChat from './admin/pages/AdChat'
import Shope from './users/Shope'
import ViewProduct from './users/ViewProduct'
import AddProduct from './admin/pages/AddProduct'
import AllProduct from './users/AllProduct'
import DesignDetails from './users/DesignDetails'
import PaymentError from './users/PaymentError'
import PaymentSuccess from './users/PaymentSuccess'
import FavDesDetails from './users/FavDesDetails'
import AdminTesti from './admin/pages/AdminTesti'
import PageNotFound from './pages/PageNotFound'

function App() {

  return (
    <>
    <Routes>
      <Route path='/'  element={<Home/>}></Route>
      <Route path='/user-home'  element={<UserHome/>}></Route>
      <Route path='/admin-dshbrd'  element={<AdminDshbrd/>}></Route>
      <Route path='/mng-user'  element={<MngUser/>}></Route>
      <Route path='/pnf'  element={<PageNotFound/>}></Route>
    <Route path='/login'  element={<LogSignUp/>}></Route>
    <Route path='/signup'  element={<LogSignUp signup/>}></Route>
    <Route path='/contact'  element={<Contact/>}></Route>
     <Route path='/about'  element={<About/>}></Route>
     <Route path='/user-design/:name'  element={<UserDesigns/>}></Route>
     <Route path="/design-details/:id" element={<DesignDetails />} />
      <Route path='/favdes-details/:id'  element={<FavDesDetails/>}></Route>

     <Route path='/userchat'  element={<UserChat/>}></Route>
     <Route path='/favorites'  element={<Favorites/>}></Route>
     <Route path='/profile'  element={<Profile/>}></Route>
     <Route path='/settings'  element={<AdminSettings/>}></Route>
     <Route path='/ad-chat'  element={<AdChat/>}></Route>
     <Route path='/designs'  element={<Designs/>}></Route>
       <Route path="/adprofile" element={<AdminProfile />} />
       <Route path="/adbook" element={<AdminBookings />} />
      <Route path="/shop/:category" element={<Shope />} />
      <Route path="/allproduct" element={<AllProduct />} />
      <Route path="/payment-error" element={<PaymentError />} />
      <Route path="/payment-success" element={<PaymentSuccess/>}/>
      <Route path="/Admin-testi" element={<AdminTesti/>}/>

 <Route path="/product/:id" element={<ViewProduct />} />
       <Route path="/book" element={<Booking />} />
      <Route path="/add-product" element={<AddProduct/>} />

    <Route path="/estimate/fullhome" element={<PriceEstimator type="Full Home" />} />
        <Route path="/estimate/kitchen" element={<PriceEstimator type="Kitchen" />} />
        <Route path="/estimate/wardrobe" element={<PriceEstimator type="Wardrobe" />} />

    </Routes>
    </>
  )
}

export default App
