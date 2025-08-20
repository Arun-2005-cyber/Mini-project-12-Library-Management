import React from 'react'
import CustomNavbar from './Components/CustomNavbar';
import {Route, Routes } from 'react-router-dom'
import { BookProvider } from './Context/BookContext';
import Home from './Pages/Home';
import EditBook from './Pages/EditBook';
import AddBook from './Pages/AddBook';
import ViewBook from './Pages/ViewBook';
import { Container } from 'react-bootstrap';


function App() {
    return (
        <BookProvider>
                <CustomNavbar />
                <div className="container mt-4">
                    <Container>
                        <Routes>
                            <Route exact path="/" element={<Home />} />
                            <Route path="/add" element={<AddBook />} />
                            <Route path="/edit/:id" element={<EditBook />} />
                            <Route path="/view/:id" element={<ViewBook />} />
                        </Routes>
                    </Container>
                </div>
        </BookProvider>
    )
}

export default App