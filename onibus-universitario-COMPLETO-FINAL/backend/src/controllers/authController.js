const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req,res) => {
 const data = req.body;
 data.password = await bcrypt.hash(data.password, 10);
 const user = await User.create(data);
 res.json(user);
};

exports.login = async (req,res) => {
 const user = await User.findOne({ email: req.body.email });
 if(!user) return res.status(401).json({ msg: "Usuário inválido" });

 const ok = await bcrypt.compare(req.body.password, user.password);
 if(!ok) return res.status(401).json({ msg: "Senha inválida" });

 const token = jwt.sign(
  { id: user._id, role: user.role },
  process.env.JWT_SECRET
 );

 res.json({ token, user });
};
