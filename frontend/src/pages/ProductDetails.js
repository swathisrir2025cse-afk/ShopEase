import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";


function ProductDetails(){

    const {id} = useParams();

    const [product,setProduct] = useState(null);


    useEffect(()=>{

        axios.get(`http://localhost:5000/products/${id}`)
        .then((response)=>{

            setProduct(response.data);

        })
        .catch((error)=>{

            console.log(error);

        });


    },[id]);



    if (!product) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
}



    return (

    <div className="details-container">

        <div className="details-card">

            <h1>{product.name}</h1>

            <h2>₹{product.price}</h2>

            <p><strong>Category:</strong> {product.category}</p>

            <p><strong>Rating:</strong> ⭐ {product.rating}</p>

            <p><strong>Description:</strong></p>

            <p>{product.description}</p>

            <button
                className="btn"
                onClick={() => window.history.back()}
            >
                ← Back
            </button>

        </div>

    </div>

);

}


export default ProductDetails;