const checkRole = (required) => {

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).send({ message: "Unauthentificated / Unauthorized" })
        }

        const userRole = req.user.role;
        if (!userRole) {
            return res.status(403).send({ message: "Access denied: no role assigned" })
        }

        // vérifier que c'est une array à chaque fois
        const allowed = Array.isArray(required) ? required : [required];
        if (!allowed.includes(userRole)) {
            console.log(req.user)
            return res.status(403).send({ message: "Access denied: insufficient permission" })
        }

        next()
    }

}
module.exports = checkRole;