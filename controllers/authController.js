const jwt = require("jsonwebtoken");

const {

    createUser,

    getUserByEmail

} = require("../models/userModel");




exports.register = (req,res) => {

    const {

        name,
        email,
        password,
        role

    } = req.body;



    createUser(

        name,
        email,
        password,
        role,

        (error) => {

            if(error){

                return res.json({
                    message:"Registration Failed"
                });
            }

            res.json({
                message:"User Registered"
            });
        }
    );
};





exports.login = (req,res) => {

    const {

        email,
        password

    } = req.body;



    getUserByEmail(

        email,

        (error,row) => {

            if(error || !row){

                return res.json({
                    message:"Invalid Email"
                });
            }



            if(password !== row.password){

                return res.json({
                    message:"Wrong Password"
                });
            }



            const token = jwt.sign(

                {
                    id:row.id,
                    role:row.role
                },

                "healthproject"
            );



            res.json({

                message:"Login Success",

                token
            });

        }
    );
};