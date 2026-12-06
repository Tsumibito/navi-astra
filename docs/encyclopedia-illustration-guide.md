# Учебные иллюстрации для яхтенной энциклопедии Navi

Вдохновение — ясность японских учебных пособий о технике и природе. Рисунок передаёт устройство, положение деталей или действие так, чтобы читатель мог распознать их на своей яхте. Используем собственные изображения с единым визуальным языком.

## Какие статьи иллюстрировать

Ориентир — иллюстрации примерно у 80% статей. Отбираем их по учебной задаче.

- **Одна иллюстрация** помогает увидеть предмет на яхте, понять схему снастей, различить два направления или найти нужную деталь.
- **Две иллюстрации** помогают сопоставить два состояния, общий вид и крупный план или два похожих понятия. У каждой своя задача и подпись.
- **Текст и ссылки** достаточны, когда рисунок повторяет определение или требует слишком много условностей для понимания.

Начинаем с устройства яхты, швартовки, якорной стоянки, устройства парусов и навигационных углов. Для каждого рисунка сформулируйте один вопрос, на который читатель должен ответить после просмотра. Например, для шпринга — «От какой точки яхты к какой точке причала идёт каждый трос?»

## Визуальный язык

- **Композиция.** Простой ракурс, крупные контуры, свободные поля. Вид сверху подходит для взаимного положения деталей. Профиль показывает высоту и зазор. Один ракурс сохраняет единый масштаб всей сцены.
- **Линия и фактура.** Тонкий контур цвета индиго, матовая гуашь, спокойная светлая бумага. Лёгкая зернистость там, где она сохраняет читаемость тонких снастей. Мягкие тени помогают отделить детали.
- **Палитра.** Светлая слоновая кость, индиго, приглушённый сине-зелёный и серо-бежевый. Киноварный акцент выделяет объясняемую деталь. Форма и положение тоже выделяют её, чтобы смысл сохранялся в оттенках серого.
- **Подписи.** Термины, единицы и пояснения размещаем в подписи страницы на языке статьи. Один рисунок без надписей используется на RU, UA и EN. Краткий alt описывает, что изображено. Подпись объясняет читателю, что из рисунка следует.
- **Направления.** Указываем только осмысленные направления сил, перемещения или отсчёта. Если они нужны, задаём их отдельно и проверяем по источнику. У стрелки должно быть ясно, к чему она относится.

## От задания до публикации

1. Выберите учебную задачу и сверьте её с профильным источником. Зафиксируйте ракурс, положение объектов, точки крепления и детали, которые можно опустить.
2. Сгенерируйте оригинальную сцену в ImageGen. Возьмите утверждённые иллюстрации серии как визуальный референс для последующих. Геометрию каждого нового рисунка задавайте заново.
3. Проверьте картинку при ширине около 360 px. Для швартовки проследите каждый трос по всей длине, проверьте оба крепления и положение кранца. Для навигации проверьте начало отсчёта, направление угла и ориентацию судна. Отбросьте вариант, если он вводит в заблуждение.
4. Подготовьте WebP двух размеров с одинаковой композицией. В Astro добавьте запись по ключу понятия в [реестр иллюстраций](../src/data/encyclopedia-illustrations.json), укажите размеры изображения и подписи RU, UA и EN. Первый рисунок появляется после начального абзаца, второй — перед рекомендациями.
5. Пересоберите сайт из утверждённого снимка Studio. Проверьте, что рисунок и подпись видны на телефоне и компьютере, а язык, ширина и адрес ресурса верны во всех трёх версиях.

