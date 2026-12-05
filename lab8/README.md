# Лабораторна робота №8
## Робота з даними з API на TypeScript

**Дисципліна:** WEB-програмування
**Виконала:** Половко Аліна, група КН-42

## Мета роботи
Навчитися описувати структуру даних з API за допомогою `interface` у TypeScript, виконувати HTTP-запит до REST API через `fetch()`, використовувати `async/await`, передавати типізований масив `Sensor[]` між функціями та відображати отримані дані на HTML-сторінці. Також познайомитися з компіляцією TypeScript у JavaScript.

## Опис проєкту
Продовження проєкту «Акустична варта». У лабораторній роботі 7 завдання вже було виконано на JavaScript, тепер те саме виконується на TypeScript: структура даних описана типами, отриманий масив передається у функцію, яка створює картки сенсорів у DOM. Дані беруться з того самого MockAPI, що й раніше.

Потік даних:

```
MockAPI → fetch() → response.json() → Sensor[] → renderSensors() → HTML-картки
```

Потік компіляції:

```
src/sensors.ts → TypeScript compiler (npx tsc) → dist/sensors.js → index.html
```

## Структура проєкту
```
lab8/
├── index.html
├── images/
├── css/
│   ├── main.css
│   └── lab8.css
├── src/
│   └── sensors.ts        ← код, який пише студент
├── dist/
│   └── sensors.js        ← згенерований компілятором
├── screenshots/
│   ├── 01-sensors-page.png
│   ├── 02-network-200.png
│   ├── 03-tsc-build.png
│   └── 04-console.png
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore            ← node_modules/
└── README.md
```

`src/sensors.ts` я редагую вручну, а `dist/sensors.js` створює компілятор, і саме його підключено до сторінки.

## Підключення TypeScript

У корені проєкту виконано команди:
```
npm init -y
npm install -D typescript
npx tsc
```
- `npm init -y` створює `package.json`;
- `npm install -D typescript` встановлює TypeScript як dev dependency (`-D`): він потрібен під час розробки й компіляції, але не працює в браузері разом із сайтом;
- `npx tsc` компілює `src/sensors.ts` у `dist/sensors.js`.

Файл `tsconfig.json` містить мінімальну конфігурацію:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ES2020",
    "strict": true,
    "rootDir": "./src",
    "outDir": "./dist"
  }
}
```

| Параметр | Пояснення |
|---|---|
| `target` | яку версію JavaScript створювати після компіляції |
| `module` | який формат модулів використовувати в згенерованому JavaScript |
| `strict` | суворіша перевірка типів, щоб раніше бачити помилки |
| `rootDir` | папка з TypeScript-кодом: `./src` |
| `outDir` | папка, куди компілятор створює JavaScript: `./dist` |

У `.gitignore` додано `node_modules/`, щоб важка папка з залежностями не потрапила в репозиторій.

## API
- **Сервіс:** MockAPI (mockapi.io), проєкт `acoustic-watch`
- **API prefix:** `/api/v1`
- **Ресурс:** `sensors`
- **Endpoint:** https://6b13486cfcefbeb981f3d334.mockapi.io/api/v1/sensors

Використано той самий API, що й у лабораторній роботі 7 (методичка це дозволяє), у ньому шість сенсорів:

| name | district | noiseLevel | status |
|---|---|---|---|
| Сенсор Центр | Галицький | 72 | active |
| Сенсор Сихів | Сихівський | 58 | active |
| Сенсор Левандівка | Залізничний | 76 | inactive |
| Сенсор Підзамче | Шевченківський | 69 | active |
| Сенсор Личаків | Личаківський | 81 | active |
| Сенсор Наукова | Франківський | 64 | inactive |

Перед написанням коду endpoint відкрито в браузері: повернувся JSON-масив із сенсорами.

## Що реалізовано

**`interface Sensor`.** Описує, які поля має мати один сенсор і якого вони типу:
```ts
interface Sensor {
  id: string;
  name: string;
  district: string;
  noiseLevel: number;
  status: "active" | "inactive";
}
```
`noiseLevel` це число, а `status` може мати лише значення `"active"` або `"inactive"`. Запис `Sensor[]` означає масив об'єктів типу `Sensor`. Поле `id` описане за методичкою, але в цій роботі не використовується.

**`loadSensors()`** відповідає лише за отримання даних:
```ts
async function loadSensors(): Promise<void> {
  try {
    const response = await fetch(
      "https://6b13486cfcefbeb981f3d334.mockapi.io/api/v1/sensors"
    );

    if (!response.ok) {
      throw new Error("Не вдалося завантажити сенсори");
    }

    const sensors: Sensor[] = await response.json();
    renderSensors(sensors);
  } catch (error) {
    console.error("Помилка:", error);
  }
}
```
- `async` дозволяє використовувати `await` усередині функції;
- `await fetch(...)` чекає відповідь сервера, а `response.ok` перевіряє, чи вона успішна;
- `await response.json()` читає JSON, а `Sensor[]` вказує очікуваний тип результату;
- `Promise<void>` означає, що функція асинхронна й після завершення не повертає значення;
- `catch` виводить помилку в Console, якщо завантаження не вдалося.

**`renderSensors()`** відповідає лише за показ даних:
```ts
function renderSensors(sensors: Sensor[]): void {
  const container = document.querySelector<HTMLDivElement>("#sensors");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  sensors.forEach((sensor) => {
    const card = document.createElement("div");
    card.className = `sensor-card sensor-card--${sensor.status}`;

    card.innerHTML = `
      <h3>${sensor.name}</h3>
      <p>Район: ${sensor.district}</p>
      <p>Рівень шуму: ${sensor.noiseLevel} дБ</p>
      <p>Статус: ${sensor.status}</p>
    `;

    container.appendChild(card);
  });
}
```
- `querySelector<HTMLDivElement>` підказує TypeScript, що очікується `div`;
- якщо елемент `#sensors` не знайдено, `querySelector` поверне `null`, тому перед роботою з контейнером є перевірка;
- для кожного сенсора створюється `div.sensor-card`; додатковий клас `sensor-card--active` або `--inactive` змінює колір межі картки.

