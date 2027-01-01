/*
 * Product Recalls cards: the recalled products among the devices of the home, and the recalls of the brands followed.
 * Served by the product_recalls integration (https://github.com/juju35/ha-product-recalls).
 */
const PRODUCT_RECALLS_CARD_VERSION = '1.1.0';

// UI strings, one entry per language (the names of the entities and of their states are Home Assistant's).
const STRINGS = {
  en: { title: 'Product recalls', none: 'Add the Product Recalls integration first', at_home: 'At home: {n}', check: 'To check: {n}', clear: 'No recall', sub: '{n} devices compared', exact: 'Exact model', brand: 'Brand', followed: 'Followed', h_check: 'To check · the brand matches, not the model', h_followed: 'Followed brands', yours: 'You have: {d}', sheet: 'Official sheet', call: 'Call', handled: 'Handled', all: 'All recalls', sold: 'Sold from {a} to {b}', until: 'until {d}', pos: 'Sheet {i} of {n}', next: 'Next: {x}', all_ok: 'None of your devices is recalled', published: 'published {d}', no_data: 'The register could not be read: nothing is known about your devices for now', ed_show_followed: 'Followed brands', expand: 'Show the full card', collapse: 'Back to the compact view', ed_title: 'Title', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatic (follows the theme)', ed_day: 'Day', ed_night: 'Night' },
  fr: { title: 'Rappels produits', none: 'Ajoutez d\'abord l\'intégration Product Recalls', at_home: 'Chez vous : {n}', check: 'À vérifier : {n}', clear: 'Aucun rappel', sub: '{n} appareils comparés', exact: 'Modèle exact', brand: 'Marque', followed: 'Suivie', h_check: 'À vérifier · la marque correspond, pas le modèle', h_followed: 'Marques suivies', yours: 'Vous avez : {d}', sheet: 'Fiche officielle', call: 'Appeler', handled: 'Traité', all: 'Tous les rappels', sold: 'Vendu du {a} au {b}', until: 'jusqu\'au {d}', pos: 'Fiche {i} sur {n}', next: 'Suivante : {x}', all_ok: 'Aucun de vos appareils n\'est rappelé', published: 'publié {d}', no_data: 'Le registre n\'a pas pu être lu : rien n\'est connu de vos appareils pour l\'instant', ed_show_followed: 'Marques suivies', expand: 'Afficher la carte complète', collapse: 'Revenir à la vue compacte', ed_title: 'Titre', ed_animations: 'Animations', ed_illustration_theme: 'Illustration', ed_auto: 'Automatique (suit le thème)', ed_day: 'Jour', ed_night: 'Nuit' },
  de: { title: 'Produktrückrufe', none: 'Fügen Sie zuerst die Integration Product Recalls hinzu', at_home: 'Zu Hause: {n}', check: 'Zu prüfen: {n}', clear: 'Kein Rückruf', sub: '{n} Geräte verglichen', exact: 'Genaues Modell', brand: 'Marke', followed: 'Beobachtet', h_check: 'Zu prüfen · die Marke passt, das Modell nicht', h_followed: 'Beobachtete Marken', yours: 'Sie haben: {d}', sheet: 'Offizielles Blatt', call: 'Anrufen', handled: 'Erledigt', all: 'Alle Rückrufe', sold: 'Verkauft vom {a} bis {b}', until: 'bis {d}', pos: 'Blatt {i} von {n}', next: 'Nächstes: {x}', all_ok: 'Keines Ihrer Geräte ist zurückgerufen', published: 'veröffentlicht {d}', no_data: 'Das Register konnte nicht gelesen werden: Zu Ihren Geräten ist derzeit nichts bekannt', ed_show_followed: 'Beobachtete Marken', expand: 'Vollständige Karte anzeigen', collapse: 'Zurück zur kompakten Ansicht', ed_title: 'Titel', ed_animations: 'Animationen', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisch (folgt dem Design)', ed_day: 'Tag', ed_night: 'Nacht' },
  es: { title: 'Retiradas de productos', none: 'Añada primero la integración Product Recalls', at_home: 'En casa: {n}', check: 'Por comprobar: {n}', clear: 'Ninguna retirada', sub: '{n} dispositivos comparados', exact: 'Modelo exacto', brand: 'Marca', followed: 'Seguida', h_check: 'Por comprobar · coincide la marca, no el modelo', h_followed: 'Marcas seguidas', yours: 'Usted tiene: {d}', sheet: 'Ficha oficial', call: 'Llamar', handled: 'Resuelta', all: 'Todas las retiradas', sold: 'Vendido del {a} al {b}', until: 'hasta el {d}', pos: 'Ficha {i} de {n}', next: 'Siguiente: {x}', all_ok: 'Ninguno de sus dispositivos está retirado', published: 'publicado {d}', no_data: 'No se pudo leer el registro: por ahora no se sabe nada de sus dispositivos', ed_show_followed: 'Marcas seguidas', expand: 'Mostrar la tarjeta completa', collapse: 'Volver a la vista compacta', ed_title: 'Título', ed_animations: 'Animaciones', ed_illustration_theme: 'Ilustración', ed_auto: 'Automática (sigue el tema)', ed_day: 'Día', ed_night: 'Noche' },
  it: { title: 'Richiami di prodotti', none: 'Aggiungi prima l\'integrazione Product Recalls', at_home: 'In casa: {n}', check: 'Da verificare: {n}', clear: 'Nessun richiamo', sub: '{n} dispositivi confrontati', exact: 'Modello esatto', brand: 'Marca', followed: 'Seguita', h_check: 'Da verificare · la marca corrisponde, non il modello', h_followed: 'Marche seguite', yours: 'Hai: {d}', sheet: 'Scheda ufficiale', call: 'Chiama', handled: 'Gestito', all: 'Tutti i richiami', sold: 'Venduto dal {a} al {b}', until: 'fino al {d}', pos: 'Scheda {i} di {n}', next: 'Prossima: {x}', all_ok: 'Nessuno dei tuoi dispositivi è richiamato', published: 'pubblicato {d}', no_data: 'Impossibile leggere il registro: per ora non si sa nulla dei tuoi dispositivi', ed_show_followed: 'Marche seguite', expand: 'Mostra la scheda completa', collapse: 'Torna alla vista compatta', ed_title: 'Titolo', ed_animations: 'Animazioni', ed_illustration_theme: 'Illustrazione', ed_auto: 'Automatica (segue il tema)', ed_day: 'Giorno', ed_night: 'Notte' },
  nl: { title: 'Productterugroepingen', none: 'Voeg eerst de integratie Product Recalls toe', at_home: 'In huis: {n}', check: 'Te controleren: {n}', clear: 'Geen terugroeping', sub: '{n} apparaten vergeleken', exact: 'Exact model', brand: 'Merk', followed: 'Gevolgd', h_check: 'Te controleren · het merk klopt, het model niet', h_followed: 'Gevolgde merken', yours: 'U heeft: {d}', sheet: 'Officieel blad', call: 'Bellen', handled: 'Afgehandeld', all: 'Alle terugroepingen', sold: 'Verkocht van {a} tot {b}', until: 'tot {d}', pos: 'Blad {i} van {n}', next: 'Volgende: {x}', all_ok: 'Geen van uw apparaten is teruggeroepen', published: 'gepubliceerd {d}', no_data: 'Het register kon niet worden gelezen: over uw apparaten is nu niets bekend', ed_show_followed: 'Gevolgde merken', expand: 'Volledige kaart tonen', collapse: 'Terug naar de compacte weergave', ed_title: 'Titel', ed_animations: 'Animaties', ed_illustration_theme: 'Illustratie', ed_auto: 'Automatisch (volgt het thema)', ed_day: 'Dag', ed_night: 'Nacht' },
  pt: { title: 'Recolhas de produtos', none: 'Adicione primeiro a integração Product Recalls', at_home: 'Em casa: {n}', check: 'A verificar: {n}', clear: 'Nenhuma recolha', sub: '{n} dispositivos comparados', exact: 'Modelo exato', brand: 'Marca', followed: 'Seguida', h_check: 'A verificar · a marca corresponde, o modelo não', h_followed: 'Marcas seguidas', yours: 'Tem: {d}', sheet: 'Ficha oficial', call: 'Ligar', handled: 'Tratada', all: 'Todas as recolhas', sold: 'Vendido de {a} a {b}', until: 'até {d}', pos: 'Ficha {i} de {n}', next: 'Seguinte: {x}', all_ok: 'Nenhum dos seus dispositivos foi recolhido', published: 'publicado {d}', no_data: 'Não foi possível ler o registo: por agora nada se sabe dos seus aparelhos', ed_show_followed: 'Marcas seguidas', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
  pl: { title: 'Wycofane produkty', none: 'Najpierw dodaj integrację Product Recalls', at_home: 'W domu: {n}', check: 'Do sprawdzenia: {n}', clear: 'Brak wycofań', sub: 'Porównane urządzenia: {n}', exact: 'Dokładny model', brand: 'Marka', followed: 'Obserwowana', h_check: 'Do sprawdzenia · zgadza się marka, nie model', h_followed: 'Obserwowane marki', yours: 'Masz: {d}', sheet: 'Oficjalna karta', call: 'Zadzwoń', handled: 'Załatwione', all: 'Wszystkie wycofania', sold: 'Sprzedawany od {a} do {b}', until: 'do {d}', pos: 'Karta {i} z {n}', next: 'Następna: {x}', all_ok: 'Żadne z Twoich urządzeń nie zostało wycofane', published: 'opublikowano {d}', no_data: 'Nie udało się odczytać rejestru: na razie nic nie wiadomo o Twoich urządzeniach', ed_show_followed: 'Obserwowane marki', expand: 'Pokaż pełną kartę', collapse: 'Wróć do widoku kompaktowego', ed_title: 'Tytuł', ed_animations: 'Animacje', ed_illustration_theme: 'Ilustracja', ed_auto: 'Automatycznie (zgodnie z motywem)', ed_day: 'Dzień', ed_night: 'Noc' },
  sr: { title: 'Опозиви производа', none: 'Прво додајте интеграцију за опозиве производа', at_home: 'У кући: {n}', check: 'За проверу: {n}', clear: 'Нема опозива', sub: 'Упоређено уређаја: {n}', exact: 'Тачан модел', brand: 'Марка', followed: 'Праћена', h_check: 'За проверу · марка се поклапа, модел не', h_followed: 'Праћене марке', yours: 'Имате: {d}', sheet: 'Званични лист', call: 'Позови', handled: 'Решено', all: 'Сви опозиви', sold: 'Продавано од {a} до {b}', until: 'до {d}', pos: 'Лист {i} од {n}', next: 'Следећи: {x}', all_ok: 'Ниједан ваш уређај није опозван', published: 'објављено {d}', no_data: 'Регистар није могао да се прочита: за сада се ништа не зна о вашим уређајима', ed_show_followed: 'Праћене марке', expand: 'Прикажи целу картицу', collapse: 'Назад на сажети приказ', ed_title: 'Наслов', ed_animations: 'Анимације', ed_illustration_theme: 'Илустрација', ed_auto: 'Аутоматски (прати тему)', ed_day: 'Дан', ed_night: 'Ноћ' },
  ro: { title: 'Rechemări de produse', none: 'Adăugați mai întâi integrarea Product Recalls', at_home: 'Acasă: {n}', check: 'De verificat: {n}', clear: 'Nicio rechemare', sub: '{n} dispozitive comparate', exact: 'Model exact', brand: 'Marcă', followed: 'Urmărită', h_check: 'De verificat · marca se potrivește, modelul nu', h_followed: 'Mărci urmărite', yours: 'Aveți: {d}', sheet: 'Fișa oficială', call: 'Sună', handled: 'Rezolvat', all: 'Toate rechemările', sold: 'Vândut de la {a} la {b}', until: 'până la {d}', pos: 'Fișa {i} din {n}', next: 'Următoarea: {x}', all_ok: 'Niciun dispozitiv nu este rechemat', published: 'publicat {d}', no_data: 'Registrul nu a putut fi citit: deocamdată nu se știe nimic despre dispozitivele dvs.', ed_show_followed: 'Mărci urmărite', expand: 'Afișează cardul complet', collapse: 'Înapoi la vederea compactă', ed_title: 'Titlu', ed_animations: 'Animații', ed_illustration_theme: 'Ilustrație', ed_auto: 'Automat (urmează tema)', ed_day: 'Zi', ed_night: 'Noapte' },
  da: { title: 'Produkttilbagekaldelser', none: 'Tilføj først integrationen Product Recalls', at_home: 'I hjemmet: {n}', check: 'At tjekke: {n}', clear: 'Ingen tilbagekaldelse', sub: '{n} enheder sammenlignet', exact: 'Præcis model', brand: 'Mærke', followed: 'Fulgt', h_check: 'At tjekke · mærket passer, modellen gør ikke', h_followed: 'Fulgte mærker', yours: 'Du har: {d}', sheet: 'Officielt ark', call: 'Ring', handled: 'Håndteret', all: 'Alle tilbagekaldelser', sold: 'Solgt fra {a} til {b}', until: 'indtil {d}', pos: 'Ark {i} af {n}', next: 'Næste: {x}', all_ok: 'Ingen af dine enheder er tilbagekaldt', published: 'offentliggjort {d}', no_data: 'Registret kunne ikke læses: intet vides om dine enheder lige nu', ed_show_followed: 'Fulgte mærker', expand: 'Vis hele kortet', collapse: 'Tilbage til den kompakte visning', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatisk (følger temaet)', ed_day: 'Dag', ed_night: 'Nat' },
  sv: { title: 'Produktåterkallelser', none: 'Lägg först till integrationen Product Recalls', at_home: 'Hemma: {n}', check: 'Att kontrollera: {n}', clear: 'Ingen återkallelse', sub: '{n} enheter jämförda', exact: 'Exakt modell', brand: 'Märke', followed: 'Följt', h_check: 'Att kontrollera · märket stämmer, inte modellen', h_followed: 'Följda märken', yours: 'Du har: {d}', sheet: 'Officiellt blad', call: 'Ring', handled: 'Hanterad', all: 'Alla återkallelser', sold: 'Såldes från {a} till {b}', until: 'till {d}', pos: 'Blad {i} av {n}', next: 'Nästa: {x}', all_ok: 'Ingen av dina enheter är återkallad', published: 'publicerad {d}', no_data: 'Registret kunde inte läsas: inget är känt om dina enheter just nu', ed_show_followed: 'Följda märken', expand: 'Visa hela kortet', collapse: 'Tillbaka till den kompakta vyn', ed_title: 'Titel', ed_animations: 'Animationer', ed_illustration_theme: 'Illustration', ed_auto: 'Automatiskt (följer temat)', ed_day: 'Dag', ed_night: 'Natt' },
  bg: { title: 'Изтеглени продукти', none: 'Първо добавете интеграцията Product Recalls', at_home: 'У дома: {n}', check: 'За проверка: {n}', clear: 'Няма изтегляния', sub: 'Сравнени устройства: {n}', exact: 'Точен модел', brand: 'Марка', followed: 'Следена', h_check: 'За проверка · марката съвпада, моделът не', h_followed: 'Следени марки', yours: 'Имате: {d}', sheet: 'Официален лист', call: 'Обади се', handled: 'Решено', all: 'Всички изтегляния', sold: 'Продаван от {a} до {b}', until: 'до {d}', pos: 'Лист {i} от {n}', next: 'Следващ: {x}', all_ok: 'Нито едно ваше устройство не е изтеглено', published: 'публикувано {d}', no_data: 'Регистърът не можа да бъде прочетен: засега нищо не се знае за вашите устройства', ed_show_followed: 'Следени марки', expand: 'Покажи цялата карта', collapse: 'Обратно към компактния изглед', ed_title: 'Заглавие', ed_animations: 'Анимации', ed_illustration_theme: 'Илюстрация', ed_auto: 'Автоматично (според темата)', ed_day: 'Ден', ed_night: 'Нощ' },
  ru: { title: 'Отзывы товаров', none: 'Сначала добавьте интеграцию Product Recalls', at_home: 'Дома: {n}', check: 'Проверить: {n}', clear: 'Отзывов нет', sub: 'Сравнено устройств: {n}', exact: 'Точная модель', brand: 'Марка', followed: 'Отслеживается', h_check: 'Проверить · марка совпадает, модель нет', h_followed: 'Отслеживаемые марки', yours: 'У вас: {d}', sheet: 'Официальный лист', call: 'Позвонить', handled: 'Обработано', all: 'Все отзывы', sold: 'Продавался с {a} по {b}', until: 'до {d}', pos: 'Лист {i} из {n}', next: 'Далее: {x}', all_ok: 'Ни одно ваше устройство не отозвано', published: 'опубликовано {d}', no_data: 'Не удалось прочитать реестр: пока о ваших устройствах ничего не известно', ed_show_followed: 'Отслеживаемые марки', expand: 'Показать полную карточку', collapse: 'Вернуться к компактному виду', ed_title: 'Заголовок', ed_animations: 'Анимации', ed_illustration_theme: 'Иллюстрация', ed_auto: 'Автоматически (по теме)', ed_day: 'День', ed_night: 'Ночь' },
  uk: { title: 'Відкликання товарів', none: 'Спершу додайте інтеграцію Product Recalls', at_home: 'Удома: {n}', check: 'Перевірити: {n}', clear: 'Відкликань немає', sub: 'Порівняно пристроїв: {n}', exact: 'Точна модель', brand: 'Марка', followed: 'Відстежується', h_check: 'Перевірити · марка збігається, модель ні', h_followed: 'Марки зі списку', yours: 'У вас: {d}', sheet: 'Офіційний аркуш', call: 'Зателефонувати', handled: 'Опрацьовано', all: 'Усі відкликання', sold: 'Продавався з {a} до {b}', until: 'до {d}', pos: 'Аркуш {i} з {n}', next: 'Далі: {x}', all_ok: 'Жоден ваш пристрій не відкликано', published: 'опубліковано {d}', no_data: 'Не вдалося прочитати реєстр: поки що про ваші пристрої нічого не відомо', ed_show_followed: 'Марки зі списку', expand: 'Показати повну картку', collapse: 'Повернутися до компактного вигляду', ed_title: 'Заголовок', ed_animations: 'Анімації', ed_illustration_theme: 'Ілюстрація', ed_auto: 'Автоматично (за темою)', ed_day: 'День', ed_night: 'Ніч' },
  hu: { title: 'Termékvisszahívások', none: 'Előbb adja hozzá a Product Recalls integrációt', at_home: 'Otthon: {n}', check: 'Ellenőrizendő: {n}', clear: 'Nincs visszahívás', sub: '{n} eszköz összevetve', exact: 'Pontos modell', brand: 'Márka', followed: 'Követett', h_check: 'Ellenőrizendő · a márka egyezik, a modell nem', h_followed: 'Követett márkák', yours: 'Önnek van: {d}', sheet: 'Hivatalos adatlap', call: 'Hívás', handled: 'Elintézve', all: 'Minden visszahívás', sold: 'Árusítva: {a} – {b}', until: 'eddig: {d}', pos: '{i}. adatlap / {n}', next: 'Következő: {x}', all_ok: 'Egyik eszközét sem hívták vissza', published: 'közzétéve {d}', no_data: 'A nyilvántartást nem sikerült beolvasni: egyelőre semmit sem tudni az eszközeiről', ed_show_followed: 'Követett márkák', expand: 'A teljes kártya megjelenítése', collapse: 'Vissza a kompakt nézethez', ed_title: 'Cím', ed_animations: 'Animációk', ed_illustration_theme: 'Illusztráció', ed_auto: 'Automatikus (a témát követi)', ed_day: 'Nappal', ed_night: 'Éjszaka' },
  sk: { title: 'Stiahnuté výrobky', none: 'Najprv pridajte integráciu Product Recalls', at_home: 'Doma: {n}', check: 'Overiť: {n}', clear: 'Žiadne stiahnutie', sub: 'Porovnané zariadenia: {n}', exact: 'Presný model', brand: 'Značka', followed: 'Sledovaná', h_check: 'Overiť · značka sedí, model nie', h_followed: 'Sledované značky', yours: 'Máte: {d}', sheet: 'Oficiálny list', call: 'Zavolať', handled: 'Vybavené', all: 'Všetky stiahnutia', sold: 'Predávané od {a} do {b}', until: 'do {d}', pos: 'List {i} z {n}', next: 'Ďalší: {x}', all_ok: 'Žiadne z vašich zariadení nie je stiahnuté', published: 'zverejnené {d}', no_data: 'Register sa nepodarilo prečítať: o vašich zariadeniach zatiaľ nič nevieme', ed_show_followed: 'Sledované značky', expand: 'Zobraziť celú kartu', collapse: 'Späť na kompaktné zobrazenie', ed_title: 'Názov', ed_animations: 'Animácie', ed_illustration_theme: 'Ilustrácia', ed_auto: 'Automaticky (podľa motívu)', ed_day: 'Deň', ed_night: 'Noc' },
  cs: { title: 'Stažené výrobky', none: 'Nejprve přidejte integraci Product Recalls', at_home: 'Doma: {n}', check: 'Ověřit: {n}', clear: 'Žádné stažení', sub: 'Porovnaná zařízení: {n}', exact: 'Přesný model', brand: 'Značka', followed: 'Sledovaná', h_check: 'Ověřit · značka sedí, model ne', h_followed: 'Sledované značky', yours: 'Máte: {d}', sheet: 'Oficiální list', call: 'Zavolat', handled: 'Vyřízeno', all: 'Všechna stažení', sold: 'Prodáváno od {a} do {b}', until: 'do {d}', pos: 'List {i} z {n}', next: 'Další: {x}', all_ok: 'Žádné z vašich zařízení není staženo', published: 'zveřejněno {d}', no_data: 'Registr se nepodařilo přečíst: o vašich zařízeních zatím nic nevíme', ed_show_followed: 'Sledované značky', expand: 'Zobrazit celou kartu', collapse: 'Zpět na kompaktní zobrazení', ed_title: 'Název', ed_animations: 'Animace', ed_illustration_theme: 'Ilustrace', ed_auto: 'Automaticky (podle motivu)', ed_day: 'Den', ed_night: 'Noc' },
  sl: { title: 'Odpoklici izdelkov', none: 'Najprej dodajte integracijo Product Recalls', at_home: 'Doma: {n}', check: 'Za preverjanje: {n}', clear: 'Ni odpoklicev', sub: 'Primerjane naprave: {n}', exact: 'Točen model', brand: 'Znamka', followed: 'Spremljana', h_check: 'Za preverjanje · znamka se ujema, model ne', h_followed: 'Spremljane znamke', yours: 'Imate: {d}', sheet: 'Uradni list', call: 'Pokliči', handled: 'Urejeno', all: 'Vsi odpoklici', sold: 'Prodajano od {a} do {b}', until: 'do {d}', pos: 'List {i} od {n}', next: 'Naslednji: {x}', all_ok: 'Nobena vaša naprava ni odpoklicana', published: 'objavljeno {d}', no_data: 'Registra ni bilo mogoče prebrati: o vaših napravah za zdaj ni nič znanega', ed_show_followed: 'Spremljane znamke', expand: 'Prikaži celotno kartico', collapse: 'Nazaj na strnjen pogled', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Samodejno (po temi)', ed_day: 'Dan', ed_night: 'Noč' },
  lv: { title: 'Preču atsaukumi', none: 'Vispirms pievienojiet integrāciju Product Recalls', at_home: 'Mājās: {n}', check: 'Pārbaudīt: {n}', clear: 'Nav atsaukumu', sub: 'Salīdzinātas ierīces: {n}', exact: 'Precīzs modelis', brand: 'Zīmols', followed: 'Sekots', h_check: 'Pārbaudīt · zīmols sakrīt, modelis nē', h_followed: 'Sekotie zīmoli', yours: 'Jums ir: {d}', sheet: 'Oficiālā lapa', call: 'Zvanīt', handled: 'Nokārtots', all: 'Visi atsaukumi', sold: 'Pārdots no {a} līdz {b}', until: 'līdz {d}', pos: 'Lapa {i} no {n}', next: 'Nākamā: {x}', all_ok: 'Neviena jūsu ierīce nav atsaukta', published: 'publicēts {d}', no_data: 'Reģistru neizdevās nolasīt: par jūsu ierīcēm pagaidām nekas nav zināms', ed_show_followed: 'Sekotie zīmoli', expand: 'Rādīt pilnu karti', collapse: 'Atpakaļ uz kompakto skatu', ed_title: 'Virsraksts', ed_animations: 'Animācijas', ed_illustration_theme: 'Ilustrācija', ed_auto: 'Automātiski (pēc tēmas)', ed_day: 'Diena', ed_night: 'Nakts' },
  el: { title: 'Ανακλήσεις προϊόντων', none: 'Προσθέστε πρώτα την ενσωμάτωση Product Recalls', at_home: 'Στο σπίτι: {n}', check: 'Προς έλεγχο: {n}', clear: 'Καμία ανάκληση', sub: '{n} συσκευές συγκρίθηκαν', exact: 'Ακριβές μοντέλο', brand: 'Μάρκα', followed: 'Παρακολουθείται', h_check: 'Προς έλεγχο · ταιριάζει η μάρκα, όχι το μοντέλο', h_followed: 'Μάρκες που παρακολουθείτε', yours: 'Έχετε: {d}', sheet: 'Επίσημο δελτίο', call: 'Κλήση', handled: 'Διευθετήθηκε', all: 'Όλες οι ανακλήσεις', sold: 'Πωλήθηκε από {a} έως {b}', until: 'έως {d}', pos: 'Δελτίο {i} από {n}', next: 'Επόμενο: {x}', all_ok: 'Καμία συσκευή σας δεν έχει ανακληθεί', published: 'δημοσιεύτηκε {d}', no_data: 'Δεν ήταν δυνατή η ανάγνωση του μητρώου: προς το παρόν δεν γνωρίζουμε τίποτα για τις συσκευές σας', ed_show_followed: 'Μάρκες που παρακολουθείτε', expand: 'Εμφάνιση πλήρους κάρτας', collapse: 'Επιστροφή στη συμπαγή προβολή', ed_title: 'Τίτλος', ed_animations: 'Κινούμενα σχέδια', ed_illustration_theme: 'Εικονογράφηση', ed_auto: 'Αυτόματα (σύμφωνα με το θέμα)', ed_day: 'Ημέρα', ed_night: 'Νύχτα' },
  'sr-Latn': { title: 'Opozivi proizvoda', none: 'Prvo dodajte integraciju za opozive proizvoda', at_home: 'U kući: {n}', check: 'Za proveru: {n}', clear: 'Nema opoziva', sub: 'Upoređeno uređaja: {n}', exact: 'Tačan model', brand: 'Marka', followed: 'Praćena', h_check: 'Za proveru · marka se poklapa, model ne', h_followed: 'Praćene marke', yours: 'Imate: {d}', sheet: 'Zvanični list', call: 'Pozovi', handled: 'Rešeno', all: 'Svi opozivi', sold: 'Prodavano od {a} do {b}', until: 'do {d}', pos: 'List {i} od {n}', next: 'Sledeći: {x}', all_ok: 'Nijedan vaš uređaj nije opozvan', published: 'objavljeno {d}', no_data: 'Registar nije mogao da se pročita: za sada se ništa ne zna o vašim uređajima', ed_show_followed: 'Praćene marke', expand: 'Prikaži celu karticu', collapse: 'Nazad na sažeti prikaz', ed_title: 'Naslov', ed_animations: 'Animacije', ed_illustration_theme: 'Ilustracija', ed_auto: 'Automatski (prati temu)', ed_day: 'Dan', ed_night: 'Noć' },
  'pt-BR': { title: 'Recolhas de produtos', none: 'Adicione primeiro a integração Product Recalls', at_home: 'Em casa: {n}', check: 'A verificar: {n}', clear: 'Nenhuma recolha', sub: '{n} dispositivos comparados', exact: 'Modelo exato', brand: 'Marca', followed: 'Seguida', h_check: 'A verificar · a marca corresponde, o modelo não', h_followed: 'Marcas seguidas', yours: 'Tem: {d}', sheet: 'Ficha oficial', call: 'Ligar', handled: 'Tratada', all: 'Todas as recolhas', sold: 'Vendido de {a} a {b}', until: 'até {d}', pos: 'Ficha {i} de {n}', next: 'Seguinte: {x}', all_ok: 'Nenhum dos seus dispositivos foi recolhido', published: 'publicado {d}', no_data: 'Não foi possível ler o registo: por agora nada se sabe dos seus aparelhos', ed_show_followed: 'Marcas seguidas', expand: 'Mostrar o cartão completo', collapse: 'Voltar à vista compacta', ed_title: 'Título', ed_animations: 'Animações', ed_illustration_theme: 'Ilustração', ed_auto: 'Automática (segue o tema)', ed_day: 'Dia', ed_night: 'Noite' },
};
const DOMAIN = 'product_recalls';
const BADGE = 'alert-decagram';
const LANGUAGES = Object.keys(STRINGS);

function cardLanguage(hass) {
  const language = hass?.locale?.language || hass?.language || 'en';
  const base = language.split('-')[0];
  return STRINGS[language] ? language : LANGUAGES.includes(base) ? base : 'en';
}

function tr(hass, key, vars = {}) {
  const text = STRINGS[cardLanguage(hass)][key] ?? STRINGS.en[key] ?? key;
  return text.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const icon = (name) => `<ha-icon icon="mdi:${name}"></ha-icon>`;

// ── Numbers and dates ────────────────────────────────────────────────────────
// Bare "pt" is Brazilian for Intl, European Portuguese for Home Assistant.
const locale = (hass) => (cardLanguage(hass) === 'pt' ? 'pt-PT' : cardLanguage(hass));

function zone(hass) {
  return hass?.locale?.time_zone === 'local' ? undefined : hass?.config?.time_zone;
}

function day(hass, value, options = { day: 'numeric', month: 'long' }) {
  // A bare day has no time zone to convert.
  const bare = /^\d{4}-\d{2}-\d{2}$/.test(value);
  const date = new Date(bare ? `${value}T12:00:00Z` : value);
  return Number.isNaN(date.getTime()) ? String(value ?? '') : new Intl.DateTimeFormat(locale(hass), { ...options, timeZone: bare ? 'UTC' : zone(hass) }).format(date);
}

/** "in 9 days", "yesterday", "2 hours ago". */
function ago(hass, ms) {
  const seconds = Math.round((ms - Date.now()) / 1000);
  const [unit, size] = [['day', 86400], ['hour', 3600], ['minute', 60]].find(([, s]) => Math.abs(seconds) >= s) || ['minute', 60];
  return new Intl.RelativeTimeFormat(locale(hass), { numeric: 'auto' }).format(Math.round(seconds / size), unit);
}

const known = (state) => Boolean(state) && !['unknown', 'unavailable'].includes(state.state);
// Only a web address goes in a link.
const link = (url) => (/^https?:\/\//.test(url || '') ? esc(url) : '');

// ── Pieces ───────────────────────────────────────────────────────────────────
const pill = (text, level = 'ok') => `<span class="pl ${level}"><i></i><span>${esc(text)}</span></span>`;
const tag = (text, level = 'na') => `<span class="pl ${level}"><span>${esc(text)}</span></span>`;
const disc = (name, level = 'na', dot = false) => `<span class="ci ${level}">${icon(name)}${dot ? '<b></b>' : ''}</span>`;
const act = (name, arg = '') => `data-act="${name}" data-arg="${esc(arg)}" data-k="${esc(`${name}-${arg}`)}"`;
const button = (name, arg, mdi, text, level = 'in') => `<button class="bt ${level}" type="button" ${act(name, arg)}>${icon(mdi)}${esc(text)}</button>`;


// ── What the integration knows ───────────────────────────────────────────────
const DEFAULTS = { illustration_theme: 'auto', animations: true, show_followed: true };
const editorFields = () => [{ name: 'show_followed', selector: { boolean: {} } }];
// The level of each list, the worst first.
const LISTS = [['recalled', 'al'], ['to_check', 'wa'], ['followed', 'in']];

// The pictogram of a category (the words of RappelConso).
const CATEGORIES = [[/^aliment/, 'food-apple'], [/b[ée]b[ée]|enfant|jouet/, 'baby-face-outline'], [/lectri|outil|m[ée]nager/, 'power-plug'], [/auto|moto|v[ée]hicule|transport/, 'car'], [/cosm|hygi|beaut/, 'bottle-tonic'], [/v[êe]tement|mode|epi/, 'tshirt-crew'], [/sport|loisir/, 'basketball'], [/maison|habitat|meuble/, 'sofa'], [/t[ée]l[ée]phon|multim|informat/, 'cellphone']];
const pictogram = (recall) => CATEGORIES.find(([words]) => words.test(String(recall.category).toLowerCase()))?.[1] || 'package-variant';

function cardModel(hass, config) {
  const own = {};
  for (const e of Object.values(hass.entities || {})) if (e.platform === DOMAIN && e.translation_key) own[e.translation_key] = e.entity_id;
  const state = (key) => hass.states?.[own[key]];
  const lists = Object.fromEntries(LISTS.map(([key, level]) => [key, key === 'followed' && config.show_followed === false ? [] : (state(key)?.attributes?.recalls || []).map((r) => ({ ...r, level }))]));
  const n = (key) => lists[key].length;
  const compared = state('compared');
  const level = n('recalled') ? 'al' : n('to_check') ? 'wa' : known(compared) ? 'ok' : 'na';
  return {
    ids: Object.values(own),
    empty: !own.recalled,
    // Nothing read: nothing is said to be fine.
    ready: known(state('recalled')),
    lists,
    all: LISTS.flatMap(([key]) => lists[key]),
    level,
    flags: n('recalled') ? ['recall'] : [],
    status: n('recalled') ? tr(hass, 'at_home', { n: n('recalled') }) : n('to_check') ? tr(hass, 'check', { n: n('to_check') }) : known(compared) ? tr(hass, 'clear') : '—',
    sub: known(compared) ? [tr(hass, 'sub', { n: compared.state }), compared.attributes?.updated && ago(hass, Date.parse(compared.attributes.updated))].filter(Boolean).join(' · ') : '',
  };
}

const place = (recall) => (recall.devices || []).map((d) => [d.name, d.area].filter(Boolean).join(' · ')).join(', ');
const picture = (recall, cls = '') => `<span class="ph ${recall.level} ${cls}">${link(recall.image) ? `<img src="${link(recall.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : icon(pictogram(recall))}</span>`;
const refund = (hass, r) => [r.compensation, r.end && tr(hass, 'until', { d: day(hass, r.end) })].filter(Boolean).join(' ');

function links(hass, r, level) {
  const phone = String(r.phone || '').replace(/[^\d+]/g, '');
  return `${link(r.url) ? `<a class="bt ${level}" href="${link(r.url)}" target="_blank" rel="noreferrer">${icon('file-document-outline')}${esc(tr(hass, 'sheet'))}</a>` : ''}${phone ? `<a class="bt na" href="tel:${phone}">${icon('phone')}${esc(tr(hass, 'call'))}</a>` : ''}`;
}

/** A recalled product of the home: what it is, what to do, and « handled ». */
function alarm(hass, r) {
  const first = [r.actions?.[0], refund(hass, r)].filter(Boolean).join(' · ');
  return `<div class="tl tlo al col" style="gap:10px"><div class="row top">${picture(r)}<div class="col gr" style="gap:2px"><span class="row sb wrap"><button class="lk big" ${act('open', r.reference)}>${esc(r.name)}</button>${tag(tr(hass, 'exact'), 'al')}</span><span class="sm">${esc(place(r))}</span><span class="nm ctx">${esc((r.risks || []).join(' · '))}</span></div></div>
    ${first ? `<div class="row top todo">${icon('cancel')}<span>${esc(first)}</span></div>` : ''}<div class="row wrap">${links(hass, r, 'al')}<span class="gr"></span>${button('handle', r.reference, 'check', tr(hass, 'handled'), 'ok')}</div></div>`;
}

function line(hass, r) {
  const what = r.level === 'wa' ? tr(hass, 'yours', { d: [r.devices?.[0]?.model, place(r)].filter(Boolean).join(' · ') }) : [r.brand, r.published && tr(hass, 'published', { d: day(hass, r.published) })].filter(Boolean).join(' · ');
  return `<button class="tl row ${r.level}" ${act('open', r.reference)}>${picture(r, 's')}<span class="col gr"><span class="nm">${esc(r.name)}</span><span class="sm">${esc(what)}</span><span class="sm ctx">${esc((r.risks || []).join(' · '))}</span></span>${tag(tr(hass, r.level === 'wa' ? 'brand' : 'followed'), r.level)}<span class="chev">${icon('chevron-right')}</span></button>`;
}

function cardBody(hass, m, _config, ui) {
  if (!m.ready) return `<div class="bod"><div class="hint">${esc(tr(hass, 'no_data'))}</div></div>`;
  const at = m.all.findIndex((r) => r.reference === ui.open);
  if (at >= 0) return sheet(hass, m, at);
  const { recalled, to_check: check, followed } = m.lists;
  const part = (title, rows) => (rows.length ? `<span class="sec">${esc(title)}</span>${rows.map((r) => line(hass, r)).join('')}` : '');
  const calm = recalled.length ? recalled.map((r) => alarm(hass, r)).join('') : `<div class="tl row ok" style="gap:10px">${disc('shield-check', 'ok')}<span class="nm">${esc(tr(hass, 'all_ok'))}</span></div>`;
  return `<div class="bod">${calm}${part(tr(hass, 'h_check'), check)}${part(tr(hass, 'h_followed'), followed)}</div>`;
}

/** One recall: the product, its risks, what to do step by step. */
function sheet(hass, m, at) {
  const r = m.all[at];
  const next = m.all[(at + 1) % m.all.length];
  const levels = ['al', 'wa', 'ok'];
  const steps = [...(r.actions || []), refund(hass, r)].filter(Boolean).map((text, i) => `<div class="row"><span class="ci no ${levels[Math.min(i, 2)]}">${i + 1}</span><span class="nm">${esc(text)}</span></div>`);
  const sold = r.sold_from && r.sold_to ? tr(hass, 'sold', { a: day(hass, r.sold_from, { day: 'numeric', month: 'short', year: 'numeric' }), b: day(hass, r.sold_to, { day: 'numeric', month: 'short', year: 'numeric' }) }) : '';
  return `<div class="bod"><button class="lk" ${act('back')}>${icon('chevron-left')}${esc(tr(hass, 'all'))}</button>
    <div class="row top" style="gap:14px">${picture(r, 'xl')}<div class="col gr" style="gap:6px"><span class="nm big">${esc(r.name)}</span><span class="sm">${esc([r.brand, r.references, sold].filter(Boolean).join(' · '))}</span><span class="row wrap">${(r.risks || []).map((risk) => tag(risk, r.level)).join('')}</span><span class="sm">${esc(r.reason || '')}</span></div></div>
    ${steps.length ? `<div class="tl col" style="gap:12px;padding:14px">${steps.join('')}</div>` : ''}
    <div class="row wrap">${links(hass, r, 'in')}<span class="gr"></span>${r.level === 'in' ? '' : button('handle', r.reference, 'check', tr(hass, 'handled'), 'ok')}</div>
    ${m.all.length > 1 ? `<div class="row sb"><span class="sm">${esc(tr(hass, 'pos', { i: at + 1, n: m.all.length }))}</span><button class="lk sm" ${act('open', next.reference)}>${esc(tr(hass, 'next', { x: next.name }))}${icon('chevron-right')}</button></div>` : ''}</div>`;
}

function miniBody(_hass, m) {
  const r = m.lists.recalled[0] || m.lists.to_check[0];
  if (!r) return '';
  return `<div class="mi ${r.level}"><span class="ctx">${icon(pictogram(r))}</span><span class="nm gr">${esc(r.name)}</span>${r.risks?.[0] ? pill(r.risks[0], r.level) : ''}</div>`;
}

function cardAct(card, name, arg) {
  if (name === 'handle') {
    card._hass.callService(DOMAIN, 'handle', { reference: arg });
    card._show({});
  }
}

const MORE_STYLES = `
  .top { align-items: flex-start; } .big { font-size: 16px; line-height: 21px; } .todo { gap: 10px; font-size: 14px; line-height: 20px; color: var(--tx); --mdc-icon-size: 20px; } .todo ha-icon { color: var(--ct); }
  .ph { flex: none; width: 64px; height: 64px; border-radius: 10px; overflow: hidden; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 17%, transparent); color: var(--ct); --mdc-icon-size: 34px; }
  .ph.s { width: 48px; height: 48px; --mdc-icon-size: 26px; } .ph.xl { width: 120px; height: 120px; --mdc-icon-size: 64px; }
  .ph img { width: 100%; height: 100%; object-fit: cover; }
  .ci.no { width: 28px; height: 28px; font-size: 14px; font-weight: 700; }
  .lk.sm { font-size: 12px; --mdc-icon-size: 18px; }
  .scene .r { display: none; } .f-recall .scene .r { display: inline; }
  .beam { animation: beam 2s ease-in-out infinite; } @keyframes beam { 50% { opacity: .35; } }
  @container (max-width: 380px) { .ph.xl { width: 84px; height: 84px; --mdc-icon-size: 44px; } }
`;

// ── Illustration ─────────────────────────────────────────────────────────────
// The header's scene in a 520 × 80 box and its strip of ground; `.n` shows at night only, `.d` by day only, and `.f-…` with
// a flag of the model (MORE_STYLES).
const SCENE = `<rect x="282" y="37" width="228" height="4" rx="1" fill="#a87445"/><path d="M292 41V47H300M486 41V47H494" stroke="#7c5230" stroke-width="2" fill="none"/><g transform="translate(300 37)"><path d="M-9 0L-7-17Q0-22 7-17L9 0Z" fill="#6fa3b8"/><path d="M7-15Q15-13 11-3" stroke="#3d5a68" stroke-width="2.400" fill="none"/><path d="M-8-13L-13-16" stroke="#6fa3b8" stroke-width="3"/><circle cx="0" cy="-20" r="2" fill="#3d5a68"/></g><g transform="translate(330 37)"><circle cx="0" cy="-18" r="6.500" fill="#c08a56"/><circle cx="-5" cy="-23" r="2.700" fill="#c08a56"/><circle cx="5" cy="-23" r="2.700" fill="#c08a56"/><ellipse cx="0" cy="-7" rx="8" ry="7" fill="#c08a56"/><ellipse cx="0" cy="-6" rx="4.500" ry="4.500" fill="#e6c39a"/><circle cx="-2" cy="-19" r="1" fill="#33231a"/><circle cx="2" cy="-19" r="1" fill="#33231a"/><ellipse cx="0" cy="-16" rx="1.500" ry="1" fill="#33231a"/></g><g transform="translate(362 37)"><rect x="-13" y="-19" width="26" height="19" rx="2" fill="#5c7fae"/><rect x="-9" y="-15" width="18" height="8" fill="#e9f0f8"/><path d="M-7-13V-9M-5-13V-9M-2-13V-9M0-13V-9M3-13V-9M5-13V-9" stroke="#2b3b50" stroke-width="1.200"/></g><g transform="translate(406 37)"><path d="M-4 0H4L2-3V-14H-2V-3Z" fill="#6c6f75"/><path d="M-9-14L-5-26H5L9-14Z" fill="#f2b94b"/></g><g transform="translate(450 37)"><rect x="-11" y="-22" width="22" height="22" rx="3" fill="#dfe5ea"/><circle cx="0" cy="-10" r="7" fill="#8ba3b5"/><circle cx="0" cy="-10" r="4.500" fill="#cfe3ef"/><circle cx="-7" cy="-19" r="1.200" fill="#43a047"/></g><g transform="translate(488 37)"><path d="M-6 0V-13Q-6-16-3-17V-21H3V-17Q6-16 6-13V0Z" fill="#7fb77e"/><rect x="-6" y="-11" width="12" height="7" fill="#f4f8f2"/></g><g transform="translate(392 80)"><path d="M-20 0V-15Q-20-22-12-22H12Q20-22 20-15V0Z" fill="#c3cbd1"/><path d="M-20-6H20V0H-20Z" fill="#8f9aa3"/><rect x="-11" y="-28" width="9" height="8" rx="2" fill="#a56a35"/><rect x="2" y="-28" width="9" height="8" rx="2" fill="#7a4720"/><circle cx="14" cy="-11" r="2" fill="#4b545b"/></g><g class="r"><path d="M384 50Q380 46 384 43M396 50Q400 46 396 43" stroke="#6b6f74" stroke-width="2" stroke-linecap="round" fill="none"/><g transform="translate(392 66)"><path d="M0-8V0" stroke="#8a2b22"/><path d="M-13 0H13V12H-13Z" fill="#d23a2d"/><text x="0" y="8.800" font-size="7" font-weight="700" fill="#fff" text-anchor="middle">RECALL</text></g></g><g class="r beam"><path d="M318 54L372 62V79L318 58Z" fill="#e53935" fill-opacity=".16"/></g><g transform="translate(308 56)"><path d="M-8-6H8L10 4H-6Z" fill="#2f3b46"/><path d="M-6 4H0L-3 18H-9Z" fill="#46545f"/><path d="M9-2L11 3" stroke="#ff5a4d" stroke-width="2"/></g><g transform="translate(462 80)"><path d="M-17 0V-20H17V0Z" fill="#d6a566"/><path d="M-3-20H3V0H-3Z" fill="#c08c4b"/></g>`;
const GROUND = `<rect y="80" width="520" height="10" fill="#4a5058"/><rect y="80" width="520" height="2" fill="#6d757e"/><circle cx="10" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="30" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="50" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="70" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="90" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="110" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="130" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="150" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="170" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="190" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="210" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="230" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="250" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="270" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="290" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="310" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="330" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="350" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="370" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="390" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="410" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="430" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="450" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="470" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="490" cy="86" r="2.600" fill="#9aa3ab"/><circle cx="510" cy="86" r="2.600" fill="#9aa3ab"/>`;

// ── Header pill ──────────────────────────────────────────────────────────────
// The status pill's place, decided by measurement after each render and each new width (the same rule on every card): on
// the title row, right after the title, only when the whole title and the pill's whole label fit there; otherwise on its
// own line under the subtitle. When the label is still cut there, or the text leaves the banner, the pill keeps its dot
// alone (its label stays in title and aria-label).
const textWidth = (el) => {
  let w = 0;
  try {
    const range = el.ownerDocument.createRange();
    range.selectNodeContents(el);
    w = range.getBoundingClientRect().width;
  } catch {
    // No range (an old engine): the box's measures below.
  }
  return Math.max(w, el.scrollWidth > el.clientWidth ? el.scrollWidth : el.getBoundingClientRect().width);
};
const placePill = (head, row, ground) => {
  if (!head) return;
  head.removeAttribute('data-wrap');
  head.removeAttribute('data-dot');
  const chip = row.querySelector(':scope > .bpill');
  const text = chip?.querySelector('.bpt');
  if (!text?.getBoundingClientRect || text.getBoundingClientRect().width <= 1) return;
  const name = row.querySelector('.title');
  const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
  const title = name ? textWidth(name) + gap : 0;
  if (title + chip.getBoundingClientRect().width <= row.getBoundingClientRect().width + 0.05) return;
  head.setAttribute('data-wrap', '');
  const box = row.parentElement.getBoundingClientRect();
  const frame = head.getBoundingClientRect();
  const out = ground && (box.bottom > ground.getBoundingClientRect().top + 0.5 || box.top < frame.top - 0.5);
  if (textWidth(text) > text.getBoundingClientRect().width + 0.05 || out) {
    head.removeAttribute('data-wrap');
    head.setAttribute('data-dot', '');
  }
};

// ── In-place redraw ──
// Home Assistant sets `hass` on every state change of the house. Rewriting the card's whole content then (innerHTML)
// replaces every node: <ha-icon> comes back empty until its own update, the animations start over, the scroll of an
// inner list goes back to the top, a hover or a focus is lost. rcMorph brings the nodes in place in line with the new
// markup instead: same node, text and attributes updated; an item is matched by its key (data-id, data-entity,
// data-key, data-area, data-scene, data-k), the rest by position and tag. What the card's script adds itself after
// drawing is kept: the nodes marked data-rc-own, left where it put them.
const rcIsOwn = (n) => n?.nodeType === 1 && n.hasAttribute("data-rc-own");
const RC_KEYS = ["data-id", "data-entity", "data-key", "data-area", "data-scene", "data-k"];
const rcKeyOf = (n) => {
  if (n.nodeType !== 1) return null;
  for (const k of RC_KEYS) {
    const v = n.getAttribute(k);
    if (v != null) return `${k}=${v}`;
  }
  return null;
};

// A listener of a drawn node. The card binds its nodes again after each drawing: a node kept in place first loses the
// listeners of the drawing before (rcUnbind), or one tap would run them all.
const rcOn = (el, type, listener, options) => {
  if (!el) return;
  (el.rcBound ??= []).push([type, listener, options]);
  el.addEventListener(type, listener, options);
};
const rcUnbind = (el) => {
  for (const bound of el.rcBound || []) el.removeEventListener(...bound);
  el.rcBound = undefined;
};

// A form control shows the value of the new markup, but a text being typed is left alone.
const rcSyncControl = (a, b) => {
  if (a.nodeName === "SELECT") {
    if (a.value !== b.value) a.value = b.value;
  } else if (a.nodeName === "INPUT" || a.nodeName === "TEXTAREA") {
    if (a.type === "checkbox" || a.type === "radio") a.checked = b.checked;
    else if (a.value !== b.value && (a.type === "range" || a.getRootNode().activeElement !== a)) a.value = b.value;
  }
};

const rcPatchNode = (a, b) => {
  if (a.nodeType !== 1) {
    if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue;
    return;
  }
  rcUnbind(a);
  for (const { name, value } of b.attributes) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  // A custom element drawn empty fills itself: what it holds is its own.
  if (b.childNodes.length || !a.localName.includes("-")) rcMorphChildren(a, b);
  rcSyncControl(a, b);
};

// A key only counts when it is unique among the siblings (three buttons of one device share its data-entity): the
// others are matched by position and tag.
const rcUniqueKeys = (nodes) => {
  const seen = new Map();
  const name = (n) => {
    const k = rcKeyOf(n);
    return k == null ? null : `${n.nodeName}|${k}`;
  };
  for (const n of nodes) seen.set(name(n), (seen.get(name(n)) ?? 0) + 1);
  return (n) => (seen.get(name(n)) === 1 ? name(n) : null);
};

const rcMorphChildren = (from, to) => {
  const old = [...from.childNodes].filter((n) => !rcIsOwn(n));
  const fresh = [...to.childNodes];
  const oldKey = rcUniqueKeys(old);
  const newKey = rcUniqueKeys(fresh);
  const keyed = new Map(old.map((n) => [oldKey(n), n]));
  const used = new Set();
  let cursor = 0;
  let prev = null;
  for (const n of fresh) {
    const k = newKey(n);
    let match = k == null ? null : keyed.get(k);
    if (k == null) {
      while (cursor < old.length && (used.has(old[cursor]) || oldKey(old[cursor]) != null)) cursor++;
      if (old[cursor]?.nodeName === n.nodeName) match = old[cursor++];
    }
    if (match) {
      used.add(match);
      rcPatchNode(match, n);
    } else match = n;
    // Where it goes: right after the previous node, the card's own nodes staying where they are.
    let ref = prev ? prev.nextSibling : from.firstChild;
    while (rcIsOwn(ref)) ref = ref.nextSibling;
    if (ref !== match) from.insertBefore(match, ref);
    prev = match;
  }
  for (const n of old) if (!used.has(n) && n.parentNode === from) n.remove();
};

// `el`'s content brought in line with `html`, in place (see above); a plain rewrite where there is no DOM to morph.
const rcMorph = (el, html) => {
  const next = document.createElement("template");
  if (!el.childNodes || !next.content) {
    el.innerHTML = html;
    return;
  }
  next.innerHTML = html;
  rcMorphChildren(el, next.content);
};

// ── Card ─────────────────────────────────────────────────────────────────────
class ProductRecallsCard extends HTMLElement {
  static mini = false;

  static getConfigElement() {
    return document.createElement('product-recalls-card-editor');
  }

  static getStubConfig() {
    return {};
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    // What is open in the card: nothing to start with.
    this._ui = {};
    this._onOutside = (event) => {
      if (event.composedPath().includes(this) || (!this._zoomed && !Object.keys(this._ui).length)) return;
      this._fold();
    };
    this._onKey = (event) => {
      if (event.key === 'Escape' && Object.keys(this._ui).length) this._show({});
    };
  }

  setConfig(config) {
    this._config = { ...config };
    this._draw();
  }

  set hass(hass) {
    const before = this._hass;
    this._hass = hass;
    // Home Assistant sends every state of the home: only the ones the card shows are looked at.
    const same = before && this._ids && ['entities', 'devices', 'themes', 'locale', 'language', 'config', 'user'].every((key) => before[key] === hass[key]);
    if (same && this._ids.every((id) => before.states?.[id] === hass.states?.[id])) return;
    this._render();
  }

  getCardSize() {
    return this._compact ? 3 : 9;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6, rows: 'auto' };
  }

  connectedCallback() {
    document.addEventListener('click', this._onOutside);
    window.addEventListener?.('keydown', this._onKey);
    // The times shown ("in 9 days", "2 hours ago") move on.
    this._clock = setInterval(() => this._hass && this._render(), 60000);
    // The page's font can come after the first drawing: the title is wider with it, the pill is placed again.
    this._onFonts ??= () => this._fitPill();
    document.fonts?.addEventListener?.('loadingdone', this._onFonts);
    if (typeof ResizeObserver !== 'function') return;
    this._resize ??= new ResizeObserver((entries) => {
      const { width } = entries.at(-1).contentRect;
      if (width === this._width) return;
      this._width = width;
      cancelAnimationFrame(this._frame);
      this._frame = requestAnimationFrame(() => this._fitPill());
    });
    this._resize.observe(this);
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._onOutside);
    window.removeEventListener?.('keydown', this._onKey);
    document.fonts?.removeEventListener?.('loadingdone', this._onFonts);
    clearInterval(this._clock);
    this._resize?.disconnect();
    this._width = undefined;
    this._fold();
  }

  get _compact() {
    return this.constructor.mini && !this._zoomed;
  }

  _fold() {
    this._zoomed = false;
    this._show({});
  }

  /** Opens something in the card (`{}`: nothing). */
  _show(ui) {
    this._ui = ui;
    this._draw();
  }

  _night() {
    const theme = this._config.illustration_theme;
    return theme === 'night' || (theme !== 'day' && Boolean(this._hass.themes?.darkMode));
  }

  // After a drawing: Home Assistant's ha-card draws itself a moment after it is created, nothing has a size before.
  _fitDrawn() {
    const drawn = this.shadowRoot.querySelector?.('ha-card')?.updateComplete;
    if (drawn?.then) drawn.then(() => this._fitPill());
    else this._fitPill();
  }

  _fitPill() {
    for (const banner of this.shadowRoot.querySelectorAll?.('.banner') || []) placePill(banner, banner.querySelector('.trow'), banner.querySelector('.gnd'));
  }

  _draw() {
    this._sig = null;
    this._render();
  }

  // Writes the card in place (see rcMorph): the nodes stay, so the page keeps its scroll position, the card its
  // animations and its focus.
  _fill(html) {
    rcMorph(this.shadowRoot, html);
  }

  _render() {
    // A form being filled is not drawn again under the fingers.
    if (!this._config || !this._hass || (this._ui.form && this._sig)) return;
    const hass = this._hass;
    const model = cardModel(hass, this._config);
    this._ids = model.ids;
    const night = this._night();
    const dark = Boolean(hass.themes?.darkMode);
    const body = this._compact ? miniBody(hass, model, this._config) : model.empty ? `<div class="bod"><div class="hint">${esc(tr(hass, 'none'))}</div></div>` : cardBody(hass, model, this._config, this._ui);
    const html = `<style>${STYLES}</style><ha-card class="${dark ? 'dk' : 'lt'}">${this._banner(model, night)}${body}</ha-card>`;
    if (html === this._sig) return;
    this._sig = html;
    const active = this.shadowRoot.activeElement?.dataset?.k;
    this._fill(html);
    this._bind(active);
    this._fitDrawn();
  }

  _banner(model, night) {
    const hass = this._hass;
    const name = this._config.title || model.title || tr(hass, 'title');
    const label = esc(tr(hass, this._zoomed ? 'collapse' : 'expand'));
    const zoom = this.constructor.mini ? `<button class="zoom" title="${label}" aria-label="${label}" aria-expanded="${Boolean(this._zoomed)}" data-k="zoom">${icon(this._zoomed ? 'arrow-collapse' : 'arrow-expand')}</button>` : '';
    return `<div class="banner ${model.level}${night ? ' night' : ''}${(model.flags || []).map((flag) => ` f-${flag}`).join('')}"><svg class="scene" viewBox="0 0 520 80" aria-hidden="true">${SCENE}</svg><svg class="gnd" viewBox="0 0 520 10" aria-hidden="true">${[0, -520, -1040].map((x) => `<g transform="translate(${x} -80)">${GROUND}</g>`).join('')}</svg>
      <div class="head"><div class="badge">${icon(BADGE)}</div><div class="tt"><div class="trow"><div class="title">${esc(name)}</div><span class="bpill" title="${esc(model.status)}" aria-label="${esc(model.status)}"><span class="bdot"></span><span class="bpt">${esc(model.status)}</span></span></div>${model.sub ? `<div class="subt" title="${esc(model.sub)}">${esc(model.sub)}</div>` : ''}</div></div>${zoom}</div>`;
  }

  _bind(active) {
    const root = this.shadowRoot;
    for (const el of root.querySelectorAll?.('[data-act]') || []) rcOn(el, 'click', (event) => this._act(el.dataset.act, el.dataset.arg, el, event));
    rcOn(root.querySelector?.('.zoom'), 'click', () => {
      this._zoomed = !this._zoomed;
      this._show({});
    });
    rcOn(root.querySelector?.('form'), 'submit', (event) => {
      event.preventDefault();
      this._act('submit', event.target.dataset.form, event.target, event);
    });
    if (active) root.querySelector?.(`[data-k="${CSS.escape(active)}"]`)?.focus({ preventScroll: true });
  }

  _act(name, arg, el, event) {
    if (name === 'more') this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: arg } }));
    else if (name === 'back') this._show({});
    else if (name === 'open') this._show(this._ui.open === arg ? {} : { open: arg });
    else cardAct(this, name, arg, el, event);
  }
}

class ProductRecallsMiniCard extends ProductRecallsCard {
  static mini = true;
}

// ── Editor ───────────────────────────────────────────────────────────────────
class ProductRecallsCardEditor extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _update() {
    const hass = this._hass;
    if (!hass || !this._config) return;
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (field) => tr(this._hass, `ed_${field.name}`);
      this._form.addEventListener('value-changed', (event) => {
        const config = { ...event.detail.value };
        // A minimal YAML: nothing empty, nothing left at its default.
        for (const [key, value] of Object.entries(config)) if (value === '' || value == null || DEFAULTS[key] === value) delete config[key];
        this.dispatchEvent(new CustomEvent('config-changed', { bubbles: true, composed: true, detail: { config } }));
      });
      this.appendChild(this._form);
    }
    const themes = ['auto', 'day', 'night'].map((value) => ({ value, label: tr(hass, `ed_${value}`) }));
    this._form.hass = hass;
    this._form.schema = [
      ...editorFields(hass),
      { name: 'title', selector: { text: {} } },
      { name: 'illustration_theme', selector: { select: { mode: 'dropdown', options: themes } } },
      { name: 'animations', selector: { boolean: {} } },
    ];
    this._form.data = { ...DEFAULTS, ...this._config };
  }
}

// ── Styles ───────────────────────────────────────────────────────────────────
const STYLES = `
  :host { display: block; min-width: 0; }
  :host::before { content: ""; display: grid; grid-template-columns: minmax(0, 400px); height: 0; }
  ha-card { overflow: hidden; container-type: inline-size; position: relative; --tl: var(--secondary-background-color, #f1f1f1); --tx: var(--primary-text-color, #212121); --mu: var(--secondary-text-color, #5c6166); --dv: var(--divider-color, rgba(127,127,127,.25)); --trk: color-mix(in srgb, var(--tx) 18%, transparent); color: var(--tx); }
  .lt { --okt: #1f6b2c; --wat: #805000; --alt: #a3241b; --int: #0b5c93; } .dk { --okt: #8fd79a; --wat: #ffcb6b; --alt: #ff9c92; --int: #8cc8f5; }
  .ok { --c: #43a047; --ct: var(--okt); } .wa { --c: #f59b00; --ct: var(--wat); } .al { --c: #db4437; --ct: var(--alt); } .in { --c: #1e88e5; --ct: var(--int); } .na { --c: #8d9399; --ct: var(--mu); }
  button { font: inherit; color: inherit; }
  .bod { padding: 12px; display: flex; flex-direction: column; gap: 8px; }
  .row { display: flex; align-items: center; gap: 8px; min-width: 0; } .wrap { flex-wrap: wrap; } .sb { justify-content: space-between; } .end { justify-content: flex-end; }
  .col { display: flex; flex-direction: column; min-width: 0; } .gr { flex: 1 1 auto; }
  .g2, .g3 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .g3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .tl { background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; box-sizing: border-box; }
  button.tl { all: unset; box-sizing: border-box; background: var(--tl); border-radius: 10px; padding: 10px; min-width: 0; cursor: pointer; }
  button.tl.row { display: flex; align-items: center; gap: 10px; width: 100%; }
  button.tl:hover { background: color-mix(in srgb, var(--c, #1e88e5) 10%, var(--tl)); }
  .tlo, button.tlo { box-shadow: inset 0 0 0 1.5px var(--c); background: color-mix(in srgb, var(--c) 9%, var(--tl)); }
  .ci { position: relative; flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; background: color-mix(in srgb, var(--c) 17%, transparent); color: var(--ct); --mdc-icon-size: 22px; }
  .ci > b { position: absolute; right: -1px; bottom: -1px; width: 10px; height: 10px; border-radius: 50%; background: var(--c); box-shadow: 0 0 0 2px var(--tl); }
  .nm { font-size: 14px; font-weight: 500; line-height: 18px; overflow-wrap: anywhere; } .sm { font-size: 12px; line-height: 16px; color: var(--mu); overflow-wrap: anywhere; }
  .bg { font-size: 22px; font-weight: 700; line-height: 26px; } .xl { font-size: 38px; font-weight: 700; line-height: 42px; }
  .ctx { color: var(--ct); } .sec { font-size: 12px; font-weight: 500; color: var(--mu); padding: 4px 2px 0; }
  .hint { border-radius: 10px; padding: 10px 12px; background: var(--tl); font-size: 13px; color: var(--mu); }
  .pl { flex: none; display: inline-flex; align-items: center; gap: 5px; box-sizing: border-box; max-width: 100%; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; white-space: nowrap; background: color-mix(in srgb, var(--c) 16%, transparent); color: var(--ct); }
  .pl > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; } .pl i, .dt { flex: none; display: block; width: 7px; height: 7px; border-radius: 50%; background: var(--c); }
  .bt { box-sizing: border-box; display: inline-flex; align-items: center; justify-content: center; gap: 6px; border: 1px solid color-mix(in srgb, var(--c) 60%, var(--dv)); background: none; color: var(--ct); border-radius: 18px; padding: 7px 13px; font-size: 13px; font-weight: 500; line-height: 16px; cursor: pointer; text-decoration: none; --mdc-icon-size: 16px; }
  .bt:hover { background: color-mix(in srgb, var(--c) 10%, transparent); }
  .lk { all: unset; display: flex; align-items: center; gap: 6px; cursor: pointer; font-size: 14px; font-weight: 500; --mdc-icon-size: 22px; }
  :is(button, a, input, select):focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 1px; }
  .chev { flex: none; color: var(--mu); --mdc-icon-size: 20px; }
  svg text { font-family: inherit; }
  .mi { padding: 10px 12px; display: flex; align-items: center; gap: 10px; min-width: 0; } .mi:empty { display: none; }
  /* Illustrated header: 90 px, a 10 px strip of ground at the bottom. */
  .banner { position: relative; height: 90px; overflow: hidden; background: linear-gradient(#fbeeda, #f3dcbc); --bt: #10273b; --bs: #33495c; --ic: color-mix(in srgb, var(--c) 80%, #10273b); --sw: 240px; --sc: 1; }
  .banner.night { background: linear-gradient(#241c2b, #5a4a3a); --bt: #fff; --bs: #d5dde6; --ic: color-mix(in srgb, var(--c) 60%, #fff); }
  .scene { position: absolute; right: 0; bottom: 10px; width: 520px; height: 80px; overflow: visible; transform: scale(var(--sc)); transform-origin: 100% 100%; }
  .gnd { position: absolute; right: 0; bottom: 0; width: 520px; height: 10px; overflow: visible; }
  .night :is(.scene, .gnd) { filter: brightness(.62) saturate(.9); }
  .banner .n { display: none; } .night .n { display: inline; } .night .d { display: none; }
  .head { position: relative; z-index: 1; height: 80px; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 0 var(--sw) 0 12px; }
  .badge { flex: none; width: 40px; height: 40px; border-radius: 50%; display: grid; place-items: center; color: var(--ic); background: rgba(255,255,255,.72); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); --mdc-icon-size: 24px; }
  .night .badge { background: rgba(10,18,32,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.18); }
  .tt { flex: 1 1 0; min-width: 5ch; display: flex; flex-direction: column; }
  .trow { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .title { flex: 0 1 auto; min-width: 0; font-size: 16px; font-weight: 500; line-height: 20px; color: var(--bt); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .subt { font-size: 12px; line-height: 16px; color: var(--bs); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bpill { flex: none; display: inline-flex; align-items: center; gap: 4px; box-sizing: border-box; overflow: hidden; white-space: nowrap; padding: 1px 8px; border-radius: 12px; font-size: 11px; font-weight: 500; line-height: 16px; background: rgba(255,255,255,.8); color: #10273b; }
  .night .bpill { background: rgba(8,18,38,.6); color: #fff; }
  .bdot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); flex: none; }
  .bpt { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  [data-wrap] .trow { display: contents; }
  [data-wrap] .bpill { order: 9; align-self: flex-start; max-width: 100%; margin-top: 3px; }
  [data-dot] .bpill { padding: 0; background: none; }
  [data-dot] .bpt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .zoom { all: unset; position: absolute; z-index: 2; top: 6px; right: 6px; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; cursor: pointer; color: #33506b; background: rgba(255,255,255,.78); --mdc-icon-size: 16px; }
  .night .zoom { color: #fff; background: rgba(8,18,38,.6); }
  @container (max-width: 500px) { .banner { --sw: 192px; --sc: .8; } }
  @container (max-width: 400px) { .banner { --sw: 150px; --sc: .62; } .xl { font-size: 30px; line-height: 34px; } }
  @container (max-width: 330px) { .banner { --sw: 104px; --sc: .43; } .g3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @container (max-width: 250px) { .banner { --sw: 8px; } .banner > .scene { display: none; } .g2, .g3 { grid-template-columns: minmax(0, 1fr); } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } }
${MORE_STYLES}`;

