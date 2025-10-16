// démarrage du serveur
// sur le port 4000

const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUI = require('swagger-ui-express');

const swaggerOptions = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: "API JobBoard",
            version: "0.0.1",
            description: "Documentation de l'API"
        },
        servers: [
            {
                url: "http://localhost:4000"
            },
        ],
    },
    apis: ["./app/routes/*.js"]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

const express = require('express');
const db = require('./app/models/index.js')
const cookieParser = require('cookie-parser');
const cors = require("cors")
const app = express();
const port = 4000

const corsOption = {
    origin: "http://localhost:5173",
    credentials: true,
}

app.use(cors(corsOption))
app.use(express.json())
app.use(cookieParser())

app.use('/uploads', express.static('uploads'));
app.use('/uploads_company', express.static('uploads_company'));

db.sequelize.sync().then(() => {
    console.log("[SUCCESS] Database Connected")
}).catch((err) => {
    console.log("Database error when connexion")
})

app.get('/', (req, res) => {
    res.send("API Launched")
})

const jobsRoutes = require('./app/routes/jobs.routes.js')
app.use("/api/jobs", jobsRoutes)

const usersRoutes = require('./app/routes/users.routes.js')
app.use("/api/users", usersRoutes)

const companiesRoutes = require('./app/routes/compagnies.routes.js')
app.use("/api/compagnies", companiesRoutes)

const applicationsRoutes = require('./app/routes/applications.routes.js')
app.use("/api/applications", applicationsRoutes)

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));



app.listen(port, () => {
    console.log(`Listening on port: ${port}`)
})