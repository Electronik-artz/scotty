import React from 'react';
import ProductASSE from './Components/ProductASSE/ProductASSE';
import ProductOM from './Components/ProductOM/ProductOM';
import Header from './Components/Header/Header';
import NavBar from './Components/NavBar/NavBar';
import Contact from './Components/Contact/Contact';
import './App.css';
import Books from './Components/Books/Books';

function App() {
    return (
        <div className="App">
            <NavBar />
            <Header />
            <Books />
            <ProductASSE />
            <ProductOM />
            <Contact />
        </div>
    );
}

export default App;
