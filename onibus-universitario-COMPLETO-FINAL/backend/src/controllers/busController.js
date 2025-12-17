const Bus = require("../models/Bus");

exports.create = async (req,res) => res.json(await Bus.create(req.body));
exports.list = async (req,res) => res.json(await Bus.find());
exports.remove = async (req,res) => {
 await Bus.findByIdAndDelete(req.params.id);
 res.sendStatus(204);
};