Техническая опора для пилота — [Рекомендации по швартовным тросам Royal Brighton Yacht Club](https://rbyc.org.au/wp-content/uploads/2022/09/Recommended-Dock-Line-Practices.pdf) и [руководство Practical Boat Owner по стоянке лагом](https://www.pbo.co.uk/expert-advice/how-to-moor-yacht-alongside-65705).

## Промпты пилота

Обе иллюстрации сгенерированы встроенным ImageGen.

### Шпринг

```text
Use case: scientific-educational. Asset: original illustrated yacht mooring glossary, spring lines. Original Japanese educational textbook illustration, a modern maritime manual, printed matte gouache and clean technical ink on warm near-white ivory paper. Fine dark indigo outlines, restrained desaturated blue-green water, cool gray-beige dock, ivory fiberglass hull, vermilion only on the object being explained. Deliberate empty margins, true geometric clarity and soft subtle paper grain. Landscape composition about 3:2, clean continuous edges. Fully finished educational artwork with no decorative background, flags, symbols, typography, numbers, watermarks, borders, instructions, or arrows.
Strict orthographic top view, no tilt or perspective. An actual recognizable small sailing yacht is parallel to a single straight continuous horizontal pier, pier in upper third, yacht in lower middle. Port-to-starboard view from above. Its blunt flat stern is LEFT, bow with a distinctly sharp tapered profile is RIGHT. Make the yacht 70% of the image width and its deck clearly visible, sails furled and no people. Water separates the objects as a clear horizontal narrow gap. Exactly TWO highly legible continuous red-orange ropes illustrate two opposing spring lines. FIRST: starts physically on a small deck cleat by the dock-facing side near the LEFT/stern and runs taut diagonally UP and RIGHT to a dark dock cleat just left of center, at about 45% of image width. SECOND: starts physically on a small deck cleat by the dock-facing side near the RIGHT/bow and runs taut diagonally UP and LEFT to a different small dark dock cleat just right of center, at about 55% of image width. The two taut lines converge inwards towards center but are separate, each stops at the correct visible small metal cleat, no crossing and no external dots. Two understated blue-gray oval fenders between hull and dock may be present, do not overlap ropes. Only these two ropes are visible, no other red elements. The dominant motif is the pair of opposing diagonals bridging the water gap, clear on a mobile screen. Deck details are simplified and never red. No standalone items floating in water. Do not copy any existing textbook or artist.
```

### Кранец

```text
Use case: scientific-educational. Asset: original illustrated yacht glossary, a protective cylindrical yacht fender. Original Japanese educational textbook illustration, a modern maritime manual, printed matte gouache and clean technical ink on warm near-white ivory paper. Fine dark indigo outlines, restrained desaturated blue-green water, cool gray-beige dock, ivory fiberglass hull, vermilion only on the object being explained. Deliberate empty margins, true geometric clarity and soft subtle paper grain. Landscape composition about 3:2, clean continuous edges. Fully finished educational artwork with no decorative background, flags, symbols, typography, numbers, watermarks, borders, instructions, or arrows.
One close-up diagram from a high 3/4 viewpoint, like carefully observed technical painting. Left is the continuous side of a modern ivory sailboat hull going out of frame, right is a low straight solid floating pontoon in light timber going out of frame, muted blue-green water in the narrow gap between. Only ONE visible protective boat fender: a distinctly cylindrical vermilion-orange inflatable fender hanging VERTICALLY, located visibly BETWEEN the pontoon side and the yacht hull, high enough for its middle to be level with the pontoon edge. Its long axis is vertical and bottom end stays above water; both adjacent surfaces are clearly distinguishable. A thin dark lanyard attached to the top eye goes up to a single yacht-side deck fitting, never to the pontoon. Show the top surface of the deck and pontoon enough to orient, leave a small visual gap on either side of the fender to make its location obvious. Use slightly exaggerated visual thickness so the object is easy to identify on a phone. No buoy, no orange ropes, no multiple fenders, no people, no metal spring, no signs, no arrows. Do not copy any existing textbook or artist.
```

Для финального варианта приблизили понтон к яхте, чтобы кромка приходилась примерно на середину кранца.

```text
Edit the supplied educational sailboat-fender illustration. Keep the visual style, colors, boat, camera angle, deck fitting, fender and its lanyard. Make only one clear technical correction: move the entire pontoon slightly closer to the hull, keep its inner side straight, and make its top inner edge meet the fender's outer side at about the fender's mid-height. The fender must be visibly sandwiched between the boat's hull and the pontoon edge around the middle of its cylindrical body, with its bottom still above water. Keep the lanyard fastened to the yacht, and show enough water fore and aft of the fender to tell where the gap is. Preserve warm paper, fine indigo ink, muted blue-green water and sole vermilion accent. No markings, arrows, letters or added gear.
```
