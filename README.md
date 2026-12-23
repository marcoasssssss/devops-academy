# DevOps Academy

Практикум для начинающих. За 30 заданий разберёшь сбой учебного сервиса Pulse, от первых ошибок в журнале до отката релиза в Kubernetes.

[Главная](https://marcoasssssss.github.io/devops-academy/) · [Практика](https://marcoasssssss.github.io/devops-academy/#practice) · [Теория](https://marcoasssssss.github.io/devops-academy/#theory) · [Профиль](https://marcoasssssss.github.io/devops-academy/#profile)

В каждом из шести модулей есть пять разборов с примерами и вопросами. В теории можно найти тему по названию или команде, добавить её в закладки и перейти к соответствующей задаче. В профиле доступны выбор имени и аватара, результаты по модулям, достижения и закладки. Вход не требуется. Данные профиля и прогресс хранятся в текущем браузере. У сайта и локальной копии разные хранилища.

## База Linux

[24 темы и 5 лабораторных работ](https://marcoasssssss.github.io/devops-academy/#linux) дополняют основной курс. По каждой теме есть пример, вопрос, мини-задание с проверкой и ссылки на материалы. Прогресс базы учитывается отдельно от 30 заданий и XP основного курса.

1. [Две строки в файле](https://marcoasssssss.github.io/devops-academy/#lab/1) — Vim, перенаправления, подсчёт строк.
2. [Сравнение двух чисел](https://marcoasssssss.github.io/devops-academy/#lab/2) — аргументы Bash, права, тестовые запуски.
3. [Отчёт о ресурсах](https://marcoasssssss.github.io/devops-academy/#lab/3) — диск, процессор, RAM и swap.
4. [Проект и порт 80](https://marcoasssssss.github.io/devops-academy/#lab/4) — поиск, фильтрация и lsof.
5. [Как программа открывает файл](https://marcoasssssss.github.io/devops-academy/#lab/5) — чтение вывода strace.

Терминал и Vim имитируют учебные сценарии прямо в браузере. В скриптах распознаются только конструкции из примеров. Внешние видео и статьи требуют подключения к интернету.

## На телефоне

[Карточки и теория](https://marcoasssssss.github.io/devops-academy/pocket.html) · [Установка и виджет](https://marcoasssssss.github.io/devops-academy/pocket.html#install)

В Safari выбери «Поделиться» → «На экран Домой». При первом запуске дождись сообщения о доступности без сети. Ссылки на внешние материалы требуют подключения к интернету. Кнопка с луной или солнцем меняет оформление. Для виджета понадобится приложение Scriptable. Выбери средний размер и скрипт [DevOps-Widget.js](./DevOps-Widget.js). Система может отложить запрошенное обновление до следующей возможности.

Вопросы для карточек и виджета хранятся в [questions.json](./questions.json). Каждый элемент содержит уникальный строковый `id` из латинских букв, цифр, дефисов или подчёркиваний, название темы `topic`, вопрос `q` и ответ `a`. Не меняй идентификатор при исправлении опечатки. Для связи с уроком можно передать `lesson`, например `linux-4`. Если отсутствует сеть, используется сохранённый набор, а при первом запуске доступен встроенный пример. Номер активной карточки определяется целым числом часов с начала эпохи Unix по модулю длины списка.

Все файлы статические. При публикации в другой папке сохрани относительные пути и измени значение `site` в скрипте виджета и его копии на странице установки. При смене статических файлов веб-приложения обнови номер кеша в `sw.js`. Лицензия на шрифт Manrope находится в [Manrope-OFL.txt](./Manrope-OFL.txt).

## Как начать

**В браузере.** [Открой тренажёр](https://marcoasssssss.github.io/devops-academy/), выбери задание, введи команду в учебном терминале, нажми Enter и «Проверить». Для разминки есть [30 карточек с пропусками в командах](https://marcoasssssss.github.io/devops-academy/quick.html).

**Без интернета.** Скачай [DevOps-Offline.html](./DevOps-Offline.html) кнопкой **Download raw file** и открой сохранённый файл в браузере. В нём есть терминал, теория, подсказки и проверка. Прогресс сохраняется в этом браузере, если локальное хранилище доступно.

**Прямо на GitHub.** Выбери тему в списке ниже. Сначала придумай команду, затем раскрой решение и сравни с примером. Файлы, адреса и кластер в заданиях вымышленные. Для практики используй учебный терминал. Не вводи в него рабочие данные и пароли.

## Темы

1. [Linux](#topic-1) · 5 заданий
2. [Сети](#topic-2) · 5 заданий
3. [Git](#topic-3) · 5 заданий
4. [Docker](#topic-4) · 5 заданий
5. [GitLab CI/CD](#topic-5) · 5 заданий
6. [Kubernetes](#topic-6) · 5 заданий

<a id="topic-1"></a>

## Linux

### 1. Чтение логов · 5 мин

Пользователи сообщают о сбоях на сайте. Выведи последние **10 строк** файла `access.log` в текущем каталоге, чтобы посмотреть недавние запросы.

<details>
<summary>Подсказка</summary>

Попробуй команду `tail`. После ключа `-n` укажи количество строк, затем имя файла.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/logs $ tail -n 10 access.log
09:22:00 GET /live 200 4ms
09:22:01 GET /health 503 2ms
09:22:02 GET / 503 3ms
09:22:10 GET /live 200 3ms
09:22:11 GET /health 503 4ms
09:22:12 GET / 503 5ms
09:22:22 GET /no-such-page 404 4ms
09:22:30 GET /live 200 4ms
09:22:31 GET /health 503 3ms
09:22:35 GET / 503 3ms
```

Последние записи показывают ответы 503. В этой версии журнала код ответа находится в четвёртом столбце.

</details>

### 2. Ошибки сервера · 5 мин

Выведи из `access.log` только строки с кодом ответа **503**. Время ответа `503ms` попадать в выборку не должно.

<details>
<summary>Подсказка</summary>

Заключи 503 в кавычки вместе с пробелами по обе стороны числа. Можно также проверить четвёртое поле в `awk`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/logs $ grep " 503 " access.log
09:22:01 GET /health 503 2ms
09:22:02 GET / 503 3ms
09:22:11 GET /health 503 4ms
09:22:12 GET / 503 5ms
09:22:31 GET /health 503 3ms
09:22:35 GET / 503 3ms
```

У запроса со временем 503ms может быть код 200. Границы поля помогают исключить ложное совпадение.

</details>

### 3. Подсчёт запросов · 5 мин

Сколько раз сервер вернул код `503`? Выведи **только число** по всему файлу `access.log`.

<details>
<summary>Подсказка</summary>

Используй фильтр по коду из прошлого задания с опцией `-c` или передай результат в `wc -l`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/logs $ grep " 503 " access.log | wc -l
6
```

Для отчёта достаточно числа. Канал позволяет передавать строки между командами без временного файла.

</details>

### 4. Отчёт об ошибках · 7 мин

Создай каталог `reports`. Запиши все строки с кодом **503** из `access.log` в файл `reports/errors.log` в исходном порядке.

<details>
<summary>Подсказка</summary>

Сначала создай каталог через `mkdir -p`. Затем добавь `> reports/errors.log` к команде фильтрации.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/logs $ mkdir -p reports
~/logs $ grep " 503 " access.log > reports/errors.log
```

Файл отчёта сохранён. Повторный запуск с > заменит прошлый результат, а >> добавит копию строк.

</details>

### 5. Права доступа · 6 мин

Разреши **только владельцу** читать и изменять `reports/errors.log`. Убери право запуска и проверь результат через `ls -l`.

<details>
<summary>Подсказка</summary>

Сложи 4 и 2 для владельца. Группе и остальным назначь нули. Затем выведи подробную информацию о файле или каталоге reports.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/logs $ chmod 600 reports/errors.log
~/logs $ ls -l reports/errors.log
-rw------- 1 student student  156  Dec 21 09:20  reports/errors.log
```

У файла режим -rw-------. Право на изменение содержимого осталось только у владельца.

</details>

<a id="topic-2"></a>

## Сети

### 6. Адрес интерфейса · 4 мин

Приложение запущено на виртуальной машине. Выведи **IP-адреса интерфейсов** и найди адрес `eth0` с длиной префикса.

<details>
<summary>Подсказка</summary>

Нужен раздел `addr` утилиты `ip`. Можно ограничить вывод через `show dev eth0`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~ $ ip addr show eth0
2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500
    inet 10.20.4.18/24 brd 10.20.4.255 scope global eth0
```

У eth0 адрес 10.20.4.18/24. В этой сети первые 24 бита задают сеть 10.20.4.0/24.

</details>

### 7. Шлюз по умолчанию · 4 мин

Выведи таблицу маршрутизации, чтобы увидеть **шлюз по умолчанию** и интерфейс для выхода за пределы подсети.

<details>
<summary>Подсказка</summary>

Утилита `ip` показывает маршруты через раздел `route`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~ $ ip route
default via 10.20.4.1 dev eth0
10.20.4.0/24 dev eth0 proto kernel scope link src 10.20.4.18
```

Пакеты за пределы локальной сети уходят через 10.20.4.1. До соседа из 10.20.4.0/24 можно добраться напрямую.

</details>

### 8. Поиск адреса по имени · 5 мин

Сервис доступен по имени `api.internal`. Узнай его **IPv4-адрес** с помощью `getent` или `dig`.

<details>
<summary>Подсказка</summary>

Укажи имя после `getent hosts`. Вариант через DNS — `dig +short` с тем же именем.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~ $ getent hosts api.internal
10.20.4.18      api.internal
```

Имя api.internal указывает на 10.20.4.18. Теперь можно перейти к проверке порта.

</details>

### 9. Открытые порты · 6 мин

Найди процесс, который принимает подключения к API. Через `ss` выведи **слушающие TCP-сокеты**, числовые порты и процессы.

<details>
<summary>Подсказка</summary>

Короткие ключи можно объединить в одну группу после дефиса. Убедись, что в выводе виден порт 8000 и имя процесса.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~ $ ss -ltnp
State    Recv-Q  Send-Q  Local Address:Port   Peer Address:Port   Process
LISTEN   0       128     0.0.0.0:8000         0.0.0.0:*             users:(("python3",pid=731,fd=3))
LISTEN   0       128     127.0.0.1:8081       0.0.0.0:*             users:(("nginx",pid=817,fd=5))
```

Процесс python3 слушает порт 8000. Доступный порт сам по себе ещё не подтверждает готовность приложения.

</details>

### 10. Ответ от API · 6 мин

Через `curl` запроси `http://api.internal:8000/health`. Выведи заголовки **вместе с телом ответа**, чтобы увидеть код и причину сбоя.

<details>
<summary>Подсказка</summary>

Используй строчную `-i` перед адресом. В URL должен быть порт 8000 и путь /health.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~ $ curl -i http://api.internal:8000/health
HTTP/1.1 503 Service Unavailable
Content-Type: application/json

{"service":"pulse","state":"maintenance"}
```

Код 503 и состояние maintenance означают, что соединение установлено, а приложение находится в режиме обслуживания.

</details>

<a id="topic-3"></a>

## Git

### 11. Состояние репозитория · 4 мин

Прежде чем вносить изменения, посмотри **текущую ветку** и состояние файлов в репозитории `pulse` одной командой Git.

<details>
<summary>Подсказка</summary>

Используй подкоманду `status` без флагов либо короткий формат с отображением ветки.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ git status
On branch main
Changes not staged for commit:
  modified:   config.json
```

Ты на main. Файл config.json изменён в рабочей папке, его ещё нет в индексе.

</details>

### 12. Новая ветка · 4 мин

Создай от `main` отдельную ветку `fix/health` и переключись на неё. Сохрани изменения рабочей папки.

<details>
<summary>Подсказка</summary>

После `git switch -c` укажи имя ветки. Подойдёт и `git checkout -b`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ git switch -c fix/health
Switched to a new branch 'fix/health'
```

Ветка fix/health создана. Теперь исправление можно оформить независимо от основной ветки.

</details>

### 13. Индекс Git · 5 мин

В ветке `fix/health` уже изменён файл `config.json`. Добавь его в индекс и посмотри **подготовленные изменения** через `git diff`.

<details>
<summary>Подсказка</summary>

Выполни `git add` с именем файла и посмотри `git diff --staged`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ git add config.json
~/pulse $ git diff --staged
diff --git a/config.json b/config.json
--- a/config.json
+++ b/config.json
@@ -1,3 +1,3 @@
 {
-  "maintenance": true
+  "maintenance": false
 }
```

В индексе теперь одна правка. Режим обслуживания в config.json выключен.

</details>

### 14. Первый коммит · 5 мин

Исправление в `config.json` уже в индексе. Создай коммит с **осмысленным сообщением** и проверь историю в одну строку на коммит.

<details>
<summary>Подсказка</summary>

Опиши исправление в кавычках после `git commit -m`. Используй хотя бы два слова. Затем запроси короткую историю.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ git commit -m "Disable maintenance mode"
[fix/health ca87dc1] Disable maintenance mode
 1 file changed, 1 insertion(+), 1 deletion(-)
~/pulse $ git log --oneline
ca87dc1 Disable maintenance mode
15ec702 Initial commit
```

Коммит появился в истории fix/health. Его заголовок помогает найти причину изменения.

</details>

### 15. Слияние веток · 7 мин

В ветке `fix/health` готов коммит с исправлением. Переключись в `main` и **влей изменения** из ветки исправления.

<details>
<summary>Подсказка</summary>

Сначала `git switch` с именем целевой ветки. Затем `git merge` с именем ветки, из которой берёшь коммиты.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ git switch main
Switched to branch 'main'
~/pulse $ git merge fix/health
Updating 15ec702..ca87dc1
Fast-forward
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Теперь main содержит исправление из fix/health. Код можно упаковывать в образ.

</details>

<a id="topic-4"></a>

## Docker

### 16. Список контейнеров · 4 мин

Контейнер `api` исчез из списка запущенных. Покажи **все контейнеры**, включая остановленные.

<details>
<summary>Подсказка</summary>

Стандартная команда `docker ps` показывает работающие контейнеры. Добавь флаг `-a`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ docker ps -a
CONTAINER ID   IMAGE          STATUS          NAMES
a851983b1c21   nginx:alpine   Up 2 minutes    proxy
3d0171bc65fd   pulse:v0       Exited (1)      api
```

У api статус Exited (1). Код завершения указывает на ошибку, а причину ищи в журнале.

</details>

### 17. Логи контейнера · 5 мин

Проверь, почему завершился `api`. Выведи **последние 5 строк** журнала этого контейнера.

<details>
<summary>Подсказка</summary>

Укажи `--tail 5` после `docker logs`, а затем имя контейнера.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ docker logs --tail 5 api
Checking configuration
Reading /app/config.json
Traceback (most recent call last):
  File "/app/app.py", line 14, in <module>
FileNotFoundError: /app/config.json
```

В журнале видно, что в образе отсутствует config.json. В следующем задании Dockerfile уже исправлен.

</details>

### 18. Сборка образа · 6 мин

В текущем каталоге есть исправленный `Dockerfile`. Собери из него образ с тегом `pulse:v1`, используя **текущий каталог** как контекст.

<details>
<summary>Подсказка</summary>

Начни с `docker build -t`, укажи тег, а затем точку отдельным аргументом.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ docker build -t pulse:v1 .
[+] Building 1.4s (6/6) FINISHED
 => COPY app.py config.json pulse.py ./
 => naming to pulse:v1
```

Образ pulse:v1 готов. Инструкция COPY добавила в него и код приложения, и файл конфигурации.

</details>

### 19. Запуск контейнера · 8 мин

Запусти `pulse:v1` в фоне с именем `pulse`. Опубликуй порт контейнера **8000** на порту хоста **8080** только для `127.0.0.1`.

<details>
<summary>Подсказка</summary>

Пример для других портов — `-p 127.0.0.1:9000:80`. В конце укажи образ с тегом.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ docker run -d --name pulse -p 127.0.0.1:8080:8000 pulse:v1
24b072a7d301
```

В этом окружении 127.0.0.1:8080 на хосте ведёт к порту 8000 контейнера.

</details>

### 20. Связка сервисов · 8 мин

Подними оба сервиса из `compose.yaml` **в фоновом режиме** и посмотри состояние проекта через Docker Compose.

<details>
<summary>Подсказка</summary>

Сочетай `docker compose up` с флагом `-d`. Затем выполни `docker compose ps`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ docker compose up -d
[+] Running 2/2
 ✔ pulse-api-1     Started
 ✔ pulse-proxy-1   Started
~/pulse $ docker compose ps
NAME            SERVICE   STATUS     PORTS
pulse-api-1     api       Up         8000/tcp
pulse-proxy-1   proxy     Up         127.0.0.1:8080->80/tcp
```

Оба сервиса запущены. Прокси принимает внешние запросы, а API доступен через внутреннюю сеть.

</details>

<a id="topic-5"></a>

## GitLab CI/CD

### 21. Конфигурация CI · 5 мин

В текущем каталоге проекта найди скрытые файлы через `ls` и выведи **содержимое конфигурации GitLab CI**.

<details>
<summary>Подсказка</summary>

Покажи скрытые файлы флагом `-a`. Затем прочитай нужный файл через `cat`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ ls -a
.   ..   .gitlab-ci.yml   Dockerfile   app.py   compose.yaml   config.json   nginx.conf   pulse.py
~/pulse $ cat .gitlab-ci.yml
stages: [test, package]

test:
  stage: test
  image: python:3.12-slim
  script:
    - python3 -m unittest -v

package:
  stage: package
  script:
    - tar -czf pulse.tar.gz app.py config.json
```

В конфигурации два этапа. Сначала запускаются тесты, затем собирается пакет.

</details>

### 22. Проверка YAML · 5 мин

Используй учебный клиент `glab` для проверки файла `.gitlab-ci.yml`. Включи **симуляцию создания пайплайна**.

<details>
<summary>Подсказка</summary>

Передай флаг `--dry-run` команде проверки. По умолчанию она читает .gitlab-ci.yml в текущем каталоге.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ glab ci lint --dry-run
Validating .gitlab-ci.yml…
✓ CI configuration is valid
✓ Pipeline simulation succeeded · 2 jobs
```

Этапы и ссылки на задания согласованы. Успешная проверка конфигурации ещё не гарантирует прохождение тестов.

</details>

### 23. Статус пайплайна · 4 мин

После отправки коммита сборка остановилась. Через `glab` выведи **статус пайплайна** для текущей ветки и найди упавшее задание.

<details>
<summary>Подсказка</summary>

Используй подкоманду `status` группы `glab ci`. Ветка уже выбрана.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ glab ci status
Pipeline #82 · main
✗ test       #214    failed
– package    #213    skipped
Pipeline failed
```

У задания test с идентификатором 214 статус failed. Следующий этап package пропущен.

</details>

### 24. Разбор падения · 5 мин

Прочитай через `glab` **журнал задания** `test` с идентификатором `214`. Выясни, на каком этапе произошла ошибка.

<details>
<summary>Подсказка</summary>

После `glab ci trace` передай номер задания или его имя.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ glab ci trace 214
Running with gitlab-runner
Pulling docker image python:3.12-slim…
ERROR: registry connection timed out
ERROR: Job failed (system failure)
```

Runner потерял соединение при загрузке образа. До запуска тестов дело не дошло.

</details>

### 25. Повторный запуск · 6 мин

Связь с хранилищем образов восстановлена. Перезапусти **только задание 214** через `glab` и проверь статус пайплайна.

<details>
<summary>Подсказка</summary>

Укажи номер задания после `glab ci retry`. Затем снова запроси `glab ci status`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ glab ci retry 214
Retried job test · new job #215
~/pulse $ glab ci status
Pipeline #82 · main
✓ test       #215    passed
✓ package    #216    passed
Pipeline passed
```

Новая попытка получила номер 215. Тесты прошли, и этап package завершился успешно.

</details>

<a id="topic-6"></a>

## Kubernetes

### 26. Поды приложения · 5 мин

В учебном кластере выведи список **Pod с меткой** `app=pulse` в текущем пространстве имён.

<details>
<summary>Подсказка</summary>

После `kubectl get pods -l` укажи метку вместе со значением, без пробелов вокруг знака равенства.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ kubectl get pods -l app=pulse
NAME        READY   STATUS    RESTARTS   AGE
pulse-a3    1/1     Running   0          2m
pulse-b7    0/1     Running   0          2m
```

Один из двух Pod не готов к работе. В столбце READY у него 0/1.

</details>

### 27. Диагностика Pod · 5 мин

Pod `pulse-b7` не готов к работе. Через `kubectl` прочитай его **журнал приложения**.

<details>
<summary>Подсказка</summary>

Укажи имя проблемного Pod после `kubectl logs`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ kubectl logs pulse-b7
Listening on port 8000
GET /live 200
GET /health 503 maintenance
GET /health 503 maintenance
```

Проверка готовности /health получает 503, хотя /live возвращает 200. Процесс работает, но пока не готов к трафику.

</details>

### 28. Маршрутизация Service · 7 мин

Оба Pod готовы и имеют метку `app=pulse`. Через `kubectl describe` посмотри, почему **Service** с именем `pulse` не передаёт им запросы.

<details>
<summary>Подсказка</summary>

Используй тип ресурса `service` или сокращение `svc` и укажи имя pulse.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ kubectl describe service pulse
Name:          pulse
Namespace:     default
Selector:      app=pulses
Port:          80/TCP
TargetPort:    8000/TCP
Endpoints:     <none>
```

Селектор app=pulses содержит лишнюю букву s. Поэтому оба Pod с меткой app=pulse пропущены.

</details>

### 29. Масштабирование · 7 мин

Селектор исправлен, нагрузка выросла. Увеличь число реплик Deployment `pulse` до **трёх** и проверь список Pod.

<details>
<summary>Подсказка</summary>

Используй `kubectl scale deployment pulse` с ключом `--replicas`. Затем запроси список Pod.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ kubectl scale deployment pulse --replicas=3
deployment.apps/pulse scaled
~/pulse $ kubectl get pods
NAME        READY   STATUS    RESTARTS   AGE
pulse-a3    1/1     Running   0          2m
pulse-b7    1/1     Running   0          2m
pulse-c9    1/1     Running   0          2m
proxy-q8    1/1     Running   0          2m
```

Теперь готовы три реплики Pulse. В реальном кластере запуск новых Pod может занять время.

</details>

### 30. Откат обновления · 10 мин

Релиз `v2` завис из-за ошибки готовности. Проверь историю Deployment `pulse`, **откати последнюю ревизию** и дождись успешного статуса обновления.

<details>
<summary>Подсказка</summary>

Выполни три команды `kubectl rollout` с действиями `history`, `undo` и `status` в этом порядке. Ресурс везде один — `deployment/pulse`.

</details>

<details>
<summary>Решение и вывод учебного терминала</summary>

```console
~/pulse $ kubectl rollout history deployment/pulse
deployment.apps/pulse
REVISION  CHANGE-CAUSE
1         Release v1
2         Release v2
~/pulse $ kubectl rollout undo deployment/pulse
deployment.apps/pulse rolled back
~/pulse $ kubectl rollout status deployment/pulse
deployment "pulse" successfully rolled out
```

Предыдущий рабочий шаблон v1 снова обслуживает трафик. Ревизия 3 хранит результат отката.

</details>
