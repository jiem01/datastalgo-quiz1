// src/screens/HomeScreen.js
import React from 'react';
import MainNavbar from '../components/Navbar';
import Hero from '../components/HeroSection';
import About from '../components/About';
import Products from '../components/Products';
import Footer from '../components/Footer';

const HomeScreen = () => {
    return (
        <>
            <MainNavbar />
            <Hero />
            <About />
            <Products />
            <Footer />
        </>
    );
};

export default HomeScreen;
