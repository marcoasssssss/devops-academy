// DevOps Academy · Scriptable for iPhone
// Публичные карточки загружаются как данные. Сетевой код не выполняется.
const site = "https://marcoasssssss.github.io/devops-academy/"
const local = FileManager.local()
const filename = local.joinPath(local.documentsDirectory(), "devops-cards-v3.json")
const valid = list => Array.isArray(list) && list.length > 0 && list.every(x =>
  x && typeof x.q === "string" && x.q.trim() && typeof x.topic === "string"
  && typeof x.id === "string" && /^[a-z0-9_-]+$/i.test(x.id))
let bank = [{"id": "linux-1", "topic": "Linux", "q": "Какая команда покажет имя текущей машины?"}, {"id": "linux-2", "topic": "Linux", "q": "Как увидеть скрытые имена без каталогов . и ..?"}, {"id": "linux-3", "topic": "Linux", "q": "Как вернуться из режима вставки в обычный режим Vim?"}, {"id": "linux-4", "topic": "Linux", "q": "Какой дескриптор обычно связан с сообщениями об ошибках?"}, {"id": "linux-5", "topic": "Linux", "q": "Нужен ли файлу бит x для команды bash compare.sh?"}, {"id": "linux-6", "topic": "Linux", "q": "Что содержит $2 при bash compare.sh 5 -3?"}, {"id": "linux-7", "topic": "Linux", "q": "Что посчитает grep -c Hello в одной строке «Hello Hello»?"}, {"id": "linux-8", "topic": "Linux", "q": "Что в обычной схеме GRUB загружает в память?"}, {"id": "linux-9", "topic": "Linux", "q": "Откуда берутся значения в /proc/meminfo?"}, {"id": "linux-10", "topic": "Linux", "q": "Как определить файловую систему под каталогом /var/log?"}, {"id": "linux-11", "topic": "Linux", "q": "Какая ссылка может указывать на ещё не созданную цель?"}, {"id": "linux-12", "topic": "Linux", "q": "Как посмотреть список разрешений sudo для себя?"}, {"id": "linux-13", "topic": "Linux", "q": "Какой столбец free лучше показывает запас памяти для новых приложений?"}, {"id": "linux-14", "topic": "Linux", "q": "Какое поле связывает дочерний процесс с родителем?"}, {"id": "linux-15", "topic": "Linux", "q": "Может ли нагрузка расти, когда часть CPU свободна?"}, {"id": "linux-16", "topic": "Linux", "q": "Что показывает столбец so в vmstat?"}, {"id": "linux-17", "topic": "Linux", "q": "На каком уровне объединяются физические тома?"}, {"id": "linux-18", "topic": "Linux", "q": "Как часто срабатывает выражение 0 * * * *?"}, {"id": "linux-19", "topic": "Linux", "q": "Может ли работающая служба иметь статус disabled?"}, {"id": "linux-20", "topic": "Linux", "q": "Какая директива задаёт команду запуска службы?"}, {"id": "linux-21", "topic": "Linux", "q": "Какой ключ journalctl выбирает текущую загрузку без указания номера?"}, {"id": "linux-22", "topic": "Linux", "q": "Какое состояние отличает слушающий сокет от уже установленного соединения?"}, {"id": "linux-23", "topic": "Linux", "q": "Как посмотреть список файлов в архиве tar.gz без распаковки?"}, {"id": "linux-24", "topic": "Linux", "q": "Какой ключ strace включает наблюдение за дочерними процессами?"}, {"id": "course-1", "topic": "Linux", "q": "Что покажет tail -n 2 в файле из 500 строк?"}, {"id": "course-2", "topic": "Linux", "q": "В строке 12:00:00 GET /503 200 9ms какой статус получил клиент?"}, {"id": "course-3", "topic": "Linux", "q": "Одна строка содержит слово ERROR дважды. Сколько строк выдаст обычный grep ERROR для неё?"}, {"id": "course-4", "topic": "Linux", "q": "В отчёте уже есть данные. Как дописать новую строку в конец?"}, {"id": "course-5", "topic": "Linux", "q": "Какой режим оставляет чтение и запись только владельцу?"}, {"id": "course-6", "topic": "Сети", "q": "Приведи пример другого адреса в той же сети, что и 10.20.4.18/24."}, {"id": "course-7", "topic": "Сети", "q": "Есть прямой маршрут 10.20.4.0/24 и маршрут по умолчанию. Какой выберут для 10.20.4.99?"}, {"id": "course-8", "topic": "Сети", "q": "Почему getent hosts может вернуть адрес при отсутствии записи в DNS?"}, {"id": "course-9", "topic": "Сети", "q": "Есть слушатели 0.0.0.0:80 и 127.0.0.1:8081. Какой порт доступен только на этом узле?"}, {"id": "course-10", "topic": "Сети", "q": "Какой вывод следует из полученного 503?"}, {"id": "course-11", "topic": "Git", "q": "Что означает MM config.json в обычной рабочей ветке?"}, {"id": "course-12", "topic": "Git", "q": "Создали ветку от main и сделали в ней коммит. Где окажется main?"}, {"id": "course-13", "topic": "Git", "q": "В индексе значение 5, в рабочем файле 10. Что сохранит обычный git commit -m \"Tune timeout\"?"}, {"id": "course-14", "topic": "Git", "q": "После успешного локального коммита коллега уже увидит его в удалённой ветке?"}, {"id": "course-15", "topic": "Git", "q": "В какой ветке нужно находиться, чтобы влить fix/timeout в main?"}, {"id": "course-16", "topic": "Docker", "q": "Почему api мог отсутствовать в выводе обычного docker ps?"}, {"id": "course-17", "topic": "Docker", "q": "О чём говорит FileNotFoundError в выводе docker logs?"}, {"id": "course-18", "topic": "Docker", "q": "Что означает точка в конце docker build -t pulse:v1 . ?"}, {"id": "course-19", "topic": "Docker", "q": "Какой порт указывает клиент на хосте при публикации 127.0.0.1:9090:8000?"}, {"id": "course-20", "topic": "Docker", "q": "Куда ведёт localhost из контейнера proxy в обычной сети Docker Compose?"}, {"id": "course-21", "topic": "GitLab CI/CD", "q": "В GitLab CI есть stages и один блок test с двумя командами script. Сколько заданий задано?"}, {"id": "course-22", "topic": "GitLab CI/CD", "q": "Что подтверждает успешная симуляция создания пайплайна в GitLab CI?"}, {"id": "course-23", "topic": "GitLab CI/CD", "q": "В пайплайне 81 упало задание test с ID 214. Какой номер передать glab ci trace?"}, {"id": "course-24", "topic": "GitLab CI/CD", "q": "В логе до запуска теста видно failed to pull image. На каком этапе произошёл сбой?"}, {"id": "course-25", "topic": "GitLab CI/CD", "q": "Что разумно сделать при повторяемой ошибке синтаксиса в тесте?"}, {"id": "course-26", "topic": "Kubernetes", "q": "У pulse-a1 готовность 1/1, у pulse-b7 — 0/1. Какой Pod проверить первым?"}, {"id": "course-27", "topic": "Kubernetes", "q": "Событие Readiness probe failed для /health сообщает код 503. Какую проверку изучить?"}, {"id": "course-28", "topic": "Kubernetes", "q": "Если у Pod верная метка app=pulse, а Service ищет app=old, что поправить?"}, {"id": "course-29", "topic": "Kubernetes", "q": "У Deployment в столбце READY указано 2/3. Сколько реплик готовы?"}, {"id": "course-30", "topic": "Kubernetes", "q": "Что восстанавливает kubectl rollout undo deployment/pulse?"}]
let cached = false
try {
  const request = new Request(site + "questions.json")
  request.timeoutInterval = 7
  const remote = await request.loadJSON()
  if (!valid(remote)) throw new Error("Проверь формат questions.json")
  bank = remote
  try { local.writeString(filename, JSON.stringify(bank)) } catch (_) {}
} catch (_) {
  cached = true
  try {
    if (local.fileExists(filename)) {
      const known = JSON.parse(local.readString(filename))
      if (valid(known)) bank = known
    }
  } catch (_) {}
}
const hour = Math.floor(Date.now() / 3600000)
const card = bank[hour % bank.length]
const small = config.widgetFamily === "small"
const box = new ListWidget()
box.backgroundColor = new Color("#101d35")
box.setPadding(15, 16, 14, 16)
box.url = site + "pocket.html#q/" + encodeURIComponent(card.id)
box.refreshAfterDate = new Date((hour + 1) * 3600000)
const heading = box.addText(small ? card.topic : "DEVOPS   /   " + card.topic.toUpperCase())
heading.font = Font.boldSystemFont(12)
heading.textColor = new Color("#96bcff")
heading.lineLimit = 1
heading.minimumScaleFactor = 0.75
box.addSpacer()
const text = box.addText(card.q)
text.font = Font.boldSystemFont(small ? 15 : 19)
text.textColor = Color.white()
text.lineLimit = small ? 5 : 4
text.minimumScaleFactor = 0.72
box.addSpacer()
const footer = box.addText((cached ? "Сохранено  ·  " : "") + (small ? "Ответ  →" : "Открыть ответ  →"))
footer.font = Font.mediumSystemFont(12)
footer.textColor = new Color("#86e3cf")
footer.lineLimit = 1
footer.minimumScaleFactor = 0.7
Script.setWidget(box)
if (!config.runsInWidget) await box.presentMedium()
Script.complete()