**Запуск.** У самому кінці файла викликається `loadSensors();`, тому завантаження починається одразу після виконання `sensors.js` браузером.

**Розмітка в `index.html`:**
```html
<section class="section sensors" id="active-sensors">
  <h2 class="section__title">Активні сенсори</h2>
  <div id="sensors" class="sensors__list"></div>
</section>

<script type="module" src="./dist/sensors.js"></script>
```
Сторінка підключає згенерований `dist/sensors.js`, а не `sensors.ts`. Через `type="module"` її відкривають через Live Server.

## Результат на сторінці

На сторінці відображається 6 карток із назвою, районом, рівнем шуму й статусом сенсора. Приклад: «Сенсор Центр», район Галицький, рівень шуму 72 дБ, статус active.

| № | Що перевірено | Результат |
|---|---|---|
| 1 | `npx tsc` виконується без помилок, створюється `dist/sensors.js` | ✅ |
| 2 | `index.html` підключає `./dist/sensors.js` | ✅ |
| 3 | На сторінці з'являються картки сенсорів | ✅ |
| 4 | Дані приходять з MockAPI, а не з масиву в коді | ✅ |
| 5 | У DevTools → Network запит `sensors` має статус 200 | ✅ |
| 6 | У DevTools → Console немає помилок | ✅ |

### Скриншоти

Сторінка з картками сенсорів:

![alt text](image.png)

DevTools → Network: запит `sensors`, статус 200:

![alt text](image-1.png)

Підключення TypeScript і компіляція (`npm init -y`, `npm install -D typescript`, `npx tsc`) та структура проєкту:

![alt text](image-2.png)

DevTools → Console без помилок:

![alt text](image-3.png)

## Посилання
- Репозиторій: https://github.com/apolovko2023-bit/WEBprog
- Опублікований сайт: https://apolovko2023-bit.github.io/WEBprog/lab8/
- MockAPI endpoint: https://6b13486cfcefbeb981f3d334.mockapi.io/api/v1/sensors

## Висновки
У ході лабораторної роботи я підключила TypeScript до проєкту «Акустична варта»: встановила його через npm, налаштувала `tsconfig.json` і зробила так, щоб код із `src/sensors.ts` компілювався в `dist/sensors.js`, який підключено до сторінки. Структуру даних сенсора описала через `interface Sensor`, а завантаження даних із MockAPI виконала функцією `loadSensors()` з `fetch()`, `async/await` та перевіркою `response.ok`. Отриманий масив `Sensor[]` передається у `renderSensors()`, яка створює картки в DOM, а помилки завантаження обробляються через `try/catch`. Роботу перевірено в браузері: у DevTools запит до `/sensors` успішний, а в Console немає помилок.