/* ITALIANO PASSO PASSO — PRONTUARIO DI GRAMMATICA — оглавление
   Номера тем постоянные: не менять и не переставлять.
   lv  = уровень, с которого тема появляется (A1, A2, B1…)
   piu = уровень, на котором в тему добавляются разделы (необязательно)
   ok  = true, когда файл темы (prontuario/T01.js и т. д.) готов и загружен на GitHub.
   Новую тему внутри раздела, если понадобится, нумеруем с буквой: 23a, 23b. */
var PRONT_INDICE = [
 {n:"I", ru:"Фонетика и орфография", it:"Fonetica e ortografia", temi:[
  {n:"1", ru:"Алфавит", it:"L'alfabeto", lv:"A1", ok:true},
  {n:"2", ru:"Гласные звуки", it:"Le vocali", lv:"A1", ok:true},
  {n:"3", ru:"Согласные звуки и правила чтения", it:"Le consonanti", lv:"A1", ok:true},
  {n:"4", ru:"Двойные согласные", it:"Le consonanti doppie", lv:"A1"},
  {n:"5", ru:"Ударение и знак ударения", it:"L'accento", lv:"A1"},
  {n:"6", ru:"Апостроф и элизия", it:"L'apostrofo e l'elisione", lv:"A1"}
 ]},
 {n:"II", ru:"Имя существительное", it:"Il nome", temi:[
  {n:"7", ru:"Род имён существительных", it:"Il genere dei nomi", lv:"A1"},
  {n:"8", ru:"Множественное число существительных", it:"Il plurale dei nomi", lv:"A1"},
  {n:"9", ru:"Особые случаи множественного числа", it:"I plurali irregolari", lv:"A1", piu:"A2"}
 ]},
 {n:"III", ru:"Артикль", it:"L'articolo", temi:[
  {n:"10", ru:"Неопределённый артикль", it:"L'articolo indeterminativo", lv:"A1"},
  {n:"11", ru:"Определённый артикль", it:"L'articolo determinativo", lv:"A1"},
  {n:"12", ru:"Употребление и отсутствие артикля", it:"L'uso dell'articolo", lv:"A1", piu:"A2"}
 ]},
 {n:"IV", ru:"Имя прилагательное", it:"L'aggettivo", temi:[
  {n:"13", ru:"Согласование прилагательных", it:"L'accordo dell'aggettivo", lv:"A1"},
  {n:"14", ru:"Место прилагательного", it:"La posizione dell'aggettivo", lv:"A1", piu:"A2"},
  {n:"15", ru:"Прилагательные bello, buono, quello", it:"Bello, buono, quello", lv:"A2"},
  {n:"16", ru:"Степени сравнения прилагательных", it:"I gradi dell'aggettivo", lv:"A2", ok:true},
  {n:"17", ru:"Притяжательные прилагательные и местоимения", it:"I possessivi", lv:"A1", piu:"A2"},
  {n:"18", ru:"Указательные прилагательные и местоимения", it:"I dimostrativi", lv:"A1", piu:"A2"}
 ]},
 {n:"V", ru:"Местоимение", it:"Il pronome", temi:[
  {n:"19", ru:"Личные местоимения в роли подлежащего", it:"I pronomi soggetto", lv:"A1"},
  {n:"20", ru:"Возвратные местоимения", it:"I pronomi riflessivi", lv:"A1"},
  {n:"21", ru:"Прямые дополнения: lo, la, li, le", it:"I pronomi diretti", lv:"A1", piu:"A2"},
  {n:"22", ru:"Косвенные дополнения: mi, ti, gli, le", it:"I pronomi indiretti", lv:"A1", piu:"A2"},
  {n:"23", ru:"Частицы ci и ne", it:"Ci e ne", lv:"A1", piu:"A2"},
  {n:"24", ru:"Вопросительные слова", it:"Gli interrogativi", lv:"A1"},
  {n:"25", ru:"Относительные местоимения che и cui", it:"I pronomi relativi", lv:"A2"},
  {n:"26", ru:"Неопределённые местоимения и прилагательные", it:"Gli indefiniti", lv:"A2"}
 ]},
 {n:"VI", ru:"Имя числительное", it:"Il numerale", temi:[
  {n:"27", ru:"Количественные числительные", it:"I numeri cardinali", lv:"A1"},
  {n:"28", ru:"Порядковые числительные", it:"I numeri ordinali", lv:"A1"},
  {n:"29", ru:"Время, дата, возраст", it:"L'ora, la data, l'età", lv:"A1"}
 ]},
 {n:"VII", ru:"Глагол", it:"Il verbo", temi:[
  {n:"30", ru:"Глагол: общие сведения", it:"Il verbo: nozioni generali", lv:"A1"},
  {n:"31", ru:"Глаголы essere и avere", it:"Essere e avere", lv:"A1"},
  {n:"32", ru:"Presente: правильные глаголы", it:"Il presente dei verbi regolari", lv:"A1"},
  {n:"33", ru:"Presente: глаголы на -isc-", it:"I verbi in -isc-", lv:"A1"},
  {n:"34", ru:"Presente: неправильные глаголы", it:"Il presente dei verbi irregolari", lv:"A1"},
  {n:"35", ru:"Модальные глаголы", it:"I verbi modali", lv:"A1", piu:"A2"},
  {n:"36", ru:"Возвратные глаголы", it:"I verbi riflessivi", lv:"A1"},
  {n:"37", ru:"Глагол piacere и похожие глаголы", it:"Piacere e verbi simili", lv:"A1", piu:"A2"},
  {n:"38", ru:"Конструкция c'è / ci sono", it:"C'è e ci sono", lv:"A1"},
  {n:"39", ru:"Конструкция stare + gerundio", it:"Stare + gerundio", lv:"A2"},
  {n:"40", ru:"Passato prossimo: образование", it:"Il passato prossimo", lv:"A1"},
  {n:"41", ru:"Passato prossimo: выбор вспомогательного глагола", it:"Essere o avere?", lv:"A1", piu:"A2"},
  {n:"42", ru:"Неправильные причастия", it:"I participi irregolari", lv:"A1", piu:"A2"},
  {n:"43", ru:"Imperfetto", it:"L'imperfetto", lv:"A2"},
  {n:"44", ru:"Passato prossimo или imperfetto", it:"Passato prossimo o imperfetto?", lv:"A2"},
  {n:"45", ru:"Futuro semplice", it:"Il futuro semplice", lv:"A2"},
  {n:"46", ru:"Condizionale presente", it:"Il condizionale presente", lv:"A2"},
  {n:"47", ru:"Imperativo", it:"L'imperativo", lv:"A2"},
  {n:"48", ru:"Безличная форма с si", it:"Il si impersonale", lv:"A2"}
 ]},
 {n:"VIII", ru:"Наречие", it:"L'avverbio", temi:[
  {n:"49", ru:"Наречия", it:"Gli avverbi", lv:"A1", piu:"A2"}
 ]},
 {n:"IX", ru:"Предлог", it:"La preposizione", temi:[
  {n:"50", ru:"Простые предлоги", it:"Le preposizioni semplici", lv:"A1"},
  {n:"51", ru:"Слитные предлоги", it:"Le preposizioni articolate", lv:"A1", ok:true},
  {n:"52", ru:"Предлоги места", it:"Le preposizioni di luogo", lv:"A1"},
  {n:"53", ru:"Предлоги времени", it:"Le preposizioni di tempo", lv:"A1", piu:"A2"}
 ]},
 {n:"X", ru:"Союз", it:"La congiunzione", temi:[
  {n:"54", ru:"Союзы", it:"Le congiunzioni", lv:"A1", piu:"A2"}
 ]},
 {n:"XI", ru:"Простое предложение", it:"La frase semplice", temi:[
  {n:"55", ru:"Порядок слов", it:"L'ordine delle parole", lv:"A1"},
  {n:"56", ru:"Вопросительное предложение", it:"La frase interrogativa", lv:"A1"},
  {n:"57", ru:"Отрицание", it:"La negazione", lv:"A1"}
 ]}
];
