import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


function ProductList(){

    const [products,setProducts] = useState([]);
    const [search,setSearch] = useState("");


    useEffect(()=>{

        axios.get("http://localhost:5000/products")
        .then((response)=>{

            setProducts(response.data);

        })
        .catch((error)=>{

            console.log(error);

        });


    },[]);



    return(

        <div className="container">


            <h1 className="title">
                🛒 ShopEase Products
            </h1>



            <input

                className="search-box"

                type="text"

                placeholder="Search products..."

                value={search}

                onChange={(e)=>setSearch(e.target.value)}

            />



            <div className="product-grid">


            {
                products

                .filter((product)=>

                    product.name
                    .toLowerCase()
                    .includes(search.toLowerCase())

                )

                .map((product)=>(


                    <div 
                    className="product-card"
                    key={product.id}
                    >


                        <h2>
                            {product.name}
                        </h2>


                        <p>
                            💰 Price: ₹{product.price}
                        </p>


                        <p>
                            📦 Category: {product.category}
                        </p>


                        <p>
                            ⭐ Rating: {product.rating}
                        </p>


                        <p>
                            {product.description}
                        </p>



                        <Link to={`/product/${product.id}`}>

                            <button className="btn">

                                View Details

                            </button>

                        </Link>


                    </div>


                ))

            }


            </div>


        </div>

    );

}


export default ProductList;