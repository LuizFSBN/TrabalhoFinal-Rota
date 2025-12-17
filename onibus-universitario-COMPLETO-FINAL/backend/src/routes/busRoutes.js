const r = require("express").Router();
const c = require("../controllers/busController");
const auth = require("../middlewares/auth");

r.get("/", auth, c.list);
r.post("/", auth, c.create);
r.delete("/:id", auth, c.remove);

module.exports = r;
