const db = require("../config/db");



const createPrescription = (

    doctor_id,
    patient_id,
    disease,
    medicine,
    notes,
    callback

) => {

    db.run(

        `INSERT INTO prescriptions
        (doctor_id,patient_id,disease,medicine,notes)
        VALUES(?,?,?,?,?)`,

        [
            doctor_id,
            patient_id,
            disease,
            medicine,
            notes
        ],

        function(error){

            callback(error);
        }
    );
};




const getDoctorPrescriptions = (

    doctor_id,
    callback

) => {

    db.all(

        "SELECT * FROM prescriptions WHERE doctor_id = ?",

        [doctor_id],

        (error,rows) => {

            callback(error,rows);
        }
    );
};




const getPatientPrescriptions = (

    patient_id,
    callback

) => {

    db.all(

        "SELECT * FROM prescriptions WHERE patient_id = ?",

        [patient_id],

        (error,rows) => {

            callback(error,rows);
        }
    );
};




const updatePrescription = (

    id,
    disease,
    medicine,
    notes,
    callback

) => {

    db.run(

        `UPDATE prescriptions
        SET disease = ?,
        medicine = ?,
        notes = ?
        WHERE id = ?`,

        [
            disease,
            medicine,
            notes,
            id
        ],

        function(error){

            callback(error);
        }
    );
};



module.exports = {

    createPrescription,

    getDoctorPrescriptions,

    getPatientPrescriptions,

    updatePrescription
};