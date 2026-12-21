var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.render('index', { title: 'Porsche' });
});

router.get('/911', function(req, res) {
  res.send("<h1>911</h1>");
});

router.get('/gt3', function(req, res) {
  res.send("<h1>GT3 RS</h1>");
});

router.get('/taycan', function(req, res) {
  res.send("<h1>Taycan</h1>");
});

module.exports = router;
