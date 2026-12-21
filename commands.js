'use strict';
const lessons=rows.map(([title,level,min,task,theory,hint,answer,key,why],id)=>({title,level,min,task,theory,hint,answer,key,why,id,group:Math.floor(id/5),xp:[50,75,100][level]}));
const reference=[
[['pwd','Показать текущий каталог'],['ls -la','Права и скрытые файлы'],['cd reports','Сменить каталог'],['cat access.log','Прочитать файл'],['head -n 2 access.log','Взять первые строки'],['tail -n 5 access.log','Взять последние строки'],['grep " 200 " access.log','Отобрать совпадения'],["awk '$4 == 200' access.log",'Сравнить четвёртое поле'],['cat access.log | wc -l','Посчитать строки'],['mkdir -p reports','Создать каталог'],['ls > files.txt','Сохранить вывод в файле'],['chmod 640 files.txt','Изменить права']],
[['ip addr','Адреса интерфейсов'],['ip route','Таблица маршрутизации'],['getent hosts api.internal','Адрес по имени'],['dig +short api.internal','Краткий ответ DNS'],['ss -ltnp','Сокеты и процессы'],['curl -i http://api.internal:8000/live','HTTP-запрос с заголовками']],
[['git status','Состояние рабочей папки'],['git switch -c dev','Создать ветку'],['git branch','Локальные ветки'],['git add config.json','Добавить в индекс'],['git diff --staged','Изменения в индексе'],['git commit -m "Fix configuration"','Создать коммит'],['git log --oneline','Короткая история'],['git switch main','Сменить ветку'],['git merge dev','Влить ветку']],
[['docker ps -a','Все контейнеры'],['docker logs --tail 3 api','Последние записи'],['docker build -t pulse:v1 .','Собрать образ'],['docker images','Список образов'],['docker run -d --name web -p 127.0.0.1:9000:8000 pulse:v1','Запустить контейнер'],['docker compose up -d','Запустить проект'],['docker compose ps','Сервисы проекта']],
[['cat .gitlab-ci.yml','Посмотреть конфигурацию'],['glab ci lint --dry-run','Проверить сборку пайплайна'],['glab ci status','Проверить статус'],['glab ci trace test','Посмотреть журнал задания'],['glab ci retry test','Повторить задание']],
[['kubectl get pods','Список Pod'],['kubectl get pods -l app=pulse','Фильтр по метке'],['kubectl logs pulse-b7','Журнал Pod'],['kubectl describe svc pulse','Селектор и адреса'],['kubectl scale deployment/pulse --replicas=2','Изменить число реплик'],['kubectl rollout history deployment/pulse','Ревизии Deployment'],['kubectl rollout undo deployment/pulse','Откатить обновление'],['kubectl rollout status deployment/pulse','Статус обновления']]
];
const paths={
 terminal:'<polyline points="4 5 11 12 4 19"/><path d="M12 19h8"/>',
 lab:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m7 9 3 3-3 3m6 0h4"/>',
 book:'<path d="M12 6C9 4 6 4 2 4.5V19c4-.5 7-.5 10 1.5 3-2 6-2 10-1.5V4.5C18 4 15 4 12 6zm0 0v14"/>',
 cup:'<path d="M7 3h10v5c0 3-2 7-5 7s-5-4-5-7V3zM7 5H3v2c0 3 2 5 5 5m9-7h4v2c0 3-2 5-5 5m-4 3v4m-5 2h10m-8 0 1-2h4l1 2"/>',
 bolt:'<path fill="currentColor" d="M13.5 2 4 14h7l-.5 8L20 9h-7z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 checkcircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 light:'<path d="M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9H9zm1 4h4"/><path d="M10 6q.5-1 2-1"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 task:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="m9 13 2 2 4-4"/>',
 trash:'<path d="M3 6h18M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M9 6V3h6v3m-5 5v6m4-6v6"/>',
 max:'<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
 min:'<path d="M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5"/>',
 rotate:'<path d="M3 11a9 9 0 1 1 3 8M3 4v7h7"/>',
 play:'<path d="m6 4 13 8-13 8z" fill="currentColor"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 3.8 2.4c-.9.4-1.3.8-1.3 2m0 3.5v.1"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 file:'<path d="M13 3H6a2 2 0 0 0-2 2v14q0 2 2 2h12q2 0 2-2V10l-7-7zM13 3v7h7M8 14h8m-8 3h6"/>',
 key:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 15h8"/>',
 back:'<path d="M18 5v8H5m4-4-4 4 4 4"/>',
 person:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v12h1"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.1"/>',
 badge:'<circle cx="12" cy="9" r="6"/><path d="m8 14-2 7 6-3 6 3-2-7"/>',
 chart:'<path d="M5 20v-6m7 6V9m7 11V4" stroke-width="3"/>',
 settings:'<path d="m12 2 2 .3.7 2.2 2 .9 2-.9L21.5 8l-1.4 1.8.2 2.1 1.6 1.4-1.6 4.3-2.4-.2-1.5 1.4-.2 2.3-4.1.9-1.3-2-2-.5-2 1-3.1-3 .8-2.2-.8-1.9-2-1 .6-4.1 2.3-.6L6 6l-.1-2 3.9-2 1.4 1.2Z"/><circle cx="12" cy="12" r="3.3"/>'
}
function icon(name,size=20){return '<svg aria-hidden="true" focusable="false" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>'}
const techs=[
'<path fill="#050607" stroke="#647084" stroke-width=".6" d="M6 21C0 19 3 12 6 9c1-2-.4-8 5-8 6 0 4 6 6 9 3 3 6 10 1 11-2 2-9 2-12 0"/> <path fill="#eee" d="M7 18Q4 17 9 9h5q6 8 2 11Q10 23 7 18Z"/><ellipse cx="9.5" cy="7" rx="1.6" ry="2.3" fill="white"/><ellipse cx="13.4" cy="7" rx="1.7" ry="2.3" fill="white"/><ellipse cx="10" cy="7.5" rx=".8" ry="1.2"/><ellipse cx="13.2" cy="7.5" rx=".8" ry="1.2"/><path fill="#ffb623" d="M7.5 9q3-3 8 0l-4 2zM1 21l2-5 3-.8 4 6-2 1.5zm13 1 3-5 4-1 2 4-6 3z"/>',
'<g stroke="#52b4ff" fill="none" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></g>',
'<path fill="#fa593a" d="M10.7 1.6q1.3-1.3 2.6 0l9.1 9.1q1.3 1.3 0 2.6l-9.1 9.1q-1.3 1.3-2.6 0l-9.1-9.1q-1.3-1.3 0-2.6z"/><path fill="none" stroke="#15171b" stroke-width="1.6" d="m7.5 4.7 9 9M12 9v8"/><g fill="#15171b"><circle cx="12" cy="9" r="2"/><circle cx="12" cy="17" r="2"/><circle cx="16.5" cy="13.5" r="2"/></g>',
'<path fill="#229cff" d="M1 12h16q1 0 2-1c-1-2-.7-3 .2-4.5 1 .3 2.2 2 2.2 3C22 9.1 23.7 10 24 10.3c-.9 2.3-2.1 2.4-3.6 2.6C18 18 15 20 9 20c-5 0-7.5-2.5-8-8Zm1-3h3v2H2zm4 0h3v2H6zm4 0h3v2h-3zm4 0h3v2h-3zM6 6h3v2H6zm4 0h3v2h-3zm0-3h3v2h-3z"/><circle cx="5" cy="14" r=".7"/>',
'<path fill="#ff592c" d="M1 13 4.3 2 8 9h8l3.7-7L23 13q.3 1-1 2L12 22 2 15q-1.3-1-1-2"/> <path fill="#ffa426" d="M1 12 8 9l4 13-10-7zm22 0-7-3-4 13 10-7z"/><path fill="#f74029" d="M8 9h8l-4 13z"/>',
'<path fill="#387cf8" d="m12 1 8.6 4 2.2 9.4-6 7.5H7.2l-6-7.5L3.4 5z"/><g fill="none" stroke="white" stroke-width="1.2"><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="1.6"/>'+Array.from({length:7},(_,i)=>'<path d="M12 10V4" transform="rotate('+i*360/7+' 12 12)"/>').join('')+'</g>'
]
function tech(i,size=23){return '<svg viewBox="0 0 24 24" width="'+size+'" height="'+size+'" aria-hidden="true">'+techs[i]+'</svg>'}
const pixel=[
'................',
'................',
'..OO........OO..',
'..OYO......OYO..',
'..OYYOOOOOOYYO..',
'..OYOOOOOOOOYO..',
'..OOOOOOOOOOOO..',
'..OOOBBOOBBOOO..',
'..WOOBBOOBBOOW..',
'..WWOOWWWW OOWW..'.replace(' ',''),
'...WWWWBBWWWW...',
'....WWWWWWWW....',
'.....OWWWWO.....',
'....OOWWWWOO....',
'...OOOWWWWOOO...',
'...OOOWWWWOOO...']
const avatar='<svg viewBox="0 0 16 16" width="38" height="38" shape-rendering="crispEdges" aria-hidden="true">'+pixel.map((row,y)=>[...row].map((c,x)=>c==='.'?'':'<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+({O:'#ff803a',Y:'#ffb58c',B:'#191728',W:'#fff1d2'})[c]+'"/>').join('')).join('')+'</svg>'

;window.pulseLoaded++;
