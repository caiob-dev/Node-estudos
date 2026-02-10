import express from "express";
import livrosRoute from "./livrosRoutes.js"
import autoresRoute from "./autoresRoutes.js"

const routes = (app) => {
    app.use(express.json())

    app.use(livrosRoute);

    app.use(autoresRoute);

    app.route("/").get((req, res) => {
        res.status(200).send("Curso de Node e Express");
    })
}

export default routes;