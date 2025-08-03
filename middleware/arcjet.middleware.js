import aj from "../config/arcjet.js";

// Middleware to protect routes using Arcjet
const arcjetMiddleware =async (req, res, next) => {
    try {
        const decision = await aj.protect(req,{requested:1});
        if (decision.isDenied()) {
            if(decision.reason.isRateLimit()) {
                console.warn("Rate limit exceeded, request denied");
                return res.status(429).send({ message: "Rate limit exceeded" });
            }
            if(decision.reason.isBot()) {
                console.warn("Request denied due to bot detection");
                return res.status(403).send({ message: "Access denied for bots" });
            }
            if(decision.reason.isInvalid()) {
                console.warn("Request denied due to invalid input");
                return res.status(400).send({ message: "Invalid request" });
            }
        }
        if (typeof decision.isDryRun === 'function' && decision.isDryRun()) {
            console.warn("Request is in dry run mode, no action taken");
        }
        next();
    } catch (error) {
        console.error(`Arcjet middleware error: ${error.message}`);
    }
};

export default arcjetMiddleware;