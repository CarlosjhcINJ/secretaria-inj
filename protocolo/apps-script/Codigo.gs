/**
 * Base do Protocolo de Entrega da Congregação — INJ Região Centro-Sul
 * Google Apps Script ligado à planilha "Base — Protocolos de Entrega".
 *
 * - Os pastores ENVIAM o protocolo (não precisam de chave).
 * - Só quem tem a CHAVE DA SECRETARIA consegue LISTAR e ABRIR os protocolos.
 *
 * Antes de implantar, troque a chave abaixo por uma frase só sua
 * (mínimo 10 caracteres). Não use a senha do seu e-mail.
 */
const CHAVE_SECRETARIA = 'TROQUE-ESTA-CHAVE';

const ABA = 'Protocolos';
const CAB = ['pid', 'Congregação', 'Pastor que sai', 'Quem assume', 'Posse', 'Etapa', 'Saúde (%)', 'Recebido em', 'Dados (JSON)'];
const PEDACO = 45000; // limite seguro por célula

function aba_() {
  const ss = SpreadsheetApp.openById('ID_DA_PLANILHA'); // ID da planilha "Base — Protocolos de Entrega"
  let sh = ss.getSheetByName(ABA);
  if (!sh) {
    sh = ss.insertSheet(ABA);
    sh.appendRow(CAB);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, CAB.length).setFontWeight('bold').setBackground('#185a9d').setFontColor('#ffffff');
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function chaveOk_(k) {
  return CHAVE_SECRETARIA !== 'TROQUE-ESTA-CHAVE' && String(k || '') === CHAVE_SECRETARIA;
}

/** Lista os protocolos (só com a chave). */
function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'ping') return json_({ ok: true });
  if (!chaveOk_(p.key)) return json_({ ok: false, erro: 'chave' });
  const sh = aba_();
  const vals = sh.getDataRange().getValues();
  const lista = [];
  for (let i = 1; i < vals.length; i++) {
    const partes = vals[i].slice(8).filter(String).join('');
    if (!partes) continue;
    try { lista.push(JSON.parse(partes)); } catch (err) {}
  }
  return json_({ ok: true, protocolos: lista });
}

/** Recebe (ou atualiza) um protocolo. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents);
    const d = body.doc;
    if (!d || !d.pid || !d.id || !d.id.cong) return json_({ ok: false, erro: 'dados' });
    const txt = JSON.stringify(d);
    const pedacos = [];
    for (let i = 0; i < txt.length; i += PEDACO) pedacos.push(txt.slice(i, i + PEDACO));
    const linha = [d.pid, d.id.cong || '', d.id.sai || '', d.id.entra || '', d.id.posse || '',
      d.etapa || '', d.saude == null ? '' : d.saude, new Date()].concat(pedacos);
    const sh = aba_();
    const pids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]));
    const idx = pids.indexOf(String(d.pid));
    if (idx > 0) {
      sh.getRange(idx + 1, 9, 1, Math.max(1, sh.getLastColumn() - 8)).clearContent();
      sh.getRange(idx + 1, 1, 1, linha.length).setValues([linha]);
    } else {
      sh.appendRow(linha);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}
