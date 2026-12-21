var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.send('Модели Porsche: 911, GT3 RS и Taycan');
});

router.get('/:nick', function(req, res) {
  res.type('text').send(req.params.nick);
});

module.exports = router;
