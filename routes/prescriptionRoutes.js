const router = require("express").Router();

const auth =
require("../middleware/authMiddleware");

const role =
require("../middleware/roleMiddleware");

const {

    create,

    view,

    update

} = require("../controllers/prescriptionController");



router.post(

    "/",

    auth,

    role("doctor"),

    create
);




router.get(

    "/",

    auth,

    view
);




router.put(

    "/:id",

    auth,

    role("doctor"),

    update
);



module.exports = router;