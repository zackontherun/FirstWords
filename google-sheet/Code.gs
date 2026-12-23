/**
 * First words: makes this Google Sheet the family's shared album.
 *
 * "Words" tab:    Word | How it sounds | How well | Since | Memory | Earlier stages   (only Word is needed)
 *                 How well is Uses, Repeats, Understands, Gesture or Working on. Blank counts as Uses.
 * "Settings" tab: Name, Age counted from, PIN           (label in A, value in B)
 *
 * The website reads the words. Adding, changing or removing one needs the PIN,
 * which is checked here and never sent to the page. To change it, edit the cell.
 */
function doGet() { return json_(album_()); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(15000); } catch (err) { return json_({ error: 'busy' }); }
  try {
    var ask = JSON.parse(e.postData.contents), cache = CacheService.getScriptCache();
    var bad = Number(cache.get('bad') || 0), pin = pin_();
    if (!pin) return json_({ error: 'nopin' });
    if (bad >= 8) return json_({ error: 'wait' });
    if (String(ask.pin) !== pin) { cache.put('bad', String(bad + 1), 600); return json_({ error: 'pin' }); }
    if (ask.op === 'check') return json_({ ok: true });

    var sheet = tab_('Words'), rows = rows_(), w = clean_(ask.w), h = clean_(ask.h), t = clean_(ask.t);
    var at = rows.filter(function (r) { return r.id === ask.id; })[0];
    if (ask.op !== 'remove') {
      if (!key_(w)) return json_({ error: 'word' });
      var mine = names_(w), clash = rows.some(function (r) {
        return !(ask.op === 'edit' && r === at) && names_(r.w).some(function (n) { return mine.indexOf(n) >= 0; });
      });
      if (clash) return json_({ error: 'dup' });
    }
    if (sheet.getRange(1, 5).getValue() === '') sheet.getRange(1, 5).setValue('Memory');
    if (sheet.getRange(1, 6).getValue() === '') sheet.getRange(1, 6).setValue('Earlier stages');
    if (ask.op === 'add') {
      var day = /^\d{4}-\d\d-\d\d$/.test(ask.said || '') && ask.said <= today_() ? ask.said : today_();
      sheet.appendRow([text_(w), text_(h), text_(t), date_(day), text_(memo_(ask.m)), text_(past_(ask.p))]);
      sheet.getRange(sheet.getLastRow(), 4).setNumberFormat('d mmm yyyy');
    } else if (!at) {
      return json_({ error: 'gone' });
    } else if (ask.op === 'edit') {
      sheet.getRange(at.row, 1, 1, 3).setValues([[text_(w), text_(h), text_(t)]]);
      if (/^\d{4}-\d\d-\d\d$/.test(ask.said || '') && ask.said <= today_()) sheet.getRange(at.row, 4).setValue(date_(ask.said));
      if (ask.m !== undefined) sheet.getRange(at.row, 5).setValue(text_(memo_(ask.m)));   // an older page sends none, so leave it be
      if (ask.p !== undefined) sheet.getRange(at.row, 6).setValue(text_(past_(ask.p)));
    } else if (ask.op === 'remove') {
      sheet.deleteRow(at.row);
    } else {
      return json_({ error: 'op' });
    }
    SpreadsheetApp.flush();
    return json_(album_());
  } catch (err) {
    return json_({ error: 'failed' });
  } finally {
    lock.releaseLock();
  }
}

/** Everything the page shows. The PIN is not in it, only whether one is set. */
function album_() {
  return {
    ok: true, memo: true, past: true, name: String(setting_('name')).trim(), born: iso_(setting_('age')), pinSet: !!pin_(),
    words: rows_().map(function (r) { return { id: r.id, w: r.w, h: r.h, t: r.t, m: r.m, p: r.p, said: r.said, n: r.row }; })
  };
}

function rows_() {
  var sheet = tab_('Words'), last = sheet.getLastRow();
  if (last < 2) return [];
  var seen = {}, out = [];
  sheet.getRange(2, 1, last - 1, 6).getValues().forEach(function (v, i) {
    var w = String(v[0]).trim(), id = id_(w);
    if (!id || seen[id]) return;                 // blank rows and repeats are skipped
    seen[id] = true;
    if (v[3] === '') {                           // a word typed straight into the sheet gets today's date
      v[3] = date_(today_());
      sheet.getRange(i + 2, 4).setValue(v[3]);
    }
    out.push({ row: i + 2, id: id, w: w, h: String(v[1]).trim(), t: String(v[2]).trim(), m: String(v[4]).trim(), p: String(v[5]).trim(), said: iso_(v[3]) });
  });
  return out;
}

function tab_(name) { return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name); }
function setting_(label) {
  var v = tab_('Settings').getRange(1, 1, 20, 2).getValues();
  for (var i = 0; i < v.length; i++) if (String(v[i][0]).toLowerCase().indexOf(label) === 0) return v[i][1];
  return '';
}
function pin_() {
  var p = String(setting_('pin')).trim();
  if (/^\d{1,3}$/.test(p)) p = ('000' + p).slice(-4);   // Sheets drops leading zeros
  return /^\d{4}$/.test(p) ? p : '';
}
function zone_() { return SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone(); }
function today_() { return Utilities.formatDate(new Date(), zone_(), 'yyyy-MM-dd'); }
function date_(s) { return Utilities.parseDate(s, zone_(), 'yyyy-MM-dd'); }
function iso_(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') return Utilities.formatDate(v, zone_(), 'yyyy-MM-dd');
  return /^\d{4}-\d\d-\d\d$/.test(String(v).trim()) ? String(v).trim() : '';
}
function clean_(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 40); }
function memo_(s) { return String(s == null ? '' : s).replace(/\r\n?/g, '\n').trim().slice(0, 500); }
function past_(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, 300); }   // "Gesture 2026-08-31 waves; Repeats 2026-12-01"
function text_(s) { return /^[=+\-@']/.test(s) ? "'" + s : s; }   // never a formula
function key_(s) { return String(s).normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, ''); }
function stem_(k) { return k.length > 3 && /[^s]s$/.test(k) ? k.slice(0, -1) : k; }
function names_(w) { return [w].concat(w.replace(/\(.*?\)/g, '').split('/')).map(key_).filter(String).map(stem_); }
function id_(w) {
  return Array.from(key_(w)).map(function (c) { return /[a-z0-9]/.test(c) ? c : 'u' + c.codePointAt(0).toString(16); }).join('').slice(0, 80);
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
