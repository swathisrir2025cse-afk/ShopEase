const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// Register User
const registerUser = async (req, res) => {

    const {
        name,
        email,
        password
    } = req.body;


    const hashedPassword = await bcrypt.hash(password, 10);


    const sql =
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";


    db.query(
        sql,
        [
            name,
            email,
            hashedPassword
        ],
        (err, result) => {

            if(err){
                console.log("REGISTER ERROR:", err);
                return res.status(500).json({
                    message: err.message
                });
            }


            res.status(201).json({
                message: "User Registered Successfully!"
            });

        }
    );

};
const loginUser = async (req, res) => {

    const {
        email,
        password
    } = req.body;


    const sql = "SELECT * FROM users WHERE email=?";


    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }


        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }


        const user = result[0];


        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );


        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }


        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            "shopease_secret_key",
            {
                expiresIn: "1h"
            }
        );


        res.json({

            message: "Login Successful",

            token: token

        });


    });

};


module.exports = {
    registerUser,
    loginUser
};