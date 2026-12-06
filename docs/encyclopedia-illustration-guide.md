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
3. Проверьте картинку при ширине около 360 px. Для швартовки проследите каждый трос по всей длине, проверьте оба крепления и положение кранца. Для кранца проследите штерт от проушины до леера и проверьте два обноса выбленочного узла и ходовой конец под перекрестием. В якорном соединении проследите непрерывную связь цепи, скобы и веретена. Проверьте, где проходит палец скобы и что удерживает каждую деталь. Для навигации проверьте начало отсчёта, направление угла и ориентацию судна. Отбросьте вариант, если он вводит в заблуждение.
4. Подготовьте WebP двух размеров с одинаковой композицией. В Astro добавьте запись по ключу понятия в [реестр иллюстраций](../src/data/encyclopedia-illustrations.json), укажите размеры изображения и подписи RU, UA и EN. Первый рисунок появляется после начального абзаца, второй — перед рекомендациями.
5. Пересоберите сайт из утверждённого снимка Studio. Проверьте, что рисунок и подпись видны на телефоне и компьютере, а язык, ширина и адрес ресурса верны во всех трёх версиях.

Первый рисунок становится изображением для карточек ссылок и указывается в структурированных данных как основное изображение страницы. В карту сайта попадают полноразмерные версии всех рисунков статьи. Alt-текст и подпись берутся из того же реестра. [Рекомендации Google по изображениям](https://developers.google.com/search/docs/appearance/google-images)

Для редакционного резерва внесите проверенный рисунок и подписи в реестр до утверждения трёх версий термина в Studio. Рисунок появится в статье и карте сайта автоматически, когда Studio выпустит термин.

На иллюстрации защиты от перетирания должен быть виден весь участок соприкосновения троса с кромкой. Чехол повторяет изгиб троса и выходит за зону контакта с обеих сторон. Если рисунок объясняет работу чехла, достаточно показать клюз и проходящий через него швартов. [Practical Boat Owner](https://www.pbo.co.uk/expert-advice/how-to-protect-against-rope-chafe-102231)

В статье о причальной тумбе общий рисунок показывает положение неподвижной петли. Переплетение булиня видно крупным планом на фотографии [USCG PTC Developer](https://commons.wikimedia.org/wiki/File:Knot-bowline-ABoK_1010-USCG.jpg). Фотография уменьшена и переведена в WebP. Рисунок использует её как референс для узла. Оба изображения доступны по лицензии [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Техническая опора для пилота — [Рекомендации по швартовным тросам Royal Brighton Yacht Club](https://rbyc.org.au/wp-content/uploads/2022/09/Recommended-Dock-Line-Practices.pdf) и [руководство Practical Boat Owner по стоянке лагом](https://www.pbo.co.uk/expert-advice/how-to-moor-yacht-alongside-65705).

Для парусного вооружения сверяем положение мачты, штага и углов паруса по [руководству MIT Sailing](https://sailing.mit.edu/lts/sailing-booklet/booklet.pdf#page=5) и [схеме стакселя Modern Sailing](https://www.modernsailing.com/sites/default/files/documents/BK%20Manual%20ASA%20101%20Sportboat.pdf#page=9). Для якоря сверяем форму лапы, направление тяги и соединение цепи с веретеном по [руководству Rocna](https://rocna.com/user-guide/).

## Промпты пилота

Обе иллюстрации сгенерированы встроенным ImageGen.

### Шпринг

```text
Use case: scientific-educational. Asset: original illustrated yacht mooring glossary, spring lines. Original Japanese educational textbook illustration, a modern maritime manual, printed matte gouache and clean technical ink on warm near-white ivory paper. Fine dark indigo outlines, restrained desaturated blue-green water, cool gray-beige dock, ivory fiberglass hull, vermilion only on the object being explained. Deliberate empty margins, true geometric clarity and soft subtle paper grain. Landscape composition about 3:2, clean continuous edges. Fully finished educational artwork with no decorative background, flags, symbols, typography, numbers, watermarks, borders, instructions, or arrows.
Strict orthographic top view, no tilt or perspective. An actual recognizable small sailing yacht is parallel to a single straight continuous horizontal pier, pier in upper third, yacht in lower middle. Port-to-starboard view from above. Its blunt flat stern is LEFT, bow with a distinctly sharp tapered profile is RIGHT. Make the yacht 70% of the image width and its deck clearly visible, sails furled and no people. Water separates the objects as a clear horizontal narrow gap. Exactly TWO highly legible continuous red-orange ropes illustrate two opposing spring lines. FIRST: starts physically on a small deck cleat by the dock-facing side near the LEFT/stern and runs taut diagonally UP and RIGHT to a dark dock cleat just left of center, at about 45% of image width. SECOND: starts physically on a small deck cleat by the dock-facing side near the RIGHT/bow and runs taut diagonally UP and LEFT to a different small dark dock cleat just right of center, at about 55% of image width. The two taut lines converge inwards towards center but are separate, each stops at the correct visible small metal cleat, no crossing and no external dots. Two understated blue-gray oval fenders between hull and dock may be present, do not overlap ropes. Only these two ropes are visible, no other red elements. The dominant motif is the pair of opposing diagonals bridging the water gap, clear on a mobile screen. Deck details are simplified and never red. No standalone items floating in water. Do not copy any existing textbook or artist.
```

### Кранец

На исправленной иллюстрации штерт закреплён выбленочным узлом на леере между двумя стойками. Кранец висит между бортом и понтоном так, чтобы кромка понтона приходилась примерно на середину кранца. Форма узла сверена с [Animated Knots](https://www.animatedknots.com/clove-hitch-knot-rope-end) и [American Sailing Journal](https://americansailing.com/asj/asj_2011_04_winter.pdf#page=13).

```text
Edit the existing fender illustration. Keep the warm ivory paper, matte gouache and indigo outlines, the yacht on the left, the timber pontoon on the right, and the red fender between them. Remove the separate deck fitting. Lead a single ochre-red lanyard from the upper eye of the fender to the continuous stainless steel lifeline between two stanchions. Tie a visible clove hitch directly around that lifeline with two turns around the same cable, a diagonal crossing on the near face and the short free end tucked under the crossing. The standing part runs down to the fender eye. Keep the middle of the fender level with the pontoon edge. No extra fitting, inset, labels or arrows. Landscape 3:2.
```
