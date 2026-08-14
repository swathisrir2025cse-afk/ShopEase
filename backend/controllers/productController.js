const db = require("../config/db");


// GET all products
const getProducts = (req, res) => {

    const sql = "SELECT * FROM products";

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(result);

    });

};



// POST new product
const addProduct = (req, res) => {

    const {
        name,
        price,
        category,
        rating,
        description
    } = req.body;


    const sql =
    "INSERT INTO products (name, price, category, rating, description) VALUES (?, ?, ?, ?, ?)";


    db.query(
        sql,
        [name, price, category, rating, description],
        (err, result)=>{

            if(err){
                return res.status(500).json({
                    message:err.message
                });
            }


            res.status(201).json({

                message:"Product Added Successfully!",

                product:{
                    id:result.insertId,
                    name,
                    price,
                    category,
                    rating,
                    description
                }

            });

        }
    );

};



// GET product by ID
const getProductById = (req,res)=>{

    const id = req.params.id;


    const sql = "SELECT * FROM products WHERE id=?";


    db.query(sql,[id],(err,result)=>{


        if(err){
            return res.status(500).json({
                message:err.message
            });
        }


        if(result.length===0){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        res.json(result[0]);

    });

};



// UPDATE product
const updateProduct = (req,res)=>{


    const id = req.params.id;


    const {
        name,
        price,
        category,
        rating,
        description
    } = req.body;



    const sql =
    `
    UPDATE products
    SET name=?,
        price=?,
        category=?,
        rating=?,
        description=?
    WHERE id=?
    `;


    db.query(
        sql,
        [
            name,
            price,
            category,
            rating,
            description,
            id
        ],
        (err,result)=>{


            if(err){

                return res.status(500).json({
                    message:err.message
                });

            }


            if(result.affectedRows===0){

                return res.status(404).json({
                    message:"Product not found"
                });

            }


            res.json({

                message:"Product Updated Successfully!"

            });


        }
    );


};



// DELETE product
const deleteProduct = (req,res)=>{


    const id = req.params.id;


    const sql =
    "DELETE FROM products WHERE id=?";


    db.query(sql,[id],(err,result)=>{


        if(err){

            return res.status(500).json({
                message:err.message
            });

        }


        if(result.affectedRows===0){

            return res.status(404).json({
                message:"Product not found"
            });

        }


        res.json({

            message:"Product Deleted Successfully!"

        });


    });


};



module.exports={
    getProducts,
    addProduct,
    getProductById,
    updateProduct,
    deleteProduct
};