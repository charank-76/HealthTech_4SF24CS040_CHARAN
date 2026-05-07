module.exports = (role) => {

    return (req,res,next) => {

        if(req.user.role !== role){

            return res.json({
                message:"Access Denied"
            });
        }

        next();
    };
};