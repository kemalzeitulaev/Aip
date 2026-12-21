# Aip · Porsche

Учебный проект Кемаля Зейтулаева по [пособию Ю. П. Москалевой](https://docs.google.com/document/d/19go7tIDtaJOKt-9vUnqEt-ugfj1t18bgSZNSXXsrfmE/edit?tab=t.0#heading=h.f7bfsyazp522). [Готовое приложение](https://github.com/kemalzeitulaev/Aip/tree/porshe_10_8) находится в ветке `porshe_10_8`.

## Запуск

В `main` находится стартовый Express-проект из § 4.1. Для него достаточно выполнить `npm ci` и `npm start`. Файлы [витрины Porsche](https://kemalzeitulaev.github.io/Aip/) в этой же ветке публикуются через GitHub Pages. В учебных ветках остались только файлы приложения и упражнения.

Для полной версии установите Node.js 22.12 или новее, запустите MongoDB и выполните в корне Aip

```sh
git switch porshe_10_8
npm ci
node createDB.js
npm start
```

Откройте [главную](http://localhost:3000/) и нажмите [«Войти»](http://localhost:3000/logreg). Новое имя регистрируется при первом входе. После входа доступны [911](http://localhost:3000/porshes/911), [GT3 RS](http://localhost:3000/porshes/gt3) и [Taycan](http://localhost:3000/porshes/taycan). После выхода запрос карточки возвращает на главную. Старые ссылки `/porshe/:nick` открывают те же страницы.

По умолчанию используется `mongodb://127.0.0.1:27017/porshe2026`. Для другой базы задайте одинаковый `MONGODB_URI` при заполнении и запуске. Повторный запуск `node createDB.js` обновляет три модели в коллекции `porshe`, сохраняя остальные записи. Порт по умолчанию 3000, изменить его можно через `PORT`. В режиме production требуется `SESSION_SECRET`.

## Как устроены ветки

Каждый следующий этап продолжает предыдущий. При переходе между этапами выполняйте `npm ci`, если изменился `package-lock.json`.

| Этап | Что добавлено |
| --- | --- |
| `main` → `porshe_4_2`–`porshe_4_4` | Стартовый Express с EJS, маршруты трёх моделей, шаблон `views/porshe.ejs` и общий макет `views/layout/page.ejs`. |
| `porshe_5_1`–`porshe_5_2` | Bootstrap и меню. |
| `porshe_6_1`–`porshe_6_3` | Драйвер MongoDB, данные в `data.js` и заполнение базы через `createDB.js`. |
| `porshe_7_1`–`porshe_7_3` | Пример Mongoose в `testMongoose.js`, схема и модель `models/porshe.js`. |
| `porshe_8_1`–`porshe_8_4` | Подключение БД в `app.js`, параметр `:nick` и загрузка карточек через `routes/porshes.js`. |
| `porshe_9_1`–`porshe_9_5` | Cookie, сессии в MongoDB, счётчик посещений и меню из базы через `middlewares/createMenu.js`. |
| `porshe_10_1`–`porshe_10_8` | Форма, модель `User`, регистрация и вход в `routes/index.js`, текущий пользователь, ошибки входа, выход и защита карточек. |

С § 8.1 для запуска приложения нужна MongoDB. В § 10.2–10.4 доступен временный пример `node checkUser.js`. Упражнения § 3.4 запускаются отдельно через `mongosh --file exercises/mongodb.js` в учебных ветках и используют базу `porshe_exercises`.
