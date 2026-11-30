# LUMI Prod — prod.lumi.kg

Сайт продакшена: фото и видео для мероприятий и бизнеса. Статический, без сборки.

- Тексты, цены, фото портфолио — `content.js`.
- Фото — `img/work/`.
- Заявки уходят в ту же CRM-таблицу, что и с lumi.kg (Apps Script из `Lumi_Landing/crm`).
- После правок css/js поднимите `?v=N` в `index.html`.
- Публикация: `git push` → GitHub Pages (naurner/lumi-prod), домен в файле `CNAME`.
