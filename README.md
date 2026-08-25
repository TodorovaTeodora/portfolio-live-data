# Portfolio Live Data

Responsive портфолио страница, която показва актуални данни от публичния GitHub API.

## Функционалности

- Секция „За мен“
- Responsive дизайн за компютър и телефон
- Данни на живо от GitHub профил
- Секция с последно актуализираните GitHub проекти
- Светла и тъмна тема със запазване на избора
- Контактна форма, която отваря приложението за електронна поща
- Състояние при зареждане
- Обработка на API и мрежови грешки
- Бутон за повторен опит
- Автоматизирани browser тестове за desktop и mobile

## Използвани технологии

- HTML5
- CSS3 и Flexbox
- JavaScript
- Fetch API
- GitHub REST API
- Playwright

## Стартиране

За директно стартиране на страницата не е нужно инсталиране на зависимости.

### Директно стартиране

Отворете файла `index.html` в браузър.

### Стартиране с локален сървър

Отворете терминал в директорията на проекта:

```powershell
cd {projectpath}
python -m http.server 8000
```

След това отворете:

http://localhost:8000

Сървърът се спира с `Ctrl+C`.

## Тестове

Инсталирайте тестовите зависимости и Chromium:

```powershell
npm install
npx playwright install chromium
```

Стартирайте тестовете:

```powershell
npm test
```

Тестовете проверяват desktop и mobile изгледите, зареждането на API данни,
грешки от GitHub API, запазването на избраната тема и контактната форма.

## API

Данните се зареждат от:

https://api.github.com/users/todorovateodora

## Автор

[Teodora Todorova](https://github.com/TodorovaTeodora)
