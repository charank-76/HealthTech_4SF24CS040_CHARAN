const db = require("../config/db");



const createUser = (

    name,
    email,
    password,
    role,
    callback

) => {

    db.run(

        "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",

        [
            name,
            email,
            password,
            role
        ],

        function(error){

            callback(error);
        }
    );
};




const getUserByEmail = (

    email,
    callback

) => {

    db.get(

        "SELECT * FROM users WHERE email = ?",

        [email],

        (error,row) => {

            callback(error,row);
        }
    );
};



module.exports = {

    createUser,
    getUserByEmail
};