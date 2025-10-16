const checkRole = (required) => {

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).send({ message: "Unauthenticated or unauthorized." })
        }

        const userRole = req.user.role;
        if (!userRole) {
            return res.status(403).send({ message: "Access denied: no role assigned." })
        }

        // vérifier que c'est une array à chaque fois
        const allowed = Array.isArray(required) ? required : [required];
        if (!allowed.includes(userRole)) {
            return res.status(403).send({ message: "Access denied: insufficient permissions." })
        }

        next()
    }

}
module.exports = checkRole;