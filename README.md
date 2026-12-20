# IELTS Academic · Атлас слов

[Открыть тренажёр на GitHub Pages](https://danlikendy.github.io/ielts-learn-project/).

Русско-английский тренажёр. На экране «Сегодня» откройте **IELTS Academic · Практика по 4 разделам**. В каждом разделе можно выбрать отдельную тему. В Reading и Listening доступны два комплекта по 40 вопросов, а также отдельные упражнения из каждого комплекта.

## Запуск

Понадобятся Git, Node.js 22 с npm и Python 3. Для первой установки нужен доступ к GitHub и npm. Словарь содержит тысячи иллюстраций и аудиофайлов, поэтому загрузка может занять время.

```sh
git clone https://github.com/danlikendy/ielts-learn-project.git
cd ielts-learn-project
npm run setup
npm run build
npm start
```

Откройте [атлас](http://127.0.0.1:5188/) или [упражнения](http://127.0.0.1:5188/practice/). Для сборки под вложенным путём задайте `ATLAS_BASE=/ielts-learn-project/` при запуске сборки. Готовые файлы находятся в `dist/`.

Для разработки только упражнений достаточно запустить `python3 -m http.server 5188 --bind 127.0.0.1` в корне и открыть [страницу практики](http://127.0.0.1:5188/practice/). Ссылка возврата в атлас работает в полной сборке.

## Программа

[Руководство по IELTS Academic](https://danlikendy.github.io/ielts-learn-project/practice/#guide) включает примеры, оценивание и план на четыре недели. Шесть новых тем связывают отчёт, эссе и интервью. Числа в таблицах учебные.

| Раздел | Практика |
| --- | --- |
| Vocabulary | Русская редакция Word Atlas, 7 298 слов, карточки, поиск, иллюстрации, британское и американское произношение, примеры и интервальные повторения FSRS |
| Reading | 6 текстов, 80 уникальных вопросов в двух комплектах. Поиск информации, позиция автора, сопоставление, заполнение пропусков и схем, выбор вариантов и короткие ответы |
| Listening | 8 частей по 10 вопросов в двух комплектах. Учебные и бытовые диалоги, экскурсии, академические лекции |
| Writing | 15 заданий Task 1 с таблицами, процессами, планами и диаграммами. 16 заданий Task 2. Счётчик слов, черновики, планы и самопроверка |
| Speaking | 10 тематических комплектов, 30 заданий по трём частям. Запись с микрофона, прослушивание и скачивание |

Тексты и сценарии авторские, вымышленные примеры обозначены в материалах и тексты короче официальных экзаменационных. Таймер служит ориентиром. После его окончания ответы можно редактировать. Каждый вопрос даёт один балл, включая задания с выбором двух вариантов. Итог показывается в правильных ответах. Разбор сохраняется после перезагрузки; можно показать только ошибки. Для Writing и Speaking предусмотрена самооценка по четырём критериям. [Формат экзамена](https://ielts.org/take-a-test/test-types/ielts-academic-test) · [Официальные образцы](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test)

Listening использует английские голоса браузера. В диалогах голос сохраняется в пределах реплики, в лекциях используется один голос. Их качество и доступность зависят от устройства. В каждом упражнении есть расшифровка. Для Speaking нужен доступ к микрофону через HTTPS или localhost. Скачайте запись до перехода на другую страницу.

Ответы и черновики сохраняются в localStorage по профилю атласа. При прямом открытии /practice/ используется отдельный профиль default. Резервная копия словаря охватывает только данные атласа. Очистка данных сайта удаляет локальные ответы.

## Источники и учебные материалы

Формат и типы заданий сверены с [IELTS Academic](https://ielts.org/take-a-test/test-types/ielts-academic-test). В самом тренажёре есть ссылки на [бесплатные официальные примеры](https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test), [British Council](https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic), [Cambridge IELTS 20 Academic](https://shop.cambridge.org/english/product/2700250101) и [The Official Cambridge Guide to IELTS](https://shop.cambridge.org/english/product/2700253333). Книги издателя доступны по внешним ссылкам.

Второй комплект использует научные темы из следующих источников:

- [NOAA Fisheries — Oyster reefs](https://www.fisheries.noaa.gov/feature-story/oyster-reefs-provide-habitat-and-filter-water-findings-show)
- [Dunlosky et al. (2013) — Improving Students’ Learning With Effective Learning Techniques](https://doi.org/10.1177/1529100612453266)
- [Johnston et al. (2021) — Analytical guidelines to increase the value of community science data](https://doi.org/10.1111/ddi.13271)
- [NASA Earth Observatory — Land Surface Temperature](https://science.nasa.gov/earth/earth-observatory/global-maps/land-surface-temperature/)

Вопросы, учебные тексты, сценарии и синтетические данные разработаны для проекта.

## Устройство проекта

- `atlas/` — Git-подмодуль [русской редакции ivkiwi](https://github.com/ivkiwi/word-atlas/tree/9792d5582dadb030596365708fa8df5527e59daf). В архиве GitHub ZIP содержимое подмодуля отсутствует. Используйте Git и команду setup.
- `build.mjs` добавляет переход в упражнения при сборке Vite и исключает отдельную страницу практики из кеша оболочки атласа.
- `practice/content/catalog.js` регистрирует комплекты и сохраняет прежние URL и ключи прогресса. Добавляйте новые наборы в конец коллекций.
- `practice/content/` содержит новые материалы и ссылки на источники. `receptive-ui.js`, `grading.js` и `audio.js` отвечают за отображение, проверку и озвучку.
- GitHub Actions проверяет и публикует ветку `main` на GitHub Pages.
- `node --test questions.test.js` проверяет структуру заданий и ключи. Для проверки собранного интерфейса установите браузерные движки командой `atlas/node_modules/.bin/playwright install chromium firefox webkit` и запустите `node smoke.mjs`.

## Авторство

[Word Atlas](https://github.com/designfuchen/word-atlas) и [русская локализация](https://github.com/ivkiwi/word-atlas) · [MIT](LICENSE). Словарь, переводы, иллюстрации и записи — Word Atlas contributors · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Добавлены навигация и упражнения IELTS Academic. [Лицензии материалов](CONTENT_LICENSE.md)

Независимый учебный проект. Материалы словаря могут содержать ошибки.
