var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var mongoose = require('mongoose');
var config = require('./config');
var session = require('express-session');
var { MongoStore } = require('connect-mongo');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var porshesRouter = require('./routes/porshes');

var app = express();
app.dbReady = mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });

// view engine setup
app.engine('ejs', require('ejs-locals'));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: config.sessionSecret,
  cookie: { maxAge: 60 * 1000 },
  resave: false,
  saveUninitialized: false,
  store: new MongoStore({ mongoUrl: config.mongoUri })
}));

app.use(function(req, res, next) {
  req.session.counter = req.session.counter + 1 || 1;
  next();
});

app.locals.nav = [];
app.use(require('./middlewares/createMenu.js'));
app.locals.user = null;
app.use(require('./middlewares/createUser.js'));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/porshes', porshesRouter);
app.use('/porshe', porshesRouter); // Ссылки из прежней версии Aip.

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.status && err.status < 500 ? err.message : 'Ошибка сервера';
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error', { title: 'Porsche' });
});

module.exports = app;
