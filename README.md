# Лабораторна №2: резюме на HTML і React

## Частина 1. Чистий HTML

Відкрийте кореневий `index.html` у браузері. У цій версії немає CSS або JavaScript.

## Частина 2. React + Vite

Потрібні Git і Node.js 24 LTS. У терміналі VS Code:

```sh
cd lab_2_react
npm ci
npm run dev
```

Відкрийте адресу, яку покаже Vite (зазвичай http://localhost:5173). Перевірка коду: `npm run lint`. Збірка: `npm run build`.

Для перегляду дерева React встановіть [React Developer Tools](https://react.dev/learn/react-developer-tools). Відкрийте DevTools → Components і розгорніть `App`.

## Відновлення Git-історії і публікація

Архів містить готові файли в `lab_2/` та окремий Git bundle із двома комітами. Щоб отримати чистий репозиторій із цією історією, виконайте з папки, куди розпакували архів:

```sh
git clone -b main lab_2.bundle lab_2_git
cd lab_2_git
git remote remove origin
git log --oneline
```

На GitHub створіть порожній публічний репозиторій (без README, ліцензії та .gitignore). Спочатку перевірте вміст резюме, адже він буде публічним. Скопіюйте HTTPS-адресу свого репозиторію та підставте її в команду:

```sh
git remote add origin https://github.com/USER/REPO.git
git push -u origin main
```

Після відправлення вставте посилання на свій репозиторій у звіт Word.
