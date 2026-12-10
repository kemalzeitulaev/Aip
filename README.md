# Aip

[Учебный проект Porshe](https://github.com/kemalzeitulaev/Aip/tree/porshe_10_8) находится в ветке `porshe_10_8`. Там есть сервер Express, шаблоны EJS, MongoDB, регистрация, вход и инструкции по запуску.

[Витрина Porsche](https://kemalzeitulaev.github.io/Aip/) публикуется из ветки `main`. Для регистрации и входа запустите учебный сервер.

## Запуск учебного проекта

```sh
git switch porshe_10_8
npm ci
node createDB.js
npm start
```

Перед запуском установите Node.js и запустите MongoDB. Затем откройте [форму регистрации и входа](http://localhost:3000/logreg). Данные пользователей и сессий сохраняются в MongoDB.
