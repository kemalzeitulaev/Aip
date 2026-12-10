module.exports = function(req, res, next) {
  if (!res.locals.user) res.redirect('/');
  else next();
};
