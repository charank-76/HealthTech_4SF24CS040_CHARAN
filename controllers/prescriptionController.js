const {

    createPrescription,

    getDoctorPrescriptions,

    getPatientPrescriptions,

    updatePrescription

} = require("../models/prescriptionModel");




exports.create = (req,res) => {

    const {

        patient_id,

        disease,

        medicine,

        notes

    } = req.body;



    createPrescription(

        req.user.id,

        patient_id,

        disease,

        medicine,

        notes,

        (error) => {

            if(error){

                return res.json({
                    message:"Prescription Failed"
                });
            }

            res.json({
                message:"Prescription Added"
            });
        }
    );
};





exports.view = (req,res) => {

    if(req.user.role === "doctor"){


        getDoctorPrescriptions(

            req.user.id,

            (error,rows) => {

                res.json(rows);
            }
        );
    }

    else{


        getPatientPrescriptions(

            req.user.id,

            (error,rows) => {

                res.json(rows);
            }
        );
    }
};





exports.update = (req,res) => {

    const {

        disease,

        medicine,

        notes

    } = req.body;



    updatePrescription(

        req.params.id,

        disease,

        medicine,

        notes,

        (error) => {

            if(error){

                return res.json({
                    message:"Update Failed"
                });
            }

            res.json({
                message:"Prescription Updated"
            });
        }
    );
};