import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/navbar/navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/Programs/Programs'
import Title from './components/Title/Title'
import About from './components/About/About'
import Avis from './components/Avis/Avis'
import Footer from './components/Footer/Footer'
import Login from './components/Login/Login'
import Signup from './components/Signup/Signup'
import Password from './components/Password/Password'; 
import Device from './components/Devices/Device'
import DeviceList from './components/DeviceList/DeviceList'
import DeviceDetail from './components/DeviceDetail/DeviceDetail'
import DeviceEdit from './components/edit/DeviceEdit'
import ProductForm from './components/Products/ProductForm'
import ProductList from './components/Products/ProductList'
import ProductDetail from './components/Products/ProductDetail'
import EditProduct from './components/Products/EditProduct'
import TicketForm from './components/Tickets/TicketForm'
import ReviewForm from './components/Reviews/ReviewForm'
import ReviewList from './components/Reviews/ReviewList'
import ReviewPage from './components/Reviews/ReviewPage'
import ProfilePictureUpload from './components/ProfilePic/ProfilePictureUpload'

// Page d'accueil
const Home = () => (
  <>
    <Hero />
    <div className="container">
      <About />
      <Title subtitle="nos offres" title="qu'est ce qu'on offre" />
      <Programs />
      <Avis />
    </div>
    <Footer />
  </>
)

// Layout avec Navbar
const Layout = () => {
  const location = useLocation();
return (
  <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/change-password" element={<Password />} />
      <Route path="/devices" element={<Device />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/device-list" element={<DeviceList />} />
      <Route path="/devices/:id" element={<DeviceDetail />} />
      <Route path="/devices/edit/:id" element={<DeviceEdit />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/add-product" element={<ProductForm />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      <Route path="/edit-product/:id" element={<EditProduct />} />
      <Route path="/tickets" element={<TicketForm />} />
      <Route path="/reviews" element={<ReviewList />} />
      <Route path="/reviews/new" element={<ReviewForm />} />
      <Route path="/reviews/page" element={<ReviewPage />} />
      <Route path="/upload-profile" element={<ProfilePictureUpload />} />
      
      {/* Ajoute d'autres routes ici si besoin */}
    </Routes>
  </>
);

};

// App principale
const App = () => (
  <Router>
    <Routes>
      {/* Routes sans Layout (pas de Navbar) */}
      <Route path="/*" element={<Layout />} />
    </Routes>
  </Router>
)

export default App
