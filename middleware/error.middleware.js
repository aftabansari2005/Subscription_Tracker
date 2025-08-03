const errorMiddleware = function( err, req, res, next ) {
     try{
        let error = {...err};
        error.message = err.message || 'Something went wrong';
        console.error( err.message);
        //MONGOOSE bad object
        if (err.name === 'CastError' && err.kind === 'ObjectId') {
            error.message = 'Invalid ID';
            error= new Error(error.message);
            error.statusCode = 404;
        }
        //mongoose duplicate key
        if(err.name === 11000){
            error.message = 'Duplicate field value entered for this record';
            error = new Error(error.message);
            error.statusCode = 400;
        }
        //Validation error
        if (err.name === 'ValidationError') {
            error.message = Object.values(err.errors).map(val => val.message);
            error = new Error(error.message.join(', '));
            error.statusCode = 400;
        }
        //Internal server error
        // if(error.isServerSide){
        //     res.status(500).json({error: 'Server Error'});
        // }
        if (error.statusCode) {

            res.status(400).json({error: error.message});
        }
        //next(error);
        res.status(error.statusCode || 500).json({success: false, error: error.message});

     }catch( error){
        next( error );
     }
};
export default errorMiddleware;
//create a subscription
