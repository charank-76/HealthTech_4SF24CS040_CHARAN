const sqlite3 = require("sqlite3");

const db = new sqlite3.Database("./health.db", (error) => {

    if(error){
        console.log("Database Error");
    }
    else{
        console.log("Database Connected");
    }

});





db.run(

    `CREATE TABLE IF NOT EXISTS users(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        name TEXT,

        email TEXT UNIQUE,

        password TEXT,

        role TEXT
    )`,

    (error) => {

        if(error){
            console.log(error.message);
        }
        else{
            console.log("Users Table Created");
        }
    }
);






db.run(

    `CREATE TABLE IF NOT EXISTS prescriptions(

        id INTEGER PRIMARY KEY AUTOINCREMENT,

        doctor_id INTEGER,

        patient_id INTEGER,

        disease TEXT,

        medicine TEXT,

        notes TEXT
    )`,

    (error) => {

        if(error){
            console.log(error.message);
        }
        else{
            console.log("Prescriptions Table Created");
        }
    }
);

module.exports = db;