const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).send({ error: "Access denied, token not specified" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN)
        req.user = decoded;
        console.log("Email from token:", req.user.email);
        console.log("Token decode: ", decoded)
        next();
    }catch(err){
        console.log("Invalid token", err)
        res.status(401).send({ error: "Invalid token" });
    }
}

module.exports = verifyToken;