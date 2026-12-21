var createError = require('http-errors');
var express = require('express');
var Porshe = require('../models/porshe').Porshe;
var checkAuth = require('../middlewares/checkAuth');
var router = express.Router();

var site = 'https://kemalzeitulaev.github.io/Aip';
var eyebrows = {
  '911': 'Икона',
  'gt3': 'Motorsport',
  'taycan': 'Electric'
};

router.get('/', function(req, res) {
  res.send('Модели Porsche: 911, GT3 RS и Taycan');
});

router.get('/:nick', checkAuth, async function(req, res, next) {
  try {
    var car = await Porshe.findOne({ nick: req.params.nick });
    if (!car) return next(createError(404, 'Модель не найдена'));

    res.render('porshe', {
      title: car.title,
      picture: car.avatar,
      desc: car.desc,
      eyebrow: eyebrows[car.nick] || 'Porsche',
      page: site + '/models/' + encodeURIComponent(car.nick) + '.html'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
