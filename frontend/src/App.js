import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import ProductDetails from "./pages/ProductDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Navbar from "./components/Navbar";


function App(){

    return(

        <BrowserRouter>
            <Navbar />
            <Routes>


                <Route
                    path="/"
                    element={<ProductList />}
                />


                <Route
                    path="/product/:id"
                    element={<ProductDetails />}
                />


                <Route
                    path="/register"
                    element={<Register />}
                />


                <Route
                    path="/login"
                    element={<Login />}
                />


            </Routes>
            <Footer />

        </BrowserRouter>

    );

}


export default App;