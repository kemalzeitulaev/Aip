var Porshe = require('../models/porshe').Porshe;

module.exports = async function(req, res, next) {
  res.locals.nav = [];
  try {
    res.locals.nav = await Porshe.find({}, { _id: 0, title: 1, nick: 1 });
    next();
  } catch (err) {
    next(err);
  }
};