// ── Registration ─────────────────────────────────────────────────────────────
// `animations: false` stops everything that moves in one card: what the system's reduced motion setting does, for that card
// alone. Its style sheet stays on the card's shadow root whatever the card draws in it.
const PL_STILL = `
  :host, *, *::before, *::after { animation: none !important; transition: none !important; }
`;
let plStillSheet = null;
const plStill = (card) => {
  const root = card.shadowRoot;
  if (!root?.adoptedStyleSheets || !!card._plStill === root.adoptedStyleSheets.includes(plStillSheet)) return;
  if (!plStillSheet) {
    plStillSheet = new CSSStyleSheet();
    plStillSheet.replaceSync(PL_STILL);
  }
  const others = root.adoptedStyleSheets.filter((sheet) => sheet !== plStillSheet);
  root.adoptedStyleSheets = card._plStill ? [...others, plStillSheet] : others;
};

// ── Card picker: light previews ──────────────────────────────────────────────
// Home Assistant's card picker builds a live preview of every card registered with `preview: true`, all at once and
// with no lazy loading. A preview here is drawn only once it scrolls into view: the picker calls getStubConfig() right
// before it creates the preview, which marks the next instance of that card; once connected under <hui-card-picker>,
// that instance holds Home Assistant's state (no render, no history, no animation) until it is visible. Anywhere else
// (a dashboard, the card editor) the card behaves as before. Editors and other elements are defined unchanged.
function pickerDefine(tag, Card, options) {
  const isCard = !tag.endsWith('-editor') && (typeof Card.getStubConfig === 'function' || typeof Card.getConfigElement === 'function');
  if (!isCard || typeof IntersectionObserver !== 'function') return customElements.define(tag, Card, options);
  let marks = [];
  const lazy = class extends Card {
    static getStubConfig(...args) {
      marks.push(Date.now());
      return Card.getStubConfig ? Card.getStubConfig(...args) : {};
    }

    constructor() {
      super();
      const now = Date.now();
      marks = marks.filter((t) => now - t < 5000);
      if (marks.length) {
        marks.shift();
        this._plHold = true;
      }
    }

    setConfig(config) {
      this._plStill = config?.animations === false;
      super.setConfig(config);
      plStill(this);
    }

    // For a card that only makes its shadow root on its first drawing.
    attachShadow(init) {
      const root = super.attachShadow(init);
      plStill(this);
      return root;
    }

    set hass(hass) {
      if (this._plHold) this._plHass = hass;
      else super.hass = hass;
    }

    get hass() {
      return this._plHold ? this._plHass : super.hass;
    }

    connectedCallback() {
      if (!this._plHold) return super.connectedCallback?.();
      if (this.getRootNode()?.host?.localName !== 'hui-card-picker') return this._plRelease();
      if (this._plIo) return;
      // A custom element is inline until its styles arrive: a block of a card's height keeps the cells apart, so
      // that only the previews actually on screen intersect.
      this.style.display = 'block';
      this.style.minHeight = '120px';
      this._plIo = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && this._plRelease(), {
        rootMargin: '200px',
      });
      this._plIo.observe(this);
    }

    disconnectedCallback() {
      if (this._plHold) return;
      super.disconnectedCallback?.();
    }

    _plRelease() {
      this._plIo?.disconnect();
      this._plIo = null;
      this._plHold = false;
      this.style.display = '';
      this.style.minHeight = '';
      if (this._plHass !== undefined) super.hass = this._plHass;
      this._plHass = undefined;
      if (this.isConnected) super.connectedCallback?.();
    }
  };
  return customElements.define(tag, lazy, options);
}

function register(type, Card, name, description) {
  if (customElements.get(type)) return;
  pickerDefine(type, Card);
  window.customCards = window.customCards || [];
  window.customCards.push({ type, name, description, preview: true, documentationURL: 'https://github.com/juju35/ha-product-recalls' });
}
register('product-recalls-card', ProductRecallsCard, 'Product Recalls Card', 'The recalled products among your devices, what to do and the official sheet');
register('product-recalls-mini-card', ProductRecallsMiniCard, 'Product Recalls Mini Card', 'The recalled products among your devices, with a zoom to the full card');
if (!customElements.get('product-recalls-card-editor')) customElements.define('product-recalls-card-editor', ProductRecallsCardEditor);
console.info(`%c PRODUCT-RECALLS-CARD %c v${PRODUCT_RECALLS_CARD_VERSION} `, 'background:#c62828;color:#fff;font-weight:700', '');
