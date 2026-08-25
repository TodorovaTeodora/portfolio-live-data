# Portfolio Live Data

Responsive портфолио страница, която показва актуални данни от публичния GitHub API.

## Функционалности

- Секция „За мен“
- Responsive дизайн за компютър и телефон
- Данни на живо от GitHub профил
- Състояние при зареждане
- Обработка на API и мрежови грешки
- Бутон за повторен опит

## Използвани технологии

- HTML5
- CSS3 и Flexbox
- JavaScript
- Fetch API
- GitHub REST API

## Стартиране

Проектът не изисква инсталиране на зависимости.

### Директно стартиране

Отворете файла `index.html` в браузър.

### Стартиране с локален сървър

Отворете терминал в директорията на проекта:

```powershell
cd C:\Users\todortsv\portfolio-live-data
python -m http.server 8000
```

След това отворете:

http://localhost:8000

Сървърът се спира с `Ctrl+C`.

## Изисквания

- Съвременен уеб браузър
- Интернет връзка за зареждане на GitHub данните
- Python, ако използвате локалния сървър

## API

Данните се зареждат от:

```text
https://api.github.com/users/todorovateodora
```

## Автор

[Teodora Todorova](https://github.com/TodorovaTeodora)
