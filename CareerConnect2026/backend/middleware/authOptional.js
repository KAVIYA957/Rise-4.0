const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    const header = req.header('Authorization');
    const token = header && header.split(' ')[1];

    if (!token) {
        return next();
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.user;
        next();
    } catch (err) {
        next();
    }
};
