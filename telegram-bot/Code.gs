/**
 * @iloyou_911_bot — сохраняет присланные email в лист «Задача 2».
 *
 * Script Properties (Настройки проекта → Свойства скрипта):
 *   BOT_TOKEN    — токен от @BotFather
 *   WEB_APP_URL  — URL веб-приложения (…/exec) после развёртывания
 *   SHEET_ID     — заполняется автоматически функцией setupSheet
 */

const SHEET_NAME = 'Задача 2';
const HEADERS = ['Дата и время', 'Email', 'Username', 'Имя', 'Chat ID', 'Статус'];
const EMAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g;

function doPost(e) {
  let update;
  try {
    update = JSON.parse(e.postData.contents);
    handleUpdate_(update);
  } catch (err) {
    console.error(err);
    const chatId = update && update.message && update.message.chat.id;
    if (chatId) {
      try { sendMessage_(chatId, '⚠️ Ошибка бота: ' + err.message); } catch (_) {}
    }
  }
  // Ничего не возвращаем: ответ через ContentService Google отдаёт как 302-редирект,
  // а Telegram считает 302 ошибкой и бесконечно повторяет доставку.
}

function doGet() {
  return ContentService.createTextOutput('iloyou_911_bot is running');
}

function handleUpdate_(update) {
  const msg = update.message;
  if (!msg) return;

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  let reply;
  try {
    // Telegram повторяет доставку, если не получил 200 — пропускаем уже обработанные апдейты.
    const cache = CacheService.getScriptCache();
    const key = 'u' + update.update_id;
    if (cache.get(key)) return;
    cache.put(key, '1', 21600);

    reply = buildReply_(msg);
  } finally {
    lock.releaseLock();
  }
  sendMessage_(msg.chat.id, reply);
}

function buildReply_(msg) {
  const text = (msg.text || msg.caption || '').trim();

  if (text.startsWith('/start') || text.startsWith('/help')) {
    return 'Привет! Пришлите email — я сохраню его в Google-таблицу.\n' +
           'Можно несколько адресов в одном сообщении.';
  }

  const emails = [...new Set((text.match(EMAIL_RE) || []).map(s => s.toLowerCase()))];
  if (!emails.length) {
    return 'Не нашёл email в сообщении. Пример: name@mail.ru';
  }

  const sheet = getSheet_();
  const lastRow = sheet.getLastRow();
  const existing = new Set(
    lastRow > 1 ? sheet.getRange(2, 2, lastRow - 1, 1).getValues().map(r => String(r[0]).toLowerCase()) : []
  );

  const from = msg.from || {};
  const name = [from.first_name, from.last_name].filter(Boolean).join(' ');
  const username = from.username ? '@' + from.username : '';
  const now = new Date();

  const rows = emails.map(email => [
    now, email, username, name, String(msg.chat.id), existing.has(email) ? 'дубликат' : 'новый',
  ]);
  sheet.getRange(lastRow + 1, 1, rows.length, HEADERS.length).setValues(rows);
  sheet.getRange(lastRow + 1, 1, rows.length, 1).setNumberFormat('dd.MM.yyyy HH:mm:ss');

  const lines = rows.map(r => (r[5] === 'новый' ? '✅ ' : '♻️ ') + r[1] + (r[5] === 'новый' ? '' : ' — уже был в таблице, записал повторно'));
  return 'Сохранил в таблицу:\n' + lines.join('\n');
}

// В веб-приложении getActiveSpreadsheet() может вернуть null, поэтому таблица открывается по ID.
function getSpreadsheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  if (id) return SpreadsheetApp.openById(id);
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Не задано свойство SHEET_ID — запустите setupSheet из редактора');
  return ss;
}

function getSheet_() {
  const ss = getSpreadsheet_();
  let sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS])
      .setFontWeight('bold').setBackground('#16223a').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
    sheet.setColumnWidths(1, HEADERS.length, 170);
    sheet.setColumnWidth(2, 260);
  }
  return sheet;
}

function sendMessage_(chatId, text) {
  UrlFetchApp.fetch(api_('sendMessage'), {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ chat_id: chatId, text: text }),
    muteHttpExceptions: true,
  });
}

function api_(method) {
  const token = PropertiesService.getScriptProperties().getProperty('BOT_TOKEN');
  if (!token) throw new Error('Не задано свойство BOT_TOKEN');
  return 'https://api.telegram.org/bot' + token + '/' + method;
}

/* ---------- Запускать вручную из редактора ---------- */

function setupSheet() {
  const id = SpreadsheetApp.getActiveSpreadsheet().getId();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', id);
  getSheet_();
  console.log('SHEET_ID = ' + id);
}

function setWebhook() {
  const url = PropertiesService.getScriptProperties().getProperty('WEB_APP_URL');
  if (!url) throw new Error('Не задано свойство WEB_APP_URL');
  const res = UrlFetchApp.fetch(api_('setWebhook'), {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ url: url, allowed_updates: ['message'], drop_pending_updates: true }),
    muteHttpExceptions: true,
  });
  console.log(res.getContentText());
}

function webhookInfo() {
  console.log(UrlFetchApp.fetch(api_('getWebhookInfo'), { muteHttpExceptions: true }).getContentText());
}

function deleteWebhook() {
  console.log(UrlFetchApp.fetch(api_('deleteWebhook'), { muteHttpExceptions: true }).getContentText());
}
