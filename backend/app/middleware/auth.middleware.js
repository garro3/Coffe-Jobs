const jwt = require('jsonwebtoken');
require('dotenv').config();

const verifyToken = (req, res, next) => {
    const token = req.header('Authorization');
    if(!token) {
        return res.status(401).send({ error: "Access denied, token not specified" });
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN)
        req.userId = decoded.userId;
        next();
    }catch(err){
        res.status(401).send({ error: "Invalid token" });
    }
}

module.exports = verifyToken;