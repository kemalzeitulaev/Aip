var express = require('express');
var User = require('../models/user').User;
var router = express.Router();

router.get('/', function(req, res) {
  req.session.greeting = 'Hi!!!';
  res.render('index', { title: 'Porsche', counter: req.session.counter });
});

router.get('/logreg', function(req, res) {
  res.render('logreg', { title: 'Вход', error: null });
});

router.post('/logreg', async function(req, res, next) {
  var body = req.body || {};
  var username = typeof body.username === 'string' ? body.username.trim() : '';
  var password = body.password;
  if (!username || typeof password !== 'string' || !password.trim()) {
    return res.status(400).render('logreg', { title: 'Вход', error: 'Введите имя и пароль' });
  }

  try {
    var user = await User.findOne({ username });
    if (!user) {
      try {
        user = await User.create({ username, password });
      } catch (error) {
        if (error.code !== 11000) throw error;
        user = await User.findOne({ username });
        if (!user) throw error;
      }
    }

    if (!user.checkPassword(password)) {
      return res.status(401).render('logreg', { title: 'Вход', error: 'Пароль не верный' });
    }

    var counter = req.session.counter;
    req.session.regenerate(function(error) {
      if (error) return next(error);
      req.session.user_id = user._id;
      req.session.counter = counter;
      req.session.save(function(saveError) {
        if (saveError) return next(saveError);
        res.redirect('/');
      });
    });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', function(req, res, next) {
  req.session.destroy(function(error) {
    if (error) return next(error);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
