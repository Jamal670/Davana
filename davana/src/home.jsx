import { useState } from 'react';
import './css/home.scss';
import HeaderImage from './assets/header-img.png';
import Header from './header.jsx';
import Products from './products.jsx';
import Footer from './footer.jsx';

function HomePage({ searchQuery, onSearch }) {
  return (
    <>
      {/* Pass search handler to Header */}
      <Header onSearch={onSearch} />
      
      <div className='header-image-container'>
        <img src={HeaderImage} alt="Header Image" className='header-img'/> 
      </div>

      {/* Pass search query to Products component */}
      <Products searchQuery={searchQuery} />

      <Footer />
    </>
  );
}

export default HomePage;