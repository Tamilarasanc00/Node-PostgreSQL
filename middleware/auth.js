const jwt   = require('jsonwebtoken');

module.exports = function (req,res,next){
    const token = req.header("x-author");
    if (!token) {
        return res.status(401).send("Access Deined")
    }
    try {
        const user = jwt.verify(token,process.env.JWT_SECURE_KEY);
        req.user = user;
        next()
    } catch (error) {
        res.status(400).send("Invaild")
    }
}