var express = require('express');
var router = express.Router();

router.get('/', function(req, res) {
  res.render('index', { title: 'Porsche' });
});

router.get('/911', function(req, res) {
  res.render('porshe', {
    title: "911",
    picture: "/images/911.jpg",
    desc: "Силуэт 1963 года, который до сих пор задаёт тон. Задний мотор, посадка «как в перчатке» и характер на любой дороге.",
  });
});

router.get('/gt3', function(req, res) {
  res.render('porshe', {
    title: "GT3 RS",
    picture: "/images/gt3.jpg",
    desc: "Антикрыло, воздух и круги. Это уже не про комфорт — про то, как далеко можно зайти, оставаясь на номерах.",
  });
});

router.get('/taycan', function(req, res) {
  res.render('porshe', {
    title: "Taycan",
    picture: "/images/taycan.jpg",
    desc: "Низкий, быстрый, с мгновенной тягой. Доказательство, что будущее тоже может звучать по-поршевски.",
  });
});

module.exports = router;
