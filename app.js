
function uiIcon(name) { const shapes = {"sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5\"/>", "moon": "<path d=\"M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z\"/>", "image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8\" cy=\"8\" r=\"2\"/><path d=\"m3 17 6-6 5 5 3-3 4 4\"/>", "barcode": "<path d=\"M4 4v16M7 4v16M11 4v16M15 4v16M17 4v16M20 4v16\"/>", "text": "<path d=\"M4 5h16M12 5v14M8 19h8\"/>", "shape": "<path d=\"m12 3 9 9-9 9-9-9Z\"/>", "asset": "<path d=\"m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z\"/>", "lock": "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>", "unlock": "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 7.5-2\"/>", "grip": "<path d=\"M9 5h.01M15 5h.01M9 12h.01M15 12h.01M9 19h.01M15 19h.01\"/>", "arrow": "<path d=\"M4 12h16m-6-6 6 6-6 6\"/>"}; return `<svg class="ui-svg" viewBox="0 0 24 24" aria-hidden="true">${shapes[name] || shapes.text}</svg>`; }
'use strict';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const CODE128_PATTERNS = [
  '212222','222122','222221','121223','121322','131222','122213','122312','132212','221213','221312','231212',
  '112232','122132','122231','113222','123122','123221','223211','221132','221231','213212','223112','312131',
  '311222','321122','321221','312212','322112','322211','212123','212321','232121','111323','131123','131321',
  '112313','132113','132311','211313','231113','231311','112133','112331','132131','113123','113321','133121',
  '313121','211331','231131','213113','213311','213131','311123','311321','331121','312113','312311','332111',
  '314111','221411','431111','111224','111422','121124','121421','141122','141221','112214','112412','122114',
  '122411','142112','142211','241211','221114','413111','241112','134111','111242','121142','121241','114212',
  '124112','124211','411212','421112','421211','212141','214121','412121','111143','111341','131141','114113',
  '114311','411113','411311','113141','114131','311141','411131','211412','211214','211232','2331112'
];
const EAN_L = ['0001101','0011001','0010011','0111101','0100011','0110001','0101111','0111011','0110111','0001011'];
const EAN_G = ['0100111','0110011','0011011','0100001','0011101','0111001','0000101','0010001','0001001','0010111'];
const EAN_R = ['1110010','1100110','1101100','1000010','1011100','1001110','1010000','1000100','1001000','1110100'];
const EAN_PARITY = ['LLLLLL','LLGLGG','LLGGLG','LLGGGL','LGLLGG','LGGLLG','LGGGLL','LGLGLG','LGLGGL','LGGLGL'];

const templates = [
  { id:'product-header', name:'Product Header', hint:'Bold product-name band', title:'PRODUCT NAME', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'item-number', name:'Item Number', hint:'Item code above barcode', title:'', subtitle:'ITEM NO.', size:[70,40], viewBox:[700,400] },
  { id:'brand-dashed', name:'Brand Dashed', hint:'Brand with dashed outline', title:'', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'side-sku', name:'Side SKU', hint:'Black SKU side panel', title:'SKU', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'description', name:'Description', hint:'Size, colour and price', title:'DESCRIPTION', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'double-border', name:'Double Border', hint:'Product-code label', title:'PRODUCT CODE', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'store-name', name:'Store Name', hint:'Decorative store heading', title:'', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'round-item', name:'Round Item', hint:'Circular product sticker', title:'', subtitle:'ITEM NO.', size:[50,50], viewBox:[500,500] },
  { id:'price-tag', name:'Price Tag', hint:'Hang-tag price layout', title:'', subtitle:'ITEM', size:[70,36], viewBox:[700,360] },
  { id:'property-of', name:'Property Of', hint:'Asset ownership label', title:'PROPERTY OF', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'thank-you', name:'Thank You', hint:'Customer appreciation label', title:'THANK YOU', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'handmade', name:'Handmade', hint:'Boutique dotted border', title:'HANDMADE', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'origin-side', name:'Origin Side', hint:'Country panel and icon', title:'', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'batch-number', name:'Batch Number', hint:'Manufacturing batch label', title:'BATCH NO.', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'qc-passed', name:'QC Passed', hint:'Quality-control label', title:'', subtitle:'', size:[70,40], viewBox:[700,400] },
  { id:'reorder-code', name:'Reorder Code', hint:'Inventory reorder label', title:'REORDER CODE', subtitle:'', size:[70,40], viewBox:[700,400] }
];

const STYLE_COLORWAYS = [
  { label:'Sunset', primary:'#ff6a3d', secondary:'#fcb045', tertiary:'#ffe3c2', background:'#fff7f1' },
  { label:'Ocean', primary:'#0077b6', secondary:'#00b4d8', tertiary:'#caf0f8', background:'#f4fbff' },
  { label:'Mint', primary:'#11b981', secondary:'#34d399', tertiary:'#d1fae5', background:'#f4fffb' },
  { label:'Royal', primary:'#5b4bff', secondary:'#8b5cf6', tertiary:'#ede9fe', background:'#f8f7ff' },
  { label:'Berry', primary:'#e11d48', secondary:'#fb7185', tertiary:'#ffe4ec', background:'#fff7fa' }
];

const STYLE_FAMILIES = [
  { id:'top-band', name:'Top Band', hint:'Strong header strip', defaultTitle:'FEATURED PRODUCT', defaultSubtitle:'ITEM NO.' },
  { id:'split-card', name:'Split Card', hint:'Dual-panel retail card', defaultTitle:'SKU', defaultSubtitle:'PRODUCT' },
  { id:'badge-pill', name:'Badge Pill', hint:'Rounded badge display', defaultTitle:'NEW ARRIVAL', defaultSubtitle:'CODE' },
  { id:'neon-border', name:'Neon Border', hint:'Glow-inspired frame', defaultTitle:'SCAN LABEL', defaultSubtitle:'BARCODE' },
  { id:'corner-tag', name:'Corner Tag', hint:'Promotional corner ribbon', defaultTitle:'SALE', defaultSubtitle:'ITEM' },
  { id:'ribbon-strip', name:'Ribbon Strip', hint:'Ribbon style barcode card', defaultTitle:'SPECIAL', defaultSubtitle:'ITEM' },
  { id:'minimal-card', name:'Minimal Card', hint:'Clean premium minimal style', defaultTitle:'MINIMAL', defaultSubtitle:'PRODUCT' },
  { id:'ticket-edge', name:'Ticket Edge', hint:'Ticket-inspired edge details', defaultTitle:'TICKET', defaultSubtitle:'SERIAL' },
  { id:'price-pop', name:'Price Pop', hint:'Price-forward visual style', defaultTitle:'BEST PRICE', defaultSubtitle:'PRODUCT' },
  { id:'warehouse-band', name:'Warehouse Band', hint:'Industrial banded label', defaultTitle:'STOCK', defaultSubtitle:'LOCATION' }
];

const creatorTemplate = {
  id:'creator-blank', name:'Create Your Own', hint:'Blank flexible label builder with draggable editable layers',
  title:'CUSTOM LABEL', subtitle:'DESIGN YOUR OWN', size:[70,40], viewBox:[700,400], kind:'generated', family:'creator',
  palette:{ label:'Studio', primary:'#0f172a', secondary:'#10b981', tertiary:'#d1fae5', background:'#ffffff' }
};

const stylishTemplates = STYLE_FAMILIES.flatMap(family => STYLE_COLORWAYS.map((palette, index) => ({
  id:`style-${family.id}-${index + 1}`,
  name:`${palette.label} ${family.name}`,
  hint:`${family.hint} • colourful editable template`,
  title:family.defaultTitle,
  subtitle:family.defaultSubtitle,
  size:[70,40],
  viewBox:[700,400],
  kind:'generated',
  family:family.id,
  palette
})));

const PORTRAIT_FAMILIES = [
  { id:'portrait-header', name:'Portrait Header', hint:'Bold vertical retail header', title:'PRODUCT LABEL', subtitle:'RETAIL' },
  { id:'portrait-price', name:'Portrait Price', hint:'Price-forward vertical product label', title:'BEST PRICE', subtitle:'OFFER' },
  { id:'portrait-dual-code', name:'Portrait Barcode + QR', hint:'Barcode and QR in one portrait design', title:'SCAN & SHOP', subtitle:'DUAL CODE' },
  { id:'portrait-boutique', name:'Portrait Boutique', hint:'Fashion and handmade vertical label', title:'HANDMADE', subtitle:'BOUTIQUE' },
  { id:'portrait-warehouse', name:'Portrait Warehouse', hint:'Stock, batch and QC portrait label', title:'WAREHOUSE', subtitle:'STOCK' },
  { id:'portrait-shipping', name:'Portrait Shipping', hint:'Logistics and parcel portrait label', title:'SHIP TO', subtitle:'LOGISTICS' },
  { id:'portrait-ticket', name:'Portrait Ticket', hint:'Ticket and event inspired portrait label', title:'ADMIT ONE', subtitle:'TICKET' },
  { id:'portrait-minimal', name:'Portrait Minimal', hint:'Clean premium vertical label', title:'PREMIUM', subtitle:'MINIMAL' },
  { id:'portrait-hangtag', name:'Portrait Hang Tag', hint:'Retail clothing hang-tag design', title:'NEW ARRIVAL', subtitle:'HANG TAG' },
  { id:'portrait-inventory', name:'Portrait Inventory', hint:'Inventory and asset tracking label', title:'INVENTORY', subtitle:'ASSET' }
];

const portraitTemplates = PORTRAIT_FAMILIES.flatMap((family, familyIndex) => STYLE_COLORWAYS.map((palette, index) => {
  const sizes = [[40,70],[45,75],[50,80],[50,90],[60,90]];
  const size = sizes[index];
  return {
    id:`portrait-${family.id.replace('portrait-','')}-${index + 1}`,
    name:`${palette.label} ${family.name}`,
    hint:`${family.hint} • true portrait • fully editable`,
    title:family.title, subtitle:family.subtitle, size,
    viewBox:[Math.round(size[0]*10),Math.round(size[1]*10)],
    kind:'generated', family:family.id, orientation:'portrait', portraitIndex:familyIndex, palette
  };
}));

templates.push(creatorTemplate, ...stylishTemplates, ...portraitTemplates);

const customCanvasTemplate = {
  id:'custom-canvas', name:'Custom Blank Canvas', hint:'Choose any size and build the label manually',
  title:'', subtitle:'', size:[70,40], viewBox:[700,400], kind:'generated', family:'blank-canvas',
  palette:{ label:'Custom', primary:'#111111', secondary:'#0a84ff', tertiary:'#eef6ff', background:'#ffffff' }
};
templates.push(customCanvasTemplate);

const dataFieldIds = {
  title:'titleInput', subtitle:'subtitleInput', brand:'brandInput', product:'productInput', item:'itemInput',
  sku:'skuInput', value:'valueInput', type:'typeInput', price:'priceInput', size:'sizeInput', color:'colorInput',
  batch:'batchInput', country:'countryInput', status:'statusInput', description:'descriptionInput', note:'noteInput'
};

const sampleData = {
  title:'PRODUCT NAME', subtitle:'ITEM NO.', brand:'YOUR BRAND', product:'PRODUCT NAME', item:'ITM-9001',
  sku:'A12-34B', value:'123456789012', type:'code128', price:'$29.99', size:'M', color:'BLACK',
  batch:'BCH-2026-001', country:'MADE IN INDIA', status:'QC PASSED', description:'Premium product', note:'THANK YOU'
};

const state = {
  template:'product-header', zoom:1, records:[], selectedRecord:-1, selectedElement:'',
  layout:{}, templateCopy:{}, valid:true, drag:null,
  assets:{ logoData:'', logoName:'', thumbnailData:'', thumbnailName:'', showLogo:false, showThumbnail:false },
  printOptions:{ price:true, brand:true, sku:true },
  productMode:{ bulk:true, random:false, sheetTitle:'Akaora Barcode Sheet' }
};
Object.assign(state, {
  editorTool:'select', resize:null, pan:null, isDirty:false, currentDesignName:'Untitled design', currentDesignId:'',
  canvasGrid:true, gridSize:20, currentLayers:[], customLayers:{}, deletedLayers:{}, layerOrder:{}, layerNames:{}, lockedLayers:{}, selectedElements:[], marquee:null,
  clipboard:[], history:[], redoStack:[], suspendHistory:false, autosaveTimer:null, menuOpen:'',
  appSettings:{ theme:'system', autoSave:true, showGrid:true, snapToGrid:false, gridSize:20, defaultZoom:1, defaultBarcodeType:'code128' }, qrCache:{}, qrFetchPending:{}, inlineTextEditor:null
});

templates.forEach(template => {
  state.templateCopy[template.id] = { title:template.title, subtitle:template.subtitle };
  state.layout[template.id] = {};
  state.customLayers[template.id] = [];
  state.deletedLayers[template.id] = [];
  state.layerOrder[template.id] = [];
  state.layerNames[template.id] = {};
  state.lockedLayers[template.id] = {};
});

function templateById(id) {
  return templates.find(template => template.id === id) || templates[0];
}

function effectiveViewBox(template = templateById(state.template), settings = currentSettings()) {
  if (template?.family === 'blank-canvas') {
    const width = Math.max(150, Math.round((Number(settings.labelWidth) || template.size?.[0] || 70) * 10));
    const height = Math.max(150, Math.round((Number(settings.labelHeight) || template.size?.[1] || 40) * 10));
    return [width, height];
  }
  return Array.isArray(template?.viewBox) ? template.viewBox : [700,400];
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));
}

function escapeXml(value) {
  return String(value ?? '').replace(/[<>&'"]/g, char => ({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'}[char]));
}

function checksumEAN12(first12) {
  const sum = first12.split('').reduce((total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 1 : 3), 0);
  return String((10 - (sum % 10)) % 10);
}

function checksumUPCA11(first11) {
  const sum = first11.split('').reduce((total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 3 : 1), 0);
  return String((10 - (sum % 10)) % 10);
}

function encodeCode128B(value) {
  if (!value || [...value].some(char => char.charCodeAt(0) < 32 || char.charCodeAt(0) > 126)) {
    throw new Error('Code 128 supports printable letters, numbers and symbols.');
  }
  const codes = [...value].map(char => char.charCodeAt(0) - 32);
  let checksum = 104;
  codes.forEach((code, index) => { checksum += code * (index + 1); });
  const sequence = [104, ...codes, checksum % 103, 106];
  let bits = '';
  sequence.forEach(code => {
    const pattern = CODE128_PATTERNS[code];
    let black = true;
    for (const width of pattern) {
      bits += (black ? '1' : '0').repeat(Number(width));
      black = !black;
    }
  });
  return { bits, normalized:value };
}

function encodeEAN13(raw) {
  let digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12) digits += checksumEAN12(digits);
  if (digits.length !== 13) throw new Error('EAN-13 needs 12 digits, or 13 digits including checksum.');
  if (checksumEAN12(digits.slice(0, 12)) !== digits[12]) throw new Error('The EAN-13 checksum is invalid.');
  const parity = EAN_PARITY[Number(digits[0])];
  let bits = '101';
  for (let index = 1; index <= 6; index++) bits += (parity[index - 1] === 'L' ? EAN_L : EAN_G)[Number(digits[index])];
  bits += '01010';
  for (let index = 7; index <= 12; index++) bits += EAN_R[Number(digits[index])];
  bits += '101';
  return { bits, normalized:digits };
}

function encodeUPCA(raw) {
  let digits = String(raw).replace(/\D/g, '');
  if (digits.length === 11) digits += checksumUPCA11(digits);
  if (digits.length !== 12) throw new Error('UPC-A needs 11 digits, or 12 digits including checksum.');
  if (checksumUPCA11(digits.slice(0, 11)) !== digits[11]) throw new Error('The UPC-A checksum is invalid.');
  let bits = '101';
  for (let index = 0; index < 6; index++) bits += EAN_L[Number(digits[index])];
  bits += '01010';
  for (let index = 6; index < 12; index++) bits += EAN_R[Number(digits[index])];
  bits += '101';
  return { bits, normalized:digits };
}

function encodeBarcode(value, type) {
  if (type === 'ean13') return encodeEAN13(value);
  if (type === 'upca') return encodeUPCA(value);
  return encodeCode128B(value);
}

function getFormData() {
  const data = {};
  Object.entries(dataFieldIds).forEach(([field, id]) => { data[field] = $(`#${id}`).value.trim(); });
  return data;
}

function setFormData(data = {}, options = {}) {
  Object.entries(dataFieldIds).forEach(([field, id]) => {
    if (data[field] !== undefined) $(`#${id}`).value = data[field];
  });
  if (!options.skipCopy) {
    state.templateCopy[state.template] = { title:$('#titleInput').value, subtitle:$('#subtitleInput').value };
  }
  renderPreview();
}

function currentSettings() {
  return {
    accent:$('#accentColorInput').value,
    background:$('#backgroundColorInput').value,
    text:$('#textColorInput').value,
    radius:Number($('#radiusInput').value),
    textScale:Number($('#textScaleInput').value),
    barcodeScale:Number($('#barcodeScaleInput').value),
    barcodeColor:$('#barcodeColorInput') ? $('#barcodeColorInput').value : '#111111',
    barcodeColor2:$('#barcodeColor2Input') ? $('#barcodeColor2Input').value : '#ff7a00',
    colorfulBarcodes:$('#colorfulBarcodeInput') ? $('#colorfulBarcodeInput').checked : false,
    showValue:$('#showValueInput').checked,
    showBorder:$('#showBorderInput').checked,
    highContrast:$('#highContrastInput').checked,
    labelWidth:Number($('#labelWidth').value) || 70,
    labelHeight:Number($('#labelHeight').value) || 40
  };
}

function applySettings(settings = {}) {
  const simple = {
    accent:'accentColorInput', background:'backgroundColorInput', text:'textColorInput', radius:'radiusInput',
    textScale:'textScaleInput', barcodeScale:'barcodeScaleInput', barcodeColor:'barcodeColorInput', barcodeColor2:'barcodeColor2Input',
    labelWidth:'labelWidth', labelHeight:'labelHeight'
  };
  Object.entries(simple).forEach(([key, id]) => { if (settings[key] !== undefined) $(`#${id}`).value = settings[key]; });
  if (settings.colorfulBarcodes !== undefined && $('#colorfulBarcodeInput')) $('#colorfulBarcodeInput').checked = settings.colorfulBarcodes;
  if (settings.showValue !== undefined) $('#showValueInput').checked = settings.showValue;
  if (settings.showBorder !== undefined) $('#showBorderInput').checked = settings.showBorder;
  if (settings.highContrast !== undefined) $('#highContrastInput').checked = settings.highContrast;
  syncPropertyOutputs();
  updateDimensions();
  renderPreview();
}

function getLayerState(templateId, key) {
  if (!state.layout[templateId]) state.layout[templateId] = {};
  if (!state.layout[templateId][key]) state.layout[templateId][key] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
  const layer = state.layout[templateId][key];
  if (!Number.isFinite(Number(layer.x))) layer.x = 0;
  if (!Number.isFinite(Number(layer.y))) layer.y = 0;
  if (!Number.isFinite(Number(layer.scale))) layer.scale = 100;
  if (!Number.isFinite(Number(layer.scaleX))) layer.scaleX = 100;
  if (!Number.isFinite(Number(layer.scaleY))) layer.scaleY = 100;
  if (layer.visible === undefined) layer.visible = true;
  return layer;
}

function customLayersFor(templateId = state.template) {
  if (!state.customLayers || typeof state.customLayers !== 'object') state.customLayers = {};
  if (!Array.isArray(state.customLayers[templateId])) state.customLayers[templateId] = [];
  return state.customLayers[templateId];
}

function deletedLayersFor(templateId = state.template) {
  if (!state.deletedLayers || typeof state.deletedLayers !== 'object') state.deletedLayers = {};
  if (!Array.isArray(state.deletedLayers[templateId])) state.deletedLayers[templateId] = [];
  return state.deletedLayers[templateId];
}

function ensureLayerOrganization(templateId = state.template) {
  if (!state.layerOrder || typeof state.layerOrder !== 'object') state.layerOrder = {};
  if (!state.layerNames || typeof state.layerNames !== 'object') state.layerNames = {};
  if (!state.lockedLayers || typeof state.lockedLayers !== 'object') state.lockedLayers = {};
  if (!Array.isArray(state.layerOrder[templateId])) state.layerOrder[templateId] = [];
  if (!state.layerNames[templateId] || typeof state.layerNames[templateId] !== 'object') state.layerNames[templateId] = {};
  if (!state.lockedLayers[templateId] || typeof state.lockedLayers[templateId] !== 'object') state.lockedLayers[templateId] = {};
}

function layerOrderFor(templateId = state.template) {
  ensureLayerOrganization(templateId);
  return state.layerOrder[templateId];
}

function layerDisplayName(key, fallback, templateId = state.template) {
  ensureLayerOrganization(templateId);
  return state.layerNames[templateId][key] || fallback || key;
}

function isLayerLocked(key, templateId = state.template) {
  ensureLayerOrganization(templateId);
  return Boolean(state.lockedLayers[templateId][key]);
}

function syncLayerOrder(keys, templateId = state.template, orderSource = null) {
  ensureLayerOrganization(templateId);
  const current = Array.isArray(orderSource) ? orderSource : layerOrderFor(templateId);
  const valid = [...new Set((keys || []).filter(Boolean))];
  const next = current.filter(key => valid.includes(key));
  valid.forEach(key => { if (!next.includes(key)) next.push(key); });
  if (!orderSource) state.layerOrder[templateId] = next;
  return next;
}

function orderedLayerInfos(layers, templateId = state.template, orderSource = null) {
  const unique = (layers || []).filter((layer, index, list) => list.findIndex(item => item.key === layer.key) === index);
  const order = syncLayerOrder(unique.map(layer => layer.key), templateId, orderSource);
  const byKey = new Map(unique.map(layer => [layer.key, layer]));
  return order.map(key => byKey.get(key)).filter(Boolean);
}

function reorderSvgLayerGroups(body, templateId, layers, orderSource = null) {
  try {
    if (typeof DOMParser !== 'function' || typeof XMLSerializer !== 'function') return body;
    const parser = new DOMParser();
    const documentNode = parser.parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${body}</svg>`, 'image/svg+xml');
    if (documentNode.querySelector('parsererror')) return body;
    const root = documentNode.documentElement;
    const groups = [...root.children].filter(node => node.tagName?.toLowerCase() === 'g' && node.hasAttribute('data-element'));
    if (!groups.length) return body;
    const keys = groups.map(group => group.getAttribute('data-element'));
    const order = syncLayerOrder(keys, templateId, orderSource);
    const byKey = new Map(groups.map(group => [group.getAttribute('data-element'), group]));
    groups.forEach(group => group.remove());
    order.forEach(key => { const group = byKey.get(key); if (group) root.appendChild(group); });
    const serializer = new XMLSerializer();
    return [...root.childNodes].map(node => serializer.serializeToString(node)).join('');
  } catch (error) {
    console.warn('Layer order could not be applied:', error);
    return body;
  }
}

function moveLayerSelection(mode) {
  const keys = selectedKeys();
  if (!keys.length) { showToast('Select one or more layers first.', true); return; }
  const allKeys = state.currentLayers.map(layer => layer.key);
  let order = syncLayerOrder(allKeys).slice();
  const selected = order.filter(key => keys.includes(key));
  const remaining = order.filter(key => !keys.includes(key));
  if (mode === 'front') order = [...remaining, ...selected];
  else if (mode === 'back') order = [...selected, ...remaining];
  else if (mode === 'forward') {
    for (let index = order.length - 2; index >= 0; index -= 1) {
      if (keys.includes(order[index]) && !keys.includes(order[index + 1])) [order[index], order[index + 1]] = [order[index + 1], order[index]];
    }
  } else if (mode === 'backward') {
    for (let index = 1; index < order.length; index += 1) {
      if (keys.includes(order[index]) && !keys.includes(order[index - 1])) [order[index], order[index - 1]] = [order[index - 1], order[index]];
    }
  }
  state.layerOrder[state.template] = order;
  setDesignDirty(true);
  renderPreview();
  scheduleHistorySnapshot();
}

function renameSelectedLayer() {
  const key = state.selectedElement || selectedKeys()[0];
  if (!key) { showToast('Select a layer to rename.', true); return; }
  const info = state.currentLayers.find(layer => layer.key === key);
  const current = layerDisplayName(key, info?.label || key);
  const next = prompt('Layer name', current);
  if (next === null) return;
  const clean = next.trim();
  ensureLayerOrganization();
  if (clean) state.layerNames[state.template][key] = clean;
  else delete state.layerNames[state.template][key];
  setDesignDirty(true);
  renderPreview();
  scheduleHistorySnapshot();
}

function toggleSelectedLayerLock() {
  const keys = selectedKeys();
  if (!keys.length) { showToast('Select one or more layers first.', true); return; }
  ensureLayerOrganization();
  const shouldLock = keys.some(key => !isLayerLocked(key));
  keys.forEach(key => state.lockedLayers[state.template][key] = shouldLock);
  setDesignDirty(true);
  renderPreview();
  showToast(`${keys.length} layer${keys.length === 1 ? '' : 's'} ${shouldLock ? 'locked' : 'unlocked'}`);
  scheduleHistorySnapshot();
}

function customLayerById(id, templateId = state.template) {
  return customLayersFor(templateId).find(layer => layer.id === id) || null;
}

function createLayerId(prefix) {
  const randomPart = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${prefix}-${randomPart}`;
}

const PREDEFINED_ASSETS = [
  { id:'sale-badge', name:'Sale Badge', category:'Retail', width:170, height:86, text:'SALE', primary:'#ef4444', secondary:'#ffffff' },
  { id:'price-tag', name:'Price Tag', category:'Retail', width:190, height:105, text:'₹499', primary:'#111827', secondary:'#ffffff' },
  { id:'ribbon', name:'Ribbon', category:'Decorative', width:230, height:82, text:'NEW', primary:'#7c3aed', secondary:'#ffffff' },
  { id:'star', name:'Star', category:'Symbols', width:120, height:120, text:'', primary:'#f59e0b', secondary:'#92400e' },
  { id:'heart', name:'Heart', category:'Symbols', width:120, height:110, text:'', primary:'#ec4899', secondary:'#ffffff' },
  { id:'check-badge', name:'Check Badge', category:'Quality', width:120, height:120, text:'', primary:'#10b981', secondary:'#ffffff' },
  { id:'shield', name:'Quality Shield', category:'Quality', width:120, height:145, text:'QC', primary:'#0a84ff', secondary:'#ffffff' },
  { id:'box', name:'Package Box', category:'Logistics', width:145, height:125, text:'', primary:'#f59e0b', secondary:'#111827' },
  { id:'truck', name:'Delivery Truck', category:'Logistics', width:190, height:105, text:'', primary:'#2563eb', secondary:'#111827' },
  { id:'location', name:'Location Pin', category:'Logistics', width:95, height:125, text:'', primary:'#ef4444', secondary:'#ffffff' },
  { id:'divider', name:'Divider Line', category:'Layout', width:240, height:26, text:'', primary:'#111827', secondary:'#0a84ff' },
  { id:'arrow', name:'Direction Arrow', category:'Layout', width:190, height:70, text:'', primary:'#0a84ff', secondary:'#ffffff' }
];

function predefinedAssetById(id) { return PREDEFINED_ASSETS.find(asset => asset.id === id) || PREDEFINED_ASSETS[0]; }

function assetGraphicMarkup(asset) {
  const x=Number(asset.baseX)||0, y=Number(asset.baseY)||0, width=Math.max(20,Number(asset.width)||120), height=Math.max(20,Number(asset.height)||100);
  const p=asset.primary||'#0a84ff', s=asset.secondary||'#ffffff', text=String(asset.text||'');
  const cx=x+width/2, cy=y+height/2;
  const assetKey = asset.assetId || asset.id || '';
  switch(assetKey){
    case 'sale-badge': return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${height*.28}" fill="${p}"/><circle cx="${x+18}" cy="${cy}" r="5" fill="${s}"/>${textMarkup(text||'SALE',cx+8,cy+12,34,{anchor:'middle',weight:900,fill:s,maxWidth:width-48})}`;
    case 'price-tag': return `<path d="M${x} ${y+height*.2} Q${x} ${y} ${x+height*.2} ${y} H${x+width-height*.28} L${x+width} ${cy} L${x+width-height*.28} ${y+height} H${x+height*.2} Q${x} ${y+height} ${x} ${y+height*.8}Z" fill="${p}"/><circle cx="${x+22}" cy="${cy}" r="7" fill="none" stroke="${s}" stroke-width="4"/>${textMarkup(text||'₹499',cx+18,cy+13,34,{anchor:'middle',weight:900,fill:s,maxWidth:width-60})}`;
    case 'ribbon': return `<path d="M${x} ${y+12} H${x+width} L${x+width-22} ${cy} L${x+width} ${y+height-12} H${x} L${x+22} ${cy}Z" fill="${p}"/>${textMarkup(text||'NEW',cx,cy+11,30,{anchor:'middle',weight:900,fill:s,maxWidth:width-60})}`;
    case 'star': return `<polygon points="${starPoints(cx,cy,Math.min(width,height)/2,Math.min(width,height)*.22,5)}" fill="${p}" stroke="${s}" stroke-width="3"/>`;
    case 'heart': return `<path d="M${cx} ${y+height*.9} C${x-width*.03} ${y+height*.48},${x+width*.12} ${y+height*.06},${cx} ${y+height*.28} C${x+width*.88} ${y+height*.06},${x+width*1.03} ${y+height*.48},${cx} ${y+height*.9}Z" fill="${p}"/>`;
    case 'check-badge': return `<circle cx="${cx}" cy="${cy}" r="${Math.min(width,height)*.46}" fill="${p}"/><path d="M${x+width*.27} ${cy} l${width*.15} ${height*.16} ${width*.31}-${height*.34}" fill="none" stroke="${s}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'shield': return `<path d="M${cx} ${y} L${x+width*.9} ${y+height*.16} V${y+height*.52} Q${x+width*.86} ${y+height*.8} ${cx} ${y+height} Q${x+width*.14} ${y+height*.8} ${x+width*.1} ${y+height*.52} V${y+height*.16}Z" fill="${p}"/>${textMarkup(text||'QC',cx,cy+13,32,{anchor:'middle',weight:900,fill:s})}`;
    case 'box': return `<path d="M${x+width*.12} ${y+height*.27} ${cx} ${y} ${x+width*.88} ${y+height*.27} ${cx} ${y+height*.54}Z" fill="${p}" stroke="${s}" stroke-width="3"/><path d="M${x+width*.12} ${y+height*.27} V${y+height*.78} L${cx} ${y+height} V${y+height*.54}Z" fill="${p}" fill-opacity=".75" stroke="${s}" stroke-width="3"/><path d="M${x+width*.88} ${y+height*.27} V${y+height*.78} L${cx} ${y+height} V${y+height*.54}Z" fill="${p}" fill-opacity=".5" stroke="${s}" stroke-width="3"/>`;
    case 'truck': return `<rect x="${x}" y="${y+height*.24}" width="${width*.62}" height="${height*.5}" rx="8" fill="${p}"/><path d="M${x+width*.62} ${y+height*.38} H${x+width*.82} L${x+width} ${y+height*.57} V${y+height*.74} H${x+width*.62}Z" fill="${p}"/><circle cx="${x+width*.25}" cy="${y+height*.78}" r="${height*.13}" fill="${s}" stroke="${p}" stroke-width="5"/><circle cx="${x+width*.78}" cy="${y+height*.78}" r="${height*.13}" fill="${s}" stroke="${p}" stroke-width="5"/>`;
    case 'location': return `<path d="M${cx} ${y+height} C${x+width*.18} ${y+height*.62},${x+width*.08} ${y+height*.38},${x+width*.08} ${y+height*.28} A${width*.42} ${width*.42} 0 1 1 ${x+width*.92} ${y+height*.28} C${x+width*.92} ${y+height*.38},${x+width*.82} ${y+height*.62},${cx} ${y+height}Z" fill="${p}"/><circle cx="${cx}" cy="${y+height*.3}" r="${width*.16}" fill="${s}"/>`;
    case 'divider': return `<line x1="${x}" y1="${cy}" x2="${x+width}" y2="${cy}" stroke="${p}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="10" fill="${s}" stroke="${p}" stroke-width="4"/>`;
    case 'arrow': return `<path d="M${x} ${y+height*.34} H${x+width*.65} V${y} L${x+width} ${cy} L${x+width*.65} ${y+height} V${y+height*.66} H${x}Z" fill="${p}"/>`;
    default: return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="18" fill="${p}"/>`;
  }
}

function addPredefinedAsset(assetId, position = {}) {
  const definition=predefinedAssetById(assetId), list=customLayersFor(), id=createLayerId('custom-asset');
  const template=templateById(state.template), [W,H]=effectiveViewBox(template), width=definition.width, height=definition.height;
  const baseX=Number.isFinite(position.x)?Math.max(0,Math.min(W-width,position.x-width/2)):Math.max(20,(W-width)/2);
  const baseY=Number.isFinite(position.y)?Math.max(0,Math.min(H-height,position.y-height/2)):Math.max(20,(H-height)/2);
  list.push({id,type:'asset',assetId:definition.id,label:definition.name,text:definition.text,primary:definition.primary,secondary:definition.secondary,baseX,baseY,width,height});
  state.layout[state.template][id]={x:0,y:0,scale:100,scaleX:100,scaleY:100,visible:true};
  setSelection([id],id);setEditorTool('select');switchInspectorPanel('props');setDesignDirty(true);renderPreview();showToast(`${definition.name} added`);
}

function assetPreviewSvg(asset) {
  const sourceWidth = Math.max(1, Number(asset.width) || 120);
  const sourceHeight = Math.max(1, Number(asset.height) || 90);
  const availableWidth = 112;
  const availableHeight = 64;
  const scale = Math.min(availableWidth / sourceWidth, availableHeight / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  const preview = {
    ...asset,
    assetId: asset.assetId || asset.id,
    baseX: (136 - width) / 2,
    baseY: (90 - height) / 2,
    width,
    height
  };
  return `<svg viewBox="0 0 136 90" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${assetGraphicMarkup(preview)}</svg>`;
}

function renderAssetLibrary(query='') {
  const grid=$('#assetLibraryGrid'); if(!grid)return;
  const value=String(query||'').trim().toLowerCase();
  const filtered=PREDEFINED_ASSETS.filter(asset=>!value||`${asset.name} ${asset.category}`.toLowerCase().includes(value));
  $('#assetLibraryCount').textContent=String(filtered.length);
  grid.innerHTML=filtered.map(asset=>`<button class="asset-library-card" type="button" draggable="true" data-asset-id="${escapeHtml(asset.id)}"><span class="asset-preview">${assetPreviewSvg(asset)}</span><span><strong>${escapeHtml(asset.name)}</strong><small>${escapeHtml(asset.category)}</small></span><svg class="asset-drag-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="7" r="1"></circle><circle cx="16" cy="7" r="1"></circle><circle cx="8" cy="12" r="1"></circle><circle cx="16" cy="12" r="1"></circle><circle cx="8" cy="17" r="1"></circle><circle cx="16" cy="17" r="1"></circle></svg></button>`).join('');
  $$('[data-asset-id]',grid).forEach(card=>{
    card.addEventListener('click',()=>addPredefinedAsset(card.dataset.assetId));
    card.addEventListener('dragstart',event=>{event.dataTransfer.effectAllowed='copy';event.dataTransfer.setData('application/x-akaora-asset',card.dataset.assetId);card.classList.add('dragging');});
    card.addEventListener('dragend',()=>card.classList.remove('dragging'));
  });
}

function addCustomTextLayer(text = 'Your text here') {
  const list = customLayersFor();
  const id = createLayerId('custom-text');
  const index = list.filter(layer => layer.type === 'text').length + 1;
  const [W, H] = effectiveViewBox(templateById(state.template));
  list.push({
    id, type:'text', label:`Text box ${index}`, text:String(text || 'Your text here'),
    baseX:W/2, baseY:H/2 + ((index - 1) % 5) * 24, fontSize:38, fontWeight:700,
    color:$('#textColorInput')?.value || '#111111'
  });
  state.layout[state.template][id] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
  state.selectedElement = id;
  setEditorTool('select');
  switchInspectorPanel('props');
  setDesignDirty(true);
  renderPreview();
  requestAnimationFrame(() => { $('#selectedTextInput')?.focus(); $('#selectedTextInput')?.select(); });
  showToast('Text box added');
}

function addCustomShapeLayer(options = {}) {
  const list = customLayersFor();
  const id = createLayerId('custom-shape');
  const index = list.filter(layer => layer.type === 'shape').length + 1;
  const template = templateById(state.template);
  const [W, H] = effectiveViewBox(template);
  const shapeType = String(options.shapeType || 'rect');
  const width = Math.max(50, Number(options.width) || (shapeType === 'line' ? 220 : 150));
  const height = Math.max(20, Number(options.height) || (shapeType === 'line' ? 20 : 110));
  list.push({
    id, type:'shape', label:`Shape ${index}`, shapeType,
    baseX: Math.max(20, Math.round((W - width) / 2)),
    baseY: Math.max(20, Math.round((H - height) / 2) + ((index - 1) % 4) * 14),
    width, height, fill: options.fill || '#0a84ff', stroke: options.stroke || '#111111',
    strokeWidth: Number(options.strokeWidth) || 3, radius: Number(options.radius) || 18, filled: options.filled !== false
  });
  state.layout[state.template][id] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
  state.selectedElement = id;
  setEditorTool('select');
  switchInspectorPanel('props');
  setDesignDirty(true);
  renderPreview();
  requestAnimationFrame(() => $('#selectedShapeTypeInput')?.focus());
  showToast('Shape added');
}

function addCustomImageFiles(files) {
  const imageFiles = [...(files || [])].filter(file => file && file.type.startsWith('image/'));
  if (!imageFiles.length) { showToast('Choose PNG, JPG, WebP or SVG images.', true); return; }
  const [W, H] = effectiveViewBox(templateById(state.template));
  Promise.all(imageFiles.map(file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ file, data:String(reader.result || '') });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  }))).then(images => {
    const list = customLayersFor();
    images.forEach(({ file, data }, imageIndex) => {
      const id = createLayerId('custom-image');
      const index = list.filter(layer => layer.type === 'image').length + 1;
      list.push({
        id, type:'image', label:`Image ${index}`, name:file.name, data,
        baseX:Math.max(20,(W-180)/2) + ((index - 1) % 4) * 12,
        baseY:Math.max(20,(H-120)/2) + ((index - 1) % 4) * 12,
        width:180, height:120
      });
      state.layout[state.template][id] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
      state.selectedElement = id;
    });
    setEditorTool('select');
    switchInspectorPanel('props');
    setDesignDirty(true);
    renderPreview();
    showToast(`${images.length} image${images.length === 1 ? '' : 's'} added`);
  }).catch(() => showToast('One or more images could not be read.', true));
}

function deleteSelectedLayer() {
  if (!state.selectedElement) { showToast('Select a layer first.', true); return; }
  const custom = customLayerById(state.selectedElement);
  if (custom) {
    state.customLayers[state.template] = customLayersFor().filter(layer => layer.id !== state.selectedElement);
    delete state.layout[state.template][state.selectedElement];
    state.selectedElement = '';
    showToast('Custom layer deleted');
  } else {
    getLayerState(state.template, state.selectedElement).visible = false;
    showToast('Layer hidden');
  }
  setDesignDirty(true);
  renderPreview();
}

function textMarkup(text, x, y, size, options = {}, settings = currentSettings()) {
  const scale = settings.textScale / 100;
  let finalSize = size * scale;
  const value = String(text ?? '');
  if (options.maxWidth) {
    const approximate = Math.max(1, value.length) * finalSize * (options.monospace ? .61 : .56);
    if (approximate > options.maxWidth) finalSize = Math.max(options.minSize || 12, finalSize * options.maxWidth / approximate);
  }
  const attrs = [
    `x="${x}"`, `y="${y}"`, `font-family="${escapeXml(options.fontFamily || (options.monospace ? 'Courier New,monospace' : 'Arial,Helvetica,sans-serif'))}"`,
    `font-size="${finalSize.toFixed(2)}"`, `font-weight="${options.weight || 600}"`,
    `fill="${options.fill || settings.text}"`, `text-anchor="${options.anchor || 'start'}"`
  ];
  if (options.letterSpacing !== undefined) attrs.push(`letter-spacing="${options.letterSpacing}"`);
  if (options.italic || options.fontStyle === 'italic') attrs.push('font-style="italic"');
  if (options.textDecoration) attrs.push(`text-decoration="${escapeXml(options.textDecoration)}"`);
  if (options.rotate) attrs.push(`transform="rotate(${options.rotate} ${x} ${y})"`);
  return `<text ${attrs.join(' ')}>${escapeXml(value)}</text>`;
}

function lineMarkup(x1, y1, x2, y2, settings, options = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${options.stroke || settings.text}" stroke-width="${options.width || 3}"${options.dash ? ` stroke-dasharray="${options.dash}"` : ''}/>`;
}

function polygonPoints(cx, cy, radius, sides, rotation = 0) {
  const points = [];
  for (let index = 0; index < sides; index += 1) {
    const angle = rotation + (Math.PI * 2 * index) / sides;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(' ');
}

function starPoints(cx, cy, outerRadius, innerRadius, spikes = 5, rotation = -Math.PI / 2) {
  const points = [];
  for (let index = 0; index < spikes * 2; index += 1) {
    const angle = rotation + (Math.PI * index) / spikes;
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return points.join(' ');
}

function shapeGraphicMarkup(shape) {
  const x = Number(shape.baseX) || 160;
  const y = Number(shape.baseY) || 120;
  const width = Math.max(20, Number(shape.width) || 180);
  const height = Math.max(20, Number(shape.height) || 120);
  const fill = shape.filled === false ? 'transparent' : (shape.fill || '#0a84ff');
  const stroke = shape.stroke || '#111111';
  const strokeWidth = Math.max(0, Number(shape.strokeWidth) || 3);
  const radius = Math.max(0, Number(shape.radius) || 18);
  const cx = x + width / 2;
  const cy = y + height / 2;
  const shapeType = String(shape.shapeType || 'rect');
  switch (shapeType) {
    case 'roundRect':
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${Math.min(radius, width / 2, height / 2)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case 'circle': {
      const r = Math.min(width, height) / 2;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    }
    case 'ellipse':
      return `<ellipse cx="${cx}" cy="${cy}" rx="${width / 2}" ry="${height / 2}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case 'triangle':
      return `<polygon points="${cx.toFixed(2)},${y.toFixed(2)} ${(x + width).toFixed(2)},${(y + height).toFixed(2)} ${x.toFixed(2)},${(y + height).toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case 'diamond':
      return `<polygon points="${cx.toFixed(2)},${y.toFixed(2)} ${(x + width).toFixed(2)},${cy.toFixed(2)} ${cx.toFixed(2)},${(y + height).toFixed(2)} ${x.toFixed(2)},${cy.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    case 'hexagon': {
      const r = Math.min(width, height) / 2;
      return `<polygon points="${polygonPoints(cx, cy, r, 6, -Math.PI / 6)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    }
    case 'star': {
      const outer = Math.min(width, height) / 2;
      const inner = outer * 0.48;
      return `<polygon points="${starPoints(cx, cy, outer, inner, 5)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
    }
    case 'line':
      return `<line x1="${x}" y1="${cy}" x2="${(x + width)}" y2="${cy}" stroke="${stroke}" stroke-width="${Math.max(1, strokeWidth)}" stroke-linecap="round"/>`;
    case 'rect':
    default:
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`;
  }
}

function qrCacheKey(value, size = 256) {
  return `${String(value || '').trim()}::${Math.round(size)}`;
}

function createLocalQrMarkup(value, x, y, width, height, settings = currentSettings(), options = {}) {
  const text = String(value || '').trim() || 'https://www.akaoratechnologies.in';
  const size = Math.max(80, Math.min(width, height));
  const px = x + (width - size) / 2;
  const py = y + (height - size) / 2;
  const color = options.color || settings.barcodeColor || '#111111';
  const background = '#ffffff';
  try {
    if (typeof window.AkaoraQRCode !== 'function') throw new Error('Local QR generator unavailable');
    const QRCode = window.AkaoraQRCode;
    const level = window.AkaoraQRErrorCorrectLevel?.M ?? 0;
    let qr = null;
    for (let typeNumber = 1; typeNumber <= 40; typeNumber += 1) {
      try {
        const candidate = new QRCode(typeNumber, level);
        candidate.addData(text);
        candidate.make();
        qr = candidate;
        break;
      } catch (error) {
        if (typeNumber === 40) throw error;
      }
    }
    const count = qr.getModuleCount();
    const quiet = 4;
    const total = count + quiet * 2;
    const moduleSize = size / total;
    let modules = `<rect x="${px.toFixed(3)}" y="${py.toFixed(3)}" width="${size.toFixed(3)}" height="${size.toFixed(3)}" rx="6" fill="${background}"/>`;
    for (let row = 0; row < count; row += 1) {
      for (let col = 0; col < count; col += 1) {
        if (!qr.isDark(row, col)) continue;
        modules += `<rect x="${(px + (col + quiet) * moduleSize).toFixed(3)}" y="${(py + (row + quiet) * moduleSize).toFixed(3)}" width="${(moduleSize + 0.03).toFixed(3)}" height="${(moduleSize + 0.03).toFixed(3)}" fill="${escapeXml(color)}"/>`;
      }
    }
    modules += `<rect x="${px.toFixed(3)}" y="${py.toFixed(3)}" width="${size.toFixed(3)}" height="${size.toFixed(3)}" rx="6" fill="none" stroke="${escapeXml(color)}" stroke-width="2"/>`;
    if (options.showValue) modules += textMarkup(text, x + width / 2, y + height + 30, 18, { anchor:'middle', weight:500, maxWidth:width }, settings);
    return modules;
  } catch (error) {
    console.error('QR render failed:', error);
    return `<rect x="${px.toFixed(3)}" y="${py.toFixed(3)}" width="${size.toFixed(3)}" height="${size.toFixed(3)}" rx="6" fill="#fff" stroke="#c6283e" stroke-width="2"/>${textMarkup('QR ERROR', px + size / 2, py + size / 2 + 7, 18, { anchor:'middle', fill:'#c6283e', weight:800 }, settings)}`;
  }
}

function qrGraphicMarkup(value, x, y, width, height, settings = currentSettings(), options = {}) {
  return createLocalQrMarkup(value, x, y, width, height, settings, options);
}


function barcodeGraphicMarkup(value, type, x, y, width, height, settings = currentSettings(), options = {}) {
  const normalizedType = String(type || 'code128').toLowerCase();
  if (normalizedType === 'qr' || normalizedType === 'qrcode' || normalizedType === 'qr-code') {
    return qrGraphicMarkup(value, x, y, width, height, settings, options);
  }
  try {
    const encoded = encodeBarcode(value, type || 'code128');
    const quiet = (type || 'code128') === 'code128' ? 10 : 9;
    const module = width / (encoded.bits.length + quiet * 2);
    const first = options.color || settings.barcodeColor || '#111111';
    const second = options.color2 || settings.barcodeColor2 || '#ff7a00';
    let content = '';
    let start = -1;
    let runIndex = 0;
    for (let index = 0; index <= encoded.bits.length; index++) {
      if (encoded.bits[index] === '1' && start < 0) start = index;
      if ((encoded.bits[index] !== '1' || index === encoded.bits.length) && start >= 0) {
        const color = options.gradient ? (runIndex % 2 ? second : first) : first;
        content += `<rect x="${(x + (quiet + start) * module).toFixed(3)}" y="${y.toFixed(3)}" width="${((index - start) * module).toFixed(3)}" height="${height.toFixed(3)}" fill="${escapeXml(color)}"/>`;
        runIndex += 1;
        start = -1;
      }
    }
    if (options.showValue !== false) content += textMarkup(encoded.normalized, x + width / 2, y + height + 30, 22, { anchor:'middle', monospace:true, weight:500, letterSpacing:1.5, maxWidth:width }, settings);
    return content;
  } catch (error) {
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#fff" stroke="#c6283e" stroke-width="2"/>${textMarkup('INVALID BARCODE', x + width / 2, y + height / 2 + 7, 20, { anchor:'middle', fill:'#c6283e', weight:800 }, settings)}`;
  }
}

function addCustomBarcodeLayer(options = {}) {
  const list = customLayersFor();
  const id = createLayerId('custom-barcode');
  const index = list.filter(layer => layer.type === 'barcode').length + 1;
  const baseData = getFormData();
  const normalizedType = String(options.type || baseData.type || state.appSettings.defaultBarcodeType || 'code128').toLowerCase();
  const template = templateById(state.template);
  const [W, H] = effectiveViewBox(template);
  const isQr = normalizedType === 'qr';
  const width = isQr ? Math.min(180, Math.max(100, W - 60)) : Math.max(160, Math.min(510, W - 60));
  const height = isQr ? width : Math.max(70, Math.min(118, H * .18));
  const baseX = Math.max(20, Math.round((W - width) / 2) + ((index - 1) % 4) * 10);
  const baseY = Math.max(30, Math.round((H - height) / 2) + ((index - 1) % 4) * 10);
  list.push({
    id, type:'barcode', label:`${normalizedType === 'qr' ? 'QR Code' : 'Barcode'} ${index}`, value:String(options.value || (normalizedType === 'qr' ? 'https://www.akaoratechnologies.in' : baseData.value) || `CODE-${String(index).padStart(3,'0')}`),
    barcodeType:normalizedType,
    baseX, baseY, width, height,
    showValue:isQr ? false : options.showValue !== false, color:options.color || $('#barcodeColorInput')?.value || '#111111',
    color2:options.color2 || $('#barcodeColor2Input')?.value || '#ff7a00', gradient:Boolean(options.gradient)
  });
  state.layout[state.template][id] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
  setSelection([id], id);
  setEditorTool('select');
  switchInspectorPanel('props');
  setDesignDirty(true);
  renderPreview();
  requestAnimationFrame(() => $('#selectedBarcodeValueInput')?.focus());
  showToast(normalizedType === 'qr' ? 'QR code layer added' : 'Barcode layer added');
}


function addCustomQrLayer(options = {}) {
  const defaults = {
    type:'qr',
    value:'https://www.akaoratechnologies.in',
    showValue:false,
    color:'#111111',
    color2:'#0a84ff',
    gradient:false
  };
  return addCustomBarcodeLayer({ ...defaults, ...options, type:'qr' });
}

function ensureDualCodeLayersForRecord(record) {
  const normalized = recordForDataView(record || {});
  const list = customLayersFor();
  if (normalized.codeMode !== 'both') {
    list.forEach(layer => {
      if (layer?.type === 'barcode' && layer.dataBinding === 'qrValue') layer.value = normalized.qrValue || layer.value;
    });
    return;
  }
  const existingQr = list.find(layer => layer?.type === 'barcode' && normalizeRecordType(layer.barcodeType) === 'qr');
  if (existingQr) {
    existingQr.value = normalized.qrValue || existingQr.value;
    existingQr.dataBinding = 'qrValue';
    return;
  }
  const template = templateById(state.template);
  const [W] = effectiveViewBox(template);
  const id = createLayerId('custom-qr');
  const size = Math.min(180, Math.max(110, W * 0.24));
  list.push({
    id, type:'barcode', label:'QR Code', value:normalized.qrValue || 'https://www.akaoratechnologies.in', barcodeType:'qr',
    baseX:Math.max(25, W - size - 35), baseY:80, width:size, height:size,
    showValue:false, color:'#111111', color2:'#0a84ff', gradient:false, dataBinding:'qrValue'
  });
  state.layout[state.template] ||= {};
  state.layout[state.template][id] = { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true };
}

function svgAttribute(attrs, name, value) {
  const expression = new RegExp(`\\s${name}="[^"]*"`, 'i');
  const safe = escapeXml(String(value));
  return expression.test(attrs) ? attrs.replace(expression, ` ${name}="${safe}"`) : `${attrs} ${name}="${safe}"`;
}

function extractTextStyle(markup = '') {
  const match = String(markup).match(/<text\s+([^>]*)>/i);
  if (!match) return null;
  const attrs = match[1];
  const value = name => attrs.match(new RegExp(`${name}="([^"]*)"`, 'i'))?.[1] || '';
  return {
    fontFamily:value('font-family') || 'Arial,Helvetica,sans-serif',
    fontSize:Number(value('font-size')) || 38,
    fontWeight:Number(value('font-weight')) || 600,
    color:value('fill') || '#111111',
    letterSpacing:Number(value('letter-spacing')) || 0,
    fontStyle:value('font-style') || 'normal',
    textDecoration:value('text-decoration') || 'none'
  };
}

function applyLayerTypography(markup, layer, baseStyle) {
  if (!baseStyle) return markup;
  const fontFamily = layer.fontFamily || baseStyle.fontFamily;
  const fontSize = Number(layer.fontSize) || baseStyle.fontSize;
  const fontWeight = Number(layer.fontWeight) || baseStyle.fontWeight;
  const color = layer.fontColor || baseStyle.color;
  const letterSpacing = Number.isFinite(Number(layer.letterSpacing)) ? Number(layer.letterSpacing) : baseStyle.letterSpacing;
  const fontStyle = layer.fontStyle || baseStyle.fontStyle || 'normal';
  const textDecoration = layer.textDecoration || baseStyle.textDecoration || 'none';
  return String(markup).replace(/<text\s+([^>]*)>/gi, (full, rawAttrs) => {
    let attrs = rawAttrs;
    attrs = svgAttribute(attrs, 'font-family', fontFamily);
    attrs = svgAttribute(attrs, 'font-size', fontSize);
    attrs = svgAttribute(attrs, 'font-weight', fontWeight);
    attrs = svgAttribute(attrs, 'fill', color);
    attrs = svgAttribute(attrs, 'letter-spacing', letterSpacing);
    attrs = svgAttribute(attrs, 'font-style', fontStyle);
    attrs = svgAttribute(attrs, 'text-decoration', textDecoration);
    return `<text ${attrs}>`;
  });
}

function buildLabelSVG(templateId, data, options = {}) {
  const template = templateById(templateId);
  const settings = { ...currentSettings(), ...(options.settings || {}) };
  const [W, H] = effectiveViewBox(template, settings);
  if (settings.highContrast) {
    settings.accent = '#000000';
    settings.background = '#ffffff';
    settings.text = '#000000';
  }
  const editor = Boolean(options.editor);
  const ignoreLayout = Boolean(options.ignoreLayout);
  const layers = [];

  function group(key, label, content, config = {}) {
    const deletedSource = options.ignoreDeleted ? [] : ((options.deletedLayers && options.deletedLayers[templateId]) || deletedLayersFor(templateId));
    if (deletedSource.includes(key)) return '';
    const displayLabel = layerDisplayName(key, label, templateId);
    const layer = ignoreLayout ? { x:0, y:0, scale:100, scaleX:100, scaleY:100, visible:true } : getLayerState(templateId, key);
    const baseTextStyle = extractTextStyle(content);
    if (baseTextStyle) content = applyLayerTypography(content, layer, baseTextStyle);
    layers.push({ key, label:displayLabel, field:config.field || '', customType:config.customType || '', customId:config.customId || '', hasText:Boolean(baseTextStyle), baseTextStyle });
    const fieldVisibility = options.fieldVisibility || state.printOptions || {};
    const forcedHidden = Boolean(config.field && fieldVisibility[config.field] === false);
    const layerVisible = layer.visible && !forcedHidden;
    const cx = config.cx ?? W / 2;
    const cy = config.cy ?? H / 2;
    const uniformScale = layer.scale / 100;
    const stretchX = layer.scaleX / 100;
    const stretchY = layer.scaleY / 100;
    const transform = `translate(${layer.x} ${layer.y}) translate(${cx} ${cy}) scale(${uniformScale * stretchX} ${uniformScale * stretchY}) translate(${-cx} ${-cy})`;
    const selected = editor && ((Array.isArray(state.selectedElements) && state.selectedElements.includes(key)) || state.selectedElement === key);
    const hiddenClass = editor && !layerVisible ? ' editor-hidden' : '';
    const selectedClass = selected ? ' editor-selected' : '';
    const visibility = !layerVisible && !editor ? ' display="none"' : '';
    return `<g data-element="${escapeXml(key)}" data-layer-label="${escapeXml(label)}"${config.field ? ` data-field="${escapeXml(config.field)}"` : ''} class="${selectedClass}${hiddenClass}" transform="${transform}"${visibility}>${content}</g>`;
  }

  let defs = '';

  let primaryCodeRendered = false;
  function barcode(x, y, width, height, key = 'barcode', label = 'Barcode') {
    primaryCodeRendered = true;
    const normalizedRecord = recordForDataView(data);
    const mode = normalizeCodeMode(normalizedRecord.codeMode, normalizedRecord.type === 'qr' ? 'qr' : 'barcode');
    const primaryValue = mode === 'qr' ? (normalizedRecord.qrValue || normalizedRecord.value) : (normalizedRecord.barcodeValue || normalizedRecord.value);
    const primaryType = mode === 'qr' ? 'qr' : normalizeRecordType(normalizedRecord.barcodeType || normalizedRecord.type || 'code128');
    const content = barcodeGraphicMarkup(primaryValue, primaryType, x, y, width, height, settings, {
      showValue:settings.showValue && mode !== 'qr',
      color:settings.barcodeColor || '#111111',
      color2:settings.barcodeColor2 || '#ff7a00',
      gradient:Boolean(settings.colorfulBarcodes)
    });
    return group(key, label, content, { field:'value', cx:x + width / 2, cy:y + height / 2 });
  }

  const borderStroke = settings.showBorder ? settings.text : 'none';
  const bg = settings.background;
  const accent = settings.accent;
  const text = settings.text;
  const radius = settings.radius;
  const frame = (extra = '') => `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="${radius}" fill="${bg}" stroke="${borderStroke}" stroke-width="4" ${extra}/>`;
  let body = '';


  function renderPortraitTemplate(template) {
    const palette=template.palette||{},primary=palette.primary||accent,secondary=palette.secondary||'#ff7a00',tertiary=palette.tertiary||'#f5f5f5',cardBg=palette.background||bg;
    const pad=Math.max(24,W*.08), innerW=W-pad*2, frameSoft=`<rect x="4" y="4" width="${W-8}" height="${H-8}" rx="${radius}" fill="${cardBg}" stroke="${borderStroke}" stroke-width="4"/>`;
    const centered=(key,label,value,y,size,field='',fill='')=>group(key,label,textMarkup(value,W/2,y,size,{anchor:'middle',weight:800,maxWidth:innerW,fill:fill||undefined},settings),{field,cx:W/2,cy:y-size/3});
    const qrValue=data.qrValue||'https://www.akaoratechnologies.in';
    switch(template.family){
      case 'portrait-header': return frameSoft+
        group('title','Header',`<rect x="4" y="4" width="${W-8}" height="${H*.16}" rx="${radius}" fill="${primary}"/><text x="${W/2}" y="${H*.105}" font-family="Arial,Helvetica,sans-serif" font-size="${Math.max(24,W*.075)}" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.title||'PRODUCT LABEL')}</text>`,{field:'title',cx:W/2,cy:H*.08})+
        centered('product','Product',data.product||'Product Name',H*.27,Math.max(29,W*.082),'product')+centered('brand','Brand',data.brand||'AKAORA',H*.34,Math.max(17,W*.045),'brand',primary)+
        group('price','Price',`<rect x="${pad}" y="${H*.39}" width="${innerW}" height="${H*.10}" rx="18" fill="${tertiary}"/><text x="${W/2}" y="${H*.452}" font-family="Arial" font-size="${Math.max(28,W*.08)}" font-weight="850" text-anchor="middle" fill="${primary}">${escapeXml(data.price||'₹499')}</text>`,{field:'price',cx:W/2,cy:H*.44})+
        barcode(pad,H*.56,innerW,H*.17)+centered('sku','SKU',data.sku||'SKU-001',H*.91,Math.max(17,W*.045),'sku');
      case 'portrait-price': return frameSoft+
        group('price','Large price',`<circle cx="${W/2}" cy="${H*.19}" r="${Math.min(W*.31,H*.14)}" fill="${primary}"/><text x="${W/2}" y="${H*.215}" font-family="Arial" font-size="${Math.max(35,W*.11)}" font-weight="900" text-anchor="middle" fill="#fff">${escapeXml(data.price||'₹499')}</text>`,{field:'price',cx:W/2,cy:H*.19})+
        centered('title','Title',data.title||'BEST PRICE',H*.38,Math.max(22,W*.06),'title',secondary)+centered('product','Product',data.product||'Product Name',H*.46,Math.max(29,W*.082),'product')+
        barcode(pad,H*.58,innerW,H*.17)+centered('item','Item',data.item||'ITEM-001',H*.91,Math.max(17,W*.045),'item');
      case 'portrait-dual-code': {const q=Math.min(W*.48,H*.25);return frameSoft+centered('title','Title',data.title||'SCAN & SHOP',H*.10,Math.max(27,W*.075),'title',primary)+centered('product','Product',data.product||'Product Name',H*.18,Math.max(24,W*.067),'product')+barcode(pad,H*.25,innerW,H*.15)+group('portrait-qr','QR Code',qrGraphicMarkup(qrValue,(W-q)/2,H*.52,q,q,settings,{showValue:false,color:settings.barcodeColor||'#111'}),{cx:W/2,cy:H*.52+q/2})+centered('sku','SKU',data.sku||'SKU-001',H*.91,Math.max(18,W*.048),'sku');}
      case 'portrait-boutique': return `<rect x="7" y="7" width="${W-14}" height="${H-14}" rx="${radius}" fill="${cardBg}" stroke="${primary}" stroke-width="4" stroke-dasharray="3 10"/>`+
        centered('title','Title',data.title||'HANDMADE',H*.11,Math.max(30,W*.085),'title',primary)+group('brand','Ribbon',`<path d="M${pad} ${H*.16} H${W-pad} L${W-pad-W*.05} ${H*.24} H${pad+W*.05} Z" fill="${secondary}"/><text x="${W/2}" y="${H*.215}" font-family="Arial" font-size="${Math.max(18,W*.05)}" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.brand||'AKAORA BOUTIQUE')}</text>`,{field:'brand',cx:W/2,cy:H*.20})+
        centered('product','Product',data.product||'Boutique Product',H*.35,Math.max(28,W*.078),'product')+group('details','Details',`${textMarkup(`SIZE: ${data.size||'M'}`,W/2,H*.43,Math.max(17,W*.045),{anchor:'middle',weight:700},settings)}${textMarkup(`COLOR: ${data.color||'BLACK'}`,W/2,H*.48,Math.max(17,W*.045),{anchor:'middle',weight:700},settings)}`,{cx:W/2,cy:H*.455})+barcode(pad,H*.58,innerW,H*.16)+centered('price','Price',data.price||'₹499',H*.91,Math.max(26,W*.072),'price',primary);
      case 'portrait-warehouse': return frameSoft+group('title','Header',`<rect x="4" y="4" width="${W-8}" height="${H*.14}" rx="${radius}" fill="${primary}"/><text x="${W/2}" y="${H*.09}" font-family="Arial" font-size="${Math.max(26,W*.073)}" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.title||'WAREHOUSE')}</text>`,{field:'title',cx:W/2,cy:H*.07})+centered('product','Product',data.product||'Stock Product',H*.23,Math.max(28,W*.078),'product')+group('sku','SKU panel',`<rect x="${pad}" y="${H*.28}" width="${innerW}" height="${H*.09}" rx="12" fill="${tertiary}"/><text x="${W/2}" y="${H*.337}" font-family="Arial" font-size="${Math.max(22,W*.06)}" font-weight="850" text-anchor="middle" fill="${primary}">${escapeXml(data.sku||'SKU-001')}</text>`,{field:'sku',cx:W/2,cy:H*.325})+barcode(pad,H*.44,innerW,H*.18)+centered('batch','Batch',data.batch||'BCH-001',H*.80,Math.max(16,W*.042),'batch')+group('status','Status',`<rect x="${pad}" y="${H*.84}" width="${innerW}" height="${H*.08}" rx="12" fill="${secondary}"/><text x="${W/2}" y="${H*.89}" font-family="Arial" font-size="${Math.max(18,W*.05)}" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.status||'QC PASSED')}</text>`,{field:'status',cx:W/2,cy:H*.88});
      case 'portrait-shipping': {const q=Math.min(W*.32,H*.17);return frameSoft+group('title','Header',`<rect x="4" y="4" width="${W-8}" height="${H*.12}" fill="${primary}"/><text x="${pad}" y="${H*.078}" font-family="Arial" font-size="${Math.max(25,W*.07)}" font-weight="850" fill="#fff">${escapeXml(data.title||'SHIP TO')}</text>`,{field:'title',cx:W/2,cy:H*.06})+centered('brand','Brand',data.brand||'AKAORA LOGISTICS',H*.19,Math.max(18,W*.048),'brand')+centered('description','Address',data.description||'Shipment and delivery details',H*.26,Math.max(15,W*.04),'description')+barcode(pad,H*.34,innerW,H*.16)+group('portrait-qr','Tracking QR',qrGraphicMarkup(qrValue,pad,H*.61,q,q,settings,{showValue:false,color:settings.barcodeColor||'#111'}),{cx:pad+q/2,cy:H*.61+q/2})+group('tracking','Tracking',`${textMarkup(data.sku||'TRACK-001',pad+q+15,H*.68,Math.max(18,W*.048),{weight:850,maxWidth:W-pad*2-q-15},settings)}${textMarkup(data.status||'READY TO SHIP',pad+q+15,H*.76,Math.max(14,W*.038),{weight:750,maxWidth:W-pad*2-q-15,fill:primary},settings)}`,{cx:W*.68,cy:H*.72})+centered('note','Note',data.note||'Handle with care',H*.94,Math.max(14,W*.038),'note');}
      case 'portrait-ticket': return `<rect x="8" y="8" width="${W-16}" height="${H-16}" rx="${radius}" fill="${cardBg}" stroke="${primary}" stroke-width="5"/><circle cx="8" cy="${H*.35}" r="18" fill="${bg}"/><circle cx="${W-8}" cy="${H*.35}" r="18" fill="${bg}"/><line x1="${pad}" y1="${H*.35}" x2="${W-pad}" y2="${H*.35}" stroke="${primary}" stroke-width="3" stroke-dasharray="10 8"/>`+centered('title','Title',data.title||'ADMIT ONE',H*.12,Math.max(31,W*.085),'title',primary)+centered('product','Product',data.product||'Barcode Ticket',H*.23,Math.max(25,W*.07),'product')+centered('price','Price',data.price||'₹499',H*.31,Math.max(30,W*.082),'price',secondary)+barcode(pad,H*.47,innerW,H*.18)+centered('item','Serial',data.item||'TICKET-001',H*.84,Math.max(18,W*.048),'item')+centered('note','Note',data.note||'Valid for one use',H*.93,Math.max(14,W*.038),'note');
      case 'portrait-minimal': return frameSoft+centered('brand','Brand',data.brand||'AKAORA',H*.10,Math.max(17,W*.045),'brand',primary)+centered('title','Title',data.title||'PREMIUM',H*.18,Math.max(34,W*.095),'title')+`<line x1="${W*.34}" y1="${H*.23}" x2="${W*.66}" y2="${H*.23}" stroke="${secondary}" stroke-width="4"/>`+centered('product','Product',data.product||'Minimal Product',H*.35,Math.max(27,W*.075),'product')+centered('description','Description',data.description||'Clean • Simple • Premium',H*.42,Math.max(15,W*.04),'description')+barcode(pad,H*.61,innerW,H*.15)+centered('sku','SKU',data.sku||'SKU-001',H*.89,Math.max(17,W*.045),'sku')+centered('price','Price',data.price||'₹499',H*.95,Math.max(21,W*.058),'price',primary);
      case 'portrait-hangtag': return `<path d="M${W*.18} 8 H${W*.82} L${W-8} ${H*.18} V${H-8} H8 V${H*.18} Z" fill="${cardBg}" stroke="${borderStroke}" stroke-width="4"/><circle cx="${W/2}" cy="${H*.07}" r="${Math.max(12,W*.035)}" fill="${bg}" stroke="${primary}" stroke-width="4"/>`+centered('title','Title',data.title||'NEW ARRIVAL',H*.20,Math.max(29,W*.08),'title',primary)+centered('brand','Brand',data.brand||'AKAORA FASHION',H*.27,Math.max(17,W*.045),'brand')+centered('product','Product',data.product||'Fashion Product',H*.38,Math.max(27,W*.075),'product')+group('details','Details',`${textMarkup(`SIZE ${data.size||'M'}`,W*.28,H*.47,Math.max(16,W*.043),{anchor:'middle',weight:750},settings)}${textMarkup(`COLOR ${data.color||'BLACK'}`,W*.72,H*.47,Math.max(16,W*.043),{anchor:'middle',weight:750},settings)}`,{cx:W/2,cy:H*.46})+group('price','Price',`<rect x="${pad}" y="${H*.52}" width="${innerW}" height="${H*.10}" rx="18" fill="${primary}"/><text x="${W/2}" y="${H*.58}" font-family="Arial" font-size="${Math.max(31,W*.085)}" font-weight="900" text-anchor="middle" fill="#fff">${escapeXml(data.price||'₹499')}</text>`,{field:'price',cx:W/2,cy:H*.57})+barcode(pad,H*.70,innerW,H*.13)+centered('sku','SKU',data.sku||'SKU-001',H*.95,Math.max(16,W*.043),'sku');
      case 'portrait-inventory': default: return frameSoft+group('title','Header',`<rect x="4" y="4" width="${W-8}" height="${H*.14}" rx="${radius}" fill="${primary}"/><text x="${W/2}" y="${H*.09}" font-family="Arial" font-size="${Math.max(27,W*.075)}" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.title||'INVENTORY')}</text>`,{field:'title',cx:W/2,cy:H*.07})+centered('product','Asset',data.product||'Inventory Asset',H*.23,Math.max(28,W*.078),'product')+centered('item','Item',data.item||'ITEM-001',H*.30,Math.max(18,W*.048),'item',primary)+barcode(pad,H*.39,innerW,H*.18)+group('sku','Asset code',`<rect x="${pad}" y="${H*.72}" width="${innerW}" height="${H*.09}" rx="12" fill="${tertiary}"/><text x="${W/2}" y="${H*.775}" font-family="Arial" font-size="${Math.max(21,W*.058)}" font-weight="850" text-anchor="middle" fill="${primary}">${escapeXml(data.sku||'ASSET-001')}</text>`,{field:'sku',cx:W/2,cy:H*.76})+centered('status','Status',data.status||'ACTIVE',H*.89,Math.max(18,W*.048),'status',secondary)+centered('batch','Batch',data.batch||'BCH-001',H*.95,Math.max(14,W*.038),'batch');
    }
  }

  function renderStylishTemplate(template) {
    if(template.orientation==='portrait'||String(template.family||'').startsWith('portrait-')) return renderPortraitTemplate(template);
    const palette = template.palette || {};
    const primary = palette.primary || accent;
    const secondary = palette.secondary || '#ff7a00';
    const tertiary = palette.tertiary || '#f5f5f5';
    const cardBg = palette.background || bg;
    const frameSoft = `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="${radius}" fill="${cardBg}" stroke="${borderStroke}" stroke-width="4"/>`;
    switch (template.family) {
      case 'blank-canvas':
        return `<rect x="4" y="4" width="${W-8}" height="${H-8}" rx="${radius}" fill="${bg}" stroke="${borderStroke}" stroke-width="4"/>`;
      case 'creator':
        return frameSoft +
          group('title', 'Custom title', textMarkup(data.title || 'CUSTOM LABEL', 44, 56, 24, {weight:800,maxWidth:260}, settings), {field:'title', cx:180, cy:48}) +
          group('brand', 'Brand', `<rect x="42" y="76" width="210" height="38" rx="19" fill="${tertiary}"/><text x="147" y="101" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="700" text-anchor="middle" fill="${primary}">${escapeXml(data.brand || 'YOUR BRAND')}</text>`, {field:'brand', cx:147, cy:95}) +
          group('product', 'Product name', textMarkup(data.product || 'Custom Product', 44, 154, 30, {weight:850,maxWidth:340}, settings), {field:'product', cx:200, cy:144}) +
          group('sku', 'SKU', textMarkup(data.sku || 'SKU-001', 44, 194, 20, {weight:700,maxWidth:240}, settings), {field:'sku', cx:160, cy:186}) +
          group('price', 'Price', `<rect x="530" y="34" width="124" height="50" rx="14" fill="${primary}"/><text x="592" y="67" font-family="Arial,Helvetica,sans-serif" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'price', cx:592, cy:58}) +
          barcode(68, 214, W-136, 108) +
          group('note', 'Footer note', textMarkup(data.note || 'Drag the layers to create your own design', W/2, H-20, 16, {anchor:'middle',weight:600,maxWidth:W-120}, settings), {field:'note', cx:W/2, cy:H-24});
      case 'top-band':
        return frameSoft +
          group('product', 'Header band', `<rect x="4" y="4" width="${W-8}" height="92" rx="${radius}" fill="${primary}"/><text x="44" y="58" font-family="Arial,Helvetica,sans-serif" font-size="30" font-weight="850" fill="#fff">${escapeXml(data.product || data.title)}</text>`, {field:'product', cx:W/2, cy:48}) +
          group('price', 'Price badge', `<rect x="532" y="32" width="126" height="42" rx="21" fill="${secondary}"/><text x="595" y="59" font-family="Arial,Helvetica,sans-serif" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'price', cx:595, cy:53}) +
          barcode(66, 126, W-132, 132) +
          group('brand', 'Brand footer', textMarkup(data.brand || 'AKAORA', 44, 304, 20, {weight:700,maxWidth:220}, settings), {field:'brand', cx:150, cy:296}) +
          group('sku', 'SKU footer', textMarkup(data.sku || 'SKU-001', W-42, 304, 20, {anchor:'end',weight:700,maxWidth:200}, settings), {field:'sku', cx:W-150, cy:296});
      case 'split-card':
        return frameSoft +
          group('sku', 'Split panel', `<rect x="4" y="4" width="182" height="${H-8}" rx="${radius}" fill="${primary}"/><text x="94" y="78" font-family="Arial,Helvetica,sans-serif" font-size="23" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.subtitle || 'SKU')}</text><text x="94" y="132" font-family="Arial,Helvetica,sans-serif" font-size="30" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.sku || 'SKU-001')}</text><rect x="36" y="165" width="116" height="38" rx="19" fill="${secondary}"/><text x="94" y="190" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'sku', cx:94, cy:H/2}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 224, 70, 30, {weight:850,maxWidth:430}, settings), {field:'product', cx:420, cy:62}) +
          group('brand', 'Brand', textMarkup(data.brand || 'Brand', 224, 106, 20, {weight:700,maxWidth:260}, settings), {field:'brand', cx:340, cy:98}) +
          barcode(224, 132, W-266, 142);
      case 'badge-pill':
        return frameSoft +
          group('brand', 'Brand pill', `<rect x="34" y="28" width="180" height="42" rx="21" fill="${primary}"/><text x="124" y="55" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.brand || 'AKAORA')}</text>`, {field:'brand', cx:124, cy:49}) +
          group('price', 'Price pill', `<rect x="500" y="28" width="150" height="42" rx="21" fill="${secondary}"/><text x="575" y="55" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'price', cx:575, cy:49}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', W/2, 120, 31, {anchor:'middle',weight:850,maxWidth:W-120}, settings), {field:'product', cx:W/2, cy:112}) +
          barcode(74, 150, W-148, 128);
      case 'neon-border':
        return `<rect x="10" y="10" width="${W-20}" height="${H-20}" rx="${radius}" fill="${cardBg}" stroke="${primary}" stroke-width="6"/><rect x="28" y="28" width="${W-56}" height="${H-56}" rx="${Math.max(0,radius-8)}" fill="none" stroke="${secondary}" stroke-width="3" stroke-dasharray="16 10"/>` +
          group('title', 'Neon title', textMarkup(data.title || 'SCAN LABEL', W/2, 66, 25, {anchor:'middle',weight:800,maxWidth:W-140}, settings), {field:'title', cx:W/2, cy:58}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', W/2, 108, 32, {anchor:'middle',weight:850,maxWidth:W-140}, settings), {field:'product', cx:W/2, cy:98}) +
          barcode(78, 144, W-156, 122) +
          group('note', 'Footer note', textMarkup(data.note || 'Editable neon-style barcode', W/2, H-18, 16, {anchor:'middle',weight:600,maxWidth:W-120}, settings), {field:'note', cx:W/2, cy:H-22});
      case 'corner-tag':
        return frameSoft +
          group('title', 'Corner ribbon', `<path d="M4 4 H250 L175 96 H4 Z" fill="${primary}"/><text x="112" y="56" font-family="Arial,Helvetica,sans-serif" font-size="23" font-weight="800" text-anchor="middle" fill="#fff">${escapeXml(data.title || 'SALE')}</text>`, {field:'title', cx:120, cy:50}) +
          group('price', 'Price box', `<rect x="520" y="24" width="140" height="50" rx="12" fill="${secondary}"/><text x="590" y="57" font-family="Arial,Helvetica,sans-serif" font-size="26" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'price', cx:590, cy:49}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 42, 128, 30, {weight:850,maxWidth:380}, settings), {field:'product', cx:220, cy:120}) +
          group('brand', 'Brand', textMarkup(data.brand || 'Brand', 42, 164, 20, {weight:700,maxWidth:260}, settings), {field:'brand', cx:160, cy:156}) +
          barcode(62, 190, W-124, 118);
      case 'ribbon-strip':
        return frameSoft +
          group('title', 'Ribbon title', `<path d="M78 30 H622 L585 86 H115 Z" fill="${primary}"/><text x="350" y="68" font-family="Arial,Helvetica,sans-serif" font-size="26" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.title || 'SPECIAL')}</text>`, {field:'title', cx:350, cy:56}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', W/2, 124, 30, {anchor:'middle',weight:850,maxWidth:W-140}, settings), {field:'product', cx:W/2, cy:116}) +
          barcode(74, 156, W-148, 124) +
          group('sku', 'SKU', textMarkup(data.sku || 'SKU-001', W/2, 310, 18, {anchor:'middle',weight:700,maxWidth:W-120}, settings), {field:'sku', cx:W/2, cy:302});
      case 'minimal-card':
        return frameSoft +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 38, 76, 32, {weight:850,maxWidth:500}, settings), {field:'product', cx:260, cy:68}) +
          group('brand', 'Brand', textMarkup(data.brand || 'Brand', 38, 106, 18, {weight:700,maxWidth:220}, settings), {field:'brand', cx:140, cy:98}) +
          group('price', 'Price', textMarkup(data.price || '₹499', W-44, 76, 28, {anchor:'end',weight:850,maxWidth:140, fill:primary}, {...settings, text:primary}), {field:'price', cx:580, cy:68}) +
          lineMarkup(38, 126, W-38, 126, settings, {stroke:primary, width:4}) +
          barcode(72, 152, W-144, 118) +
          lineMarkup(38, H-26, W-38, H-26, settings, {stroke:secondary, width:8});
      case 'ticket-edge':
        return frameSoft +
          `<circle cx="4" cy="110" r="18" fill="${bg}"/><circle cx="696" cy="110" r="18" fill="${bg}"/><circle cx="4" cy="290" r="18" fill="${bg}"/><circle cx="696" cy="290" r="18" fill="${bg}"/>` +
          group('title', 'Ticket title', textMarkup(data.title || 'TICKET', 42, 64, 24, {weight:800,maxWidth:220, fill:primary}, {...settings, text:primary}), {field:'title', cx:140, cy:56}) +
          group('price', 'Price', textMarkup(data.price || '₹499', W-42, 66, 32, {anchor:'end',weight:850,maxWidth:180, fill:secondary}, {...settings, text:secondary}), {field:'price', cx:580, cy:58}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 42, 112, 28, {weight:850,maxWidth:420}, settings), {field:'product', cx:240, cy:104}) +
          barcode(72, 148, W-144, 122);
      case 'price-pop':
        return frameSoft +
          group('price', 'Price block', `<rect x="28" y="30" width="182" height="138" rx="22" fill="${primary}"/><text x="119" y="88" font-family="Arial,Helvetica,sans-serif" font-size="22" font-weight="700" text-anchor="middle" fill="#fff">PRICE</text><text x="119" y="132" font-family="Arial,Helvetica,sans-serif" font-size="42" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.price || '₹499')}</text>`, {field:'price', cx:119, cy:99}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 244, 72, 30, {weight:850,maxWidth:390}, settings), {field:'product', cx:430, cy:64}) +
          group('brand', 'Brand', textMarkup(data.brand || 'Brand', 244, 104, 19, {weight:700,maxWidth:220}, settings), {field:'brand', cx:330, cy:96}) +
          barcode(244, 140, W-286, 136);
      case 'warehouse-band':
        return frameSoft +
          group('title', 'Top band', `<rect x="4" y="4" width="${W-8}" height="64" rx="${radius}" fill="${primary}"/><text x="40" y="46" font-family="Arial,Helvetica,sans-serif" font-size="25" font-weight="850" fill="#fff">${escapeXml(data.title || 'STOCK')}</text>`, {field:'title', cx:180, cy:38}) +
          group('sku', 'Location code', `<rect x="510" y="20" width="150" height="34" rx="10" fill="${secondary}"/><text x="585" y="43" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="850" text-anchor="middle" fill="#fff">${escapeXml(data.sku || 'SKU-001')}</text>`, {field:'sku', cx:585, cy:37}) +
          group('product', 'Product', textMarkup(data.product || 'Product Name', 38, 112, 28, {weight:850,maxWidth:420}, settings), {field:'product', cx:240, cy:104}) +
          barcode(72, 142, W-144, 118) +
          group('brand', 'Bottom band', `<rect x="42" y="288" width="616" height="44" rx="14" fill="${tertiary}"/><text x="350" y="316" font-family="Arial,Helvetica,sans-serif" font-size="20" font-weight="800" text-anchor="middle" fill="${primary}">${escapeXml(data.brand || 'Warehouse')}</text>`, {field:'brand', cx:350, cy:310});
      default:
        return frame() + barcode(60, 110, W-120, 170);
    }
  }

  if (template.kind === 'generated') {
    body += renderStylishTemplate(template);
  } else switch (templateId) {
    case 'product-header':
      body += frame();
      body += group('product', 'Product name', `<path d="M4 4 H${W-4} V92 H4 Z" fill="${accent}"/>${textMarkup(data.product || data.title, W/2, 62, 38, {anchor:'middle',fill:'#fff',weight:800,maxWidth:W-70},settings)}`, {field:'product',cx:W/2,cy:48});
      body += barcode(62, 125, W-124, 150);
      break;

    case 'item-number':
      body += frame();
      body += group('subtitle', 'Item caption', textMarkup(data.subtitle, W/2, 55, 25, {anchor:'middle',weight:800,letterSpacing:1,maxWidth:W-80},settings), {field:'subtitle',cx:W/2,cy:50});
      body += group('item', 'Item number', textMarkup(data.item, W/2, 103, 43, {anchor:'middle',weight:850,maxWidth:W-80},settings), {field:'item',cx:W/2,cy:92});
      body += barcode(52, 138, W-104, 142);
      break;

    case 'brand-dashed':
      body += `<rect x="7" y="7" width="${W-14}" height="${H-14}" rx="${radius}" fill="${bg}" stroke="${borderStroke}" stroke-width="4" stroke-dasharray="18 12"/>`;
      body += group('brand', 'Brand name', textMarkup(data.brand, W/2, 75, 35, {anchor:'middle',weight:850,maxWidth:W-80},settings), {field:'brand',cx:W/2,cy:66});
      body += barcode(72, 116, W-144, 160);
      break;

    case 'side-sku':
      body += frame();
      body += group('side-panel', 'Side panel', `<path d="M4 4 H190 V${H-4} H4 Z" fill="${accent}"/>${textMarkup(data.title, 95, 70, 31, {anchor:'middle',fill:'#fff',weight:800,maxWidth:150},settings)}${lineMarkup(45,96,145,96,{...settings,text:'#fff'},{stroke:'#fff',width:3})}${textMarkup(data.sku,95,178,44,{anchor:'middle',fill:'#fff',weight:850,maxWidth:145},settings)}`, {field:'sku',cx:95,cy:H/2});
      body += barcode(230, 70, W-270, 190);
      break;

    case 'description':
      body += frame();
      body += group('title', 'Header title', `<path d="M4 4 H${W-4} V82 H4 Z" fill="${accent}"/>${textMarkup(data.title, W/2, 55, 28, {anchor:'middle',fill:'#fff',weight:800,maxWidth:W-70},settings)}`, {field:'title',cx:W/2,cy:42});
      body += group('details', 'Product details', `${textMarkup(`SIZE: ${data.size}`,38,137,24,{weight:800,maxWidth:250},settings)}${textMarkup(`COLOR: ${data.color}`,38,190,24,{weight:800,maxWidth:260},settings)}${textMarkup(`PRICE: ${data.price}`,38,283,28,{weight:850,maxWidth:260},settings)}`, {cx:150,cy:205});
      body += barcode(330, 122, 320, 145);
      break;

    case 'double-border':
      body += frame();
      if (settings.showBorder) body += `<rect x="18" y="18" width="${W-36}" height="${H-36}" rx="${Math.max(0,radius-4)}" fill="none" stroke="${text}" stroke-width="3"/>`;
      body += group('title', 'Product-code caption', textMarkup(data.title, W/2, 62, 24, {anchor:'middle',weight:800,maxWidth:W-100},settings), {field:'title',cx:W/2,cy:55});
      body += group('sku', 'Product code', textMarkup(data.sku, W/2, 113, 43, {anchor:'middle',weight:850,maxWidth:W-100},settings), {field:'sku',cx:W/2,cy:100});
      body += barcode(65, 145, W-130, 145);
      break;

    case 'store-name':
      body += frame();
      body += group('brand', 'Store name', `${lineMarkup(70,69,210,69,settings,{width:3})}${lineMarkup(W-210,69,W-70,69,settings,{width:3})}${textMarkup(data.brand,W/2,82,36,{anchor:'middle',weight:850,maxWidth:260},settings)}`, {field:'brand',cx:W/2,cy:72});
      body += barcode(70, 120, W-140, 165);
      break;

    case 'round-item':
      body += `<circle cx="${W/2}" cy="${H/2}" r="${W/2-8}" fill="${bg}" stroke="${borderStroke}" stroke-width="4"/>`;
      body += group('subtitle', 'Item caption', textMarkup(data.subtitle,W/2,104,24,{anchor:'middle',weight:800,maxWidth:290},settings), {field:'subtitle',cx:W/2,cy:94});
      body += group('item', 'Item number', textMarkup(data.item,W/2,154,42,{anchor:'middle',weight:850,maxWidth:330},settings), {field:'item',cx:W/2,cy:140});
      body += barcode(92, 197, W-184, 125);
      break;

    case 'price-tag': {
      const path = `M88 8 H${W-10} Q${W-4} 8 ${W-4} 18 V${H-18} Q${W-4} ${H-8} ${W-14} ${H-8} H88 L10 ${H-78} V78 Z`;
      body += `<path d="${path}" fill="${bg}" stroke="${borderStroke}" stroke-width="4"/>`;
      body += `<circle cx="60" cy="${H/2}" r="17" fill="none" stroke="${text}" stroke-width="10"/>`;
      body += lineMarkup(300,42,300,H-42,settings,{width:3,dash:'12 12'});
      body += group('item', 'Item number', `${textMarkup(`${data.subtitle}:`,118,97,21,{weight:700,maxWidth:150},settings)}${textMarkup(data.item,118,145,34,{weight:850,maxWidth:145},settings)}`, {field:'item',cx:190,cy:120});
      body += group('price', 'Price', `${textMarkup('PRICE:',118,230,21,{weight:700},settings)}${textMarkup(data.price,118,285,37,{weight:850,maxWidth:155},settings)}`, {field:'price',cx:190,cy:255});
      body += barcode(340, 75, W-385, 160);
      break;
    }

    case 'property-of':
      body += frame();
      body += group('title', 'Ownership title', `<path d="M4 4 H${W-4} V88 H4 Z" fill="${accent}"/>${textMarkup(data.title,W/2,59,32,{anchor:'middle',fill:'#fff',weight:850,maxWidth:W-70},settings)}`, {field:'title',cx:W/2,cy:44});
      body += barcode(70, 123, W-140, 150);
      break;

    case 'thank-you':
      body += frame();
      body += group('title', 'Thank-you title', `${textMarkup('♥',67,72,28,{anchor:'middle',weight:800},settings)}<path d="M160 34 H540 L510 88 H190 Z" fill="${accent}"/>${textMarkup(data.title,W/2,72,31,{anchor:'middle',fill:'#fff',weight:850,maxWidth:300},settings)}${textMarkup('♥',633,72,28,{anchor:'middle',weight:800},settings)}`, {field:'title',cx:W/2,cy:60});
      body += barcode(72, 125, W-144, 155);
      break;

    case 'handmade':
      body += `<rect x="8" y="8" width="${W-16}" height="${H-16}" rx="${radius}" fill="${bg}" stroke="${borderStroke}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>`;
      body += group('title', 'Handmade title', `${textMarkup('•',190,68,23,{anchor:'middle'},settings)}${textMarkup(data.title,W/2,78,34,{anchor:'middle',weight:850,maxWidth:300},settings)}${textMarkup('•',510,68,23,{anchor:'middle'},settings)}${lineMarkup(110,102,286,102,settings,{width:3})}${lineMarkup(414,102,590,102,settings,{width:3})}${textMarkup('♥',W/2,111,23,{anchor:'middle'},settings)}`, {field:'title',cx:W/2,cy:78});
      body += barcode(85, 145, W-170, 135);
      break;

    case 'origin-side':
      body += frame();
      body += group('origin', 'Country panel', `<path d="M4 4 H190 V${H-4} H4 Z" fill="${accent}"/><path d="M52 87 L95 62 L138 87 L95 112 Z M52 87 V143 L95 168 L138 143 V87 M95 112 V168" fill="none" stroke="#fff" stroke-width="5"/>${textMarkup(String(data.country).split(' ').slice(0,-1).join(' ') || 'MADE IN',95,235,22,{anchor:'middle',fill:'#fff',weight:700,maxWidth:150},settings)}${textMarkup(String(data.country).split(' ').slice(-1)[0] || 'INDIA',95,286,37,{anchor:'middle',fill:'#fff',weight:850,maxWidth:150},settings)}`, {field:'country',cx:95,cy:H/2});
      body += barcode(225, 83, W-265, 183);
      break;

    case 'batch-number':
      body += frame();
      body += group('title', 'Batch caption', textMarkup(data.title,W/2,58,24,{anchor:'middle',weight:800,maxWidth:W-90},settings), {field:'title',cx:W/2,cy:50});
      body += group('batch', 'Batch number', textMarkup(data.batch,W/2,108,38,{anchor:'middle',weight:850,maxWidth:W-90},settings), {field:'batch',cx:W/2,cy:95});
      body += barcode(65, 143, W-130, 145);
      break;

    case 'qc-passed':
      body += `<rect x="7" y="7" width="${W-14}" height="${H-14}" rx="${radius}" fill="${bg}" stroke="${borderStroke}" stroke-width="4" stroke-dasharray="18 12"/>`;
      body += group('status', 'Quality status', textMarkup(data.status,W/2,78,38,{anchor:'middle',weight:850,maxWidth:W-90},settings), {field:'status',cx:W/2,cy:66});
      body += barcode(75, 123, W-150, 155);
      break;

    case 'reorder-code':
      body += frame();
      body += group('title', 'Reorder caption', textMarkup(data.title,W/2,58,24,{anchor:'middle',weight:800,maxWidth:W-90},settings), {field:'title',cx:W/2,cy:50});
      body += group('sku', 'Reorder code', textMarkup(data.sku,W/2,112,41,{anchor:'middle',weight:850,maxWidth:W-90},settings), {field:'sku',cx:W/2,cy:98});
      body += barcode(54, 148, W-108, 140);
      break;

    default:
      body += frame();
      body += barcode(60, 110, W-120, 170);
  }

  const customLayerSource = options.ignoreCustomLayers
    ? []
    : ((options.customLayers && options.customLayers[templateId]) || customLayersFor(templateId));
  customLayerSource.forEach((custom, customIndex) => {
    if (!custom || !custom.id) return;
    if (custom.type === 'text') {
      const baseX = Number(custom.baseX) || W / 2;
      const baseY = Number(custom.baseY) || H / 2;
      const fontSize = Number(custom.fontSize) || 38;
      const fontWeight = Number(custom.fontWeight) || 700;
      const fill = custom.color || settings.text;
      body += group(custom.id, custom.label || `Text box ${customIndex + 1}`,
        textMarkup(custom.text || 'Your text here', baseX, baseY, fontSize, { anchor:'middle', weight:fontWeight, fill, maxWidth:W-70 }, settings),
        { customType:'text', customId:custom.id, cx:baseX, cy:baseY });
    } else if (custom.type === 'image' && custom.data) {
      const baseX = Number(custom.baseX) || W / 2 - 90;
      const baseY = Number(custom.baseY) || H / 2 - 60;
      const width = Math.max(20, Number(custom.width) || 180);
      const height = Math.max(20, Number(custom.height) || 120);
      body += group(custom.id, custom.label || `Image ${customIndex + 1}`,
        `<rect x="${baseX}" y="${baseY}" width="${width}" height="${height}" rx="8" fill="#fff" fill-opacity=".01"/><image href="${escapeXml(custom.data)}" x="${baseX}" y="${baseY}" width="${width}" height="${height}" preserveAspectRatio="none"/>`,
        { customType:'image', customId:custom.id, cx:baseX + width/2, cy:baseY + height/2 });
    } else if (custom.type === 'barcode') {
      const normalizedRecord = recordForDataView(data);
      const mode = normalizeCodeMode(normalizedRecord.codeMode, normalizedRecord.type === 'qr' ? 'qr' : 'barcode');
      const customType = normalizeRecordType(custom.barcodeType || normalizedRecord.type);
      const isQr = customType === 'qr';
      const isQrBound = custom.dataBinding === 'qrValue';
      const isBarcodeBound = custom.dataBinding === 'barcodeValue';
      if (isQrBound && mode === 'barcode') return;
      if (isQrBound && mode === 'qr' && primaryCodeRendered) return;
      if (isBarcodeBound && mode === 'qr') return;
      const baseX = Number(custom.baseX) || 95;
      const baseY = Number(custom.baseY) || 125;
      const width = Math.max(60, Number(custom.width) || 510);
      const height = Math.max(30, Number(custom.height) || 118);
      const boundValue = isQrBound ? (normalizedRecord.qrValue || custom.value || normalizedRecord.value) : (isBarcodeBound ? (normalizedRecord.barcodeValue || custom.value || normalizedRecord.value) : (custom.value || (isQr ? normalizedRecord.qrValue : normalizedRecord.barcodeValue) || normalizedRecord.value));
      body += group(custom.id, custom.label || `${isQr ? 'QR Code' : 'Barcode'} ${customIndex + 1}`,
        barcodeGraphicMarkup(boundValue, customType, baseX, baseY, width, height, settings, { showValue:isQr ? false : custom.showValue, color:custom.color, color2:custom.color2, gradient:custom.gradient }),
        { customType:'barcode', customId:custom.id, cx:baseX + width/2, cy:baseY + height/2 });
    } else if (custom.type === 'shape') {
      const baseX = Number(custom.baseX) || 160;
      const baseY = Number(custom.baseY) || 120;
      const width = Math.max(20, Number(custom.width) || 150);
      const height = Math.max(20, Number(custom.height) || 110);
      body += group(custom.id, custom.label || `Shape ${customIndex + 1}`,
        shapeGraphicMarkup(custom),
        { customType:'shape', customId:custom.id, cx:baseX + width/2, cy:baseY + height/2 });
    } else if (custom.type === 'asset') {
      const baseX = Number(custom.baseX) || 120;
      const baseY = Number(custom.baseY) || 90;
      const width = Math.max(20, Number(custom.width) || 140);
      const height = Math.max(20, Number(custom.height) || 100);
      body += group(custom.id, custom.label || `Asset ${customIndex + 1}`,
        assetGraphicMarkup(custom),
        { customType:'asset', customId:custom.id, cx:baseX + width/2, cy:baseY + height/2 });
    }
  });

  const assets = options.ignoreAssets ? {} : (options.assets || state.assets || {});
  if (assets.showLogo && assets.logoData) {
    body += group('shop-logo', 'Shop logo', `<rect x="${W-122}" y="18" width="96" height="62" rx="8" fill="#fff" fill-opacity=".92"/><image href="${escapeXml(assets.logoData)}" x="${W-116}" y="24" width="84" height="50" preserveAspectRatio="xMidYMid meet" style="filter:grayscale(1) contrast(1.15)"/>`, { cx:W-74, cy:49 });
  }
  if (assets.showThumbnail && assets.thumbnailData) {
    body += group('product-thumbnail', 'Product thumbnail', `<rect x="20" y="${H-112}" width="92" height="92" rx="10" fill="#fff" stroke="${text}" stroke-width="2"/><image href="${escapeXml(assets.thumbnailData)}" x="26" y="${H-106}" width="80" height="80" preserveAspectRatio="xMidYMid slice"/>`, { cx:66, cy:H-66 });
  }
  const footer = options.footerText !== undefined ? options.footerText : ($('#footerTextInput') ? $('#footerTextInput').value : '');
  if (footer) body += group('sheet-footer', 'Footer text', textMarkup(footer, W/2, H-14, 14, { anchor:'middle', weight:600, maxWidth:W-150 }, settings), { cx:W/2, cy:H-18 });
  const externalOrder = options.layerOrder && options.layerOrder[templateId] ? options.layerOrder[templateId] : null;
  const orderedBody = reorderSvgLayerGroups(body, templateId, layers, externalOrder);
  const orderedLayers = orderedLayerInfos(layers, templateId, externalOrder);
  const orientation = (template.orientation || ((Number(settings.labelHeight) || H / 10) > (Number(settings.labelWidth) || W / 10) ? 'portrait' : 'landscape'));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${settings.labelWidth}mm" height="${settings.labelHeight}mm" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" data-orientation="${orientation}" data-label-width="${settings.labelWidth}" data-label-height="${settings.labelHeight}" role="img" aria-label="${escapeXml(template.name)} barcode label">${defs}<rect width="${W}" height="${H}" fill="${bg}"/>${orderedBody}</svg>`;
  return { svg, layers:orderedLayers };
}

function validateBarcode() {
  const data = currentRenderData();
  try {
    if (String(data.type).toLowerCase() === 'qr') {
      state.valid = true;
      $('#statusText').textContent = 'Live preview';
      $('.status-dot').style.background = '';
      $('#validationMessage').classList.remove('invalid');
      $('#validationMessage').textContent = 'QR code ready for links, text, or actions.';
      return;
    }
    encodeBarcode(data.value, data.type);
    state.valid = true;
    $('#statusText').textContent = 'Live preview';
    $('.status-dot').style.background = '';
    $('#validationMessage').classList.remove('invalid');
    $('#validationMessage').textContent = data.type === 'code128' ? 'Code 128 supports letters and numbers.' : `${data.type === 'ean13' ? 'EAN-13' : 'UPC-A'} checksum verified.`;
  } catch (error) {
    state.valid = false;
    $('#statusText').textContent = 'Needs attention';
    $('.status-dot').style.background = 'var(--danger)';
    $('#validationMessage').classList.add('invalid');
    $('#validationMessage').textContent = error.message;
  }
}

function normalizeTemplateThumbnailSvg(svgMarkup, template) {
  const source = String(svgMarkup || '').trim();
  if (!source.startsWith('<svg')) return '';
  const orientation = template?.orientation || (template?.size?.[1] > template?.size?.[0] ? 'portrait' : 'landscape');
  return source.replace(/^<svg\b([^>]*)>/i, (match, attributes) => {
    const clean = attributes
      .replace(/\swidth=("[^"]*"|'[^']*')/gi, '')
      .replace(/\sheight=("[^"]*"|'[^']*')/gi, '')
      .replace(/\spreserveAspectRatio=("[^"]*"|'[^']*')/gi, '');
    return `<svg${clean} width="100%" height="100%" preserveAspectRatio="xMidYMid meet" data-thumbnail-orientation="${orientation}">`;
  });
}

function fallbackTemplateThumbnail(template) {
  const portrait = template?.orientation === 'portrait' || template?.size?.[1] > template?.size?.[0];
  const W = portrait ? 420 : 700;
  const H = portrait ? 700 : 400;
  const primary = template?.palette?.primary || '#0a84ff';
  const secondary = template?.palette?.secondary || '#ff9f0a';
  const bg = template?.palette?.background || '#ffffff';
  const bars = Array.from({ length:24 }, (_, index) => {
    const width = index % 4 === 0 ? 12 : index % 3 === 0 ? 8 : 5;
    const x = (portrait ? 55 : 85) + index * (portrait ? 12 : 20);
    const y = portrait ? 310 : 185;
    const height = portrait ? 190 : 110;
    return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#111827"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><rect width="${W}" height="${H}" rx="22" fill="${bg}"/><rect x="18" y="18" width="${W-36}" height="${portrait ? 90 : 74}" rx="16" fill="${primary}"/><rect x="${portrait ? 54 : 470}" y="${portrait ? 125 : 28}" width="${portrait ? 312 : 180}" height="${portrait ? 82 : 54}" rx="18" fill="${secondary}" opacity=".92"/>${bars}<rect x="${portrait ? 60 : 100}" y="${portrait ? 535 : 325}" width="${portrait ? 300 : 500}" height="18" rx="9" fill="#111827" opacity=".18"/></svg>`;
}

function templateLibraryThumbnail(template) {
  const data = { ...sampleData, title:template.title, subtitle:template.subtitle, note:'Stylish editable barcode template' };
  const settings = {
    accent:template.palette?.primary || '#111111',
    background:template.palette?.background || '#ffffff',
    text:'#111111', radius:16, textScale:100, barcodeScale:100,
    barcodeColor:template.palette?.primary || '#111111',
    barcodeColor2:template.palette?.secondary || '#ff7a00',
    colorfulBarcodes:Boolean(template.kind === 'generated' && template.family !== 'creator'),
    showValue:true, showBorder:true, highContrast:false,
    labelWidth:template.size[0], labelHeight:template.size[1]
  };
  try {
    const result = buildLabelSVG(template.id, data, {
      settings,
      ignoreLayout:true,
      ignoreAssets:true,
      ignoreDeleted:true,
      ignoreCustomLayers:true,
      layerOrder:{},
      fieldVisibility:{},
      footerText:''
    });
    return normalizeTemplateThumbnailSvg(result?.svg, template) || fallbackTemplateThumbnail(template);
  } catch (error) {
    console.warn(`Template thumbnail failed for ${template.id}:`, error);
    return fallbackTemplateThumbnail(template);
  }
}

function renderTemplates() {
  const grid = $('#templateGrid');
  const countBadge = $('#templateCount');
  if (!grid) return;
  if (countBadge) countBadge.textContent = String(templates.length);
  grid.innerHTML = templates.map(template => {
    const thumb = templateLibraryThumbnail(template);
    return `<button class="template-card ${template.id === state.template ? 'active' : ''}" data-orientation="${template.orientation||(template.size[1]>template.size[0]?'portrait':'landscape')}" data-template="${template.id}" aria-label="Use ${escapeHtml(template.name)} template"><div class="template-thumb">${thumb}</div><span class="template-card-copy"><strong>${escapeHtml(template.name)}</strong><small>${escapeHtml(template.hint)}</small></span></button>`;
  }).join('');
  $$('.template-card').forEach(card => card.addEventListener('click', () => selectTemplate(card.dataset.template)));
}

function selectTemplate(templateId) {
  if (templateId === state.template) return;
  state.templateCopy[state.template] = { title:$('#titleInput').value, subtitle:$('#subtitleInput').value };
  state.template = templateId;
  customLayersFor(templateId);
  state.selectedElement = '';
  const template = templateById(templateId);
  const copy = state.templateCopy[templateId] || { title:template.title, subtitle:template.subtitle };
  $('#titleInput').value = copy.title;
  $('#subtitleInput').value = copy.subtitle;
  $('#labelWidth').value = template.size[0];
  $('#labelHeight').value = template.size[1];
  renderTemplates();
  updateDimensions();
  renderPreview();
}


function setDesignDirty(dirty = true) {
  state.isDirty = Boolean(dirty);
  const status = $('#editorUnsavedStatus');
  if (status) {
    status.textContent = state.isDirty ? 'unsaved' : 'saved locally';
    status.classList.toggle('saved', !state.isDirty);
  }
}

function setEditorDesignName(name) {
  state.currentDesignName = String(name || 'Untitled design');
  const target = $('#editorDesignName');
  if (target) target.textContent = state.currentDesignName;
}

function setEditorTool(tool) {
  state.editorTool = tool === 'hand' ? 'hand' : 'select';
  $('#editorSelectToolBtn')?.classList.toggle('active', state.editorTool === 'select');
  $('#editorHandToolBtn')?.classList.toggle('active', state.editorTool === 'hand');
  $('#canvasArea')?.classList.toggle('hand-mode', state.editorTool === 'hand');
}

function renderMyWorksPanel() {
  const list = $('#myWorksList');
  if (!list) return;
  let saved = [];
  try { saved = JSON.parse(localStorage.getItem('akaoraBarcodeDesignsV2') || '[]'); } catch {}
  if (!saved.length) {
    list.innerHTML = '<div class="my-works-empty">No saved works yet.<br />Press Ctrl+S to save this design.</div>';
    return;
  }
  const recent = saved.slice(0, 3);
  list.innerHTML = recent.map(item => {
    const template = templateById(item.template);
    let thumb = '';
    try {
      thumb = buildLabelSVG(item.template || templates[0].id, item.data || sampleData, { settings:item.settings || currentSettings(), ignoreLayout:true, ignoreAssets:true, customLayers:item.customLayers || {}, deletedLayers:item.deletedLayers || {}, footerText:'' }).svg;
    } catch {}
    return `<button class="my-work-item" type="button" data-work-id="${escapeHtml(item.id)}"><span class="work-thumb">${thumb}</span><span><strong>${escapeHtml(item.name || 'Untitled design')}</strong><small>${escapeHtml(template.name)} · ${new Date(item.savedAt || Date.now()).toLocaleDateString()}</small></span></button>`;
  }).join('') + `<button class="my-works-view-all" type="button">View all projects${saved.length > 3 ? ` (${saved.length})` : ''}</button>`;
  $$('[data-work-id]', list).forEach(button => button.addEventListener('click', () => {
    const item = saved.find(entry => entry.id === button.dataset.workId);
    if (item) loadDesignSnapshot(item);
  }));
  $('.my-works-view-all', list)?.addEventListener('click', openSavedDesigns);
}

function loadDesignSnapshot(item) {
  state.template = item.template || templates[0].id;
  state.layout = item.layout || Object.fromEntries(templates.map(template => [template.id, {}]));
  state.templateCopy = item.templateCopy || Object.fromEntries(templates.map(template => [template.id, { title:template.title, subtitle:template.subtitle }]));
  state.records = item.records || [];
  state.assets = item.assets || state.assets;
  state.printOptions = item.printOptions || state.printOptions;
  state.customLayers = item.customLayers || Object.fromEntries(templates.map(template => [template.id, []]));
  state.deletedLayers = item.deletedLayers || Object.fromEntries(templates.map(template => [template.id, []]));
  state.layerOrder = item.layerOrder || Object.fromEntries(templates.map(template => [template.id, []]));
  state.layerNames = item.layerNames || Object.fromEntries(templates.map(template => [template.id, {}]));
  state.lockedLayers = item.lockedLayers || Object.fromEntries(templates.map(template => [template.id, {}]));
  templates.forEach(template => {
    if (!Array.isArray(state.customLayers[template.id])) state.customLayers[template.id] = [];
    if (!Array.isArray(state.deletedLayers[template.id])) state.deletedLayers[template.id] = [];
    if (!Array.isArray(state.layerOrder[template.id])) state.layerOrder[template.id] = [];
    if (!state.layerNames[template.id]) state.layerNames[template.id] = {};
    if (!state.lockedLayers[template.id]) state.lockedLayers[template.id] = {};
  });
  state.currentDesignId = item.id || '';
  state.selectedRecord = state.records.length ? 0 : -1;
  state.selectedElement = '';
  state.selectedElements = [];
  setFormData(item.data || {}, { skipCopy:true });
  applySettings(item.settings || {});
  if(state.template==='custom-canvas'){
    const savedWidth=Number(item.settings?.labelWidth)||70,savedHeight=Number(item.settings?.labelHeight)||40;
    customCanvasTemplate.size=[savedWidth,savedHeight];customCanvasTemplate.viewBox=[Math.round(savedWidth*10),Math.round(savedHeight*10)];customCanvasTemplate.orientation=savedHeight>savedWidth?'portrait':'landscape';
  }
  renderTemplates();
  renderRecords();
  restoreProductWorkspace(item);
  if ($('#labelStyleInput')) $('#labelStyleInput').value = state.template;
  setEditorDesignName(item.name || 'Untitled design');
  setDesignDirty(false);
  showEditor('data');
  showToast('Design loaded');
}

function switchInspectorPanel(name) {
  $$('.inspector-tabs button').forEach(button => button.classList.toggle('active', button.dataset.inspectorPanel === name));
  $$('.inspector-panel').forEach(panel => panel.classList.toggle('active', panel.id === `inspector-${name}`));
}

function renderEditorLayers(layers) {
  state.currentLayers = layers || [];
  const list = $('#editorLayersList');
  if (!list) return;
  if (!state.currentLayers.length) {
    list.innerHTML = '<div class="empty">No editable layers in this template.</div>';
    return;
  }
  list.innerHTML = state.currentLayers.map(layer => {
    const layerState = getLayerState(state.template, layer.key);
    const icon = layer.customType === 'image' || layer.key.includes('image') || layer.key.includes('thumbnail') || layer.key.includes('logo') ? uiIcon('image') : layer.key.includes('barcode') ? uiIcon('barcode') : uiIcon('text');
    return `<div class="editor-layer-row ${state.selectedElement === layer.key ? 'active' : ''}" data-layer-row="${escapeHtml(layer.key)}" data-custom-layer="${Boolean(layer.customType)}"><span class="layer-type">${icon}</span><button class="editor-layer-select" type="button" data-layer-select="${escapeHtml(layer.key)}"><strong>${escapeHtml(layer.label)}</strong><small>${escapeHtml(layer.field || layer.key)}</small></button><button class="editor-layer-eye" type="button" data-layer-eye="${escapeHtml(layer.key)}" title="${layerState.visible ? 'Hide' : 'Show'} layer">${layerState.visible ? ICONS.eye : ICONS.eyeOff}</button></div>`;
  }).join('');
  $$('[data-layer-select]', list).forEach(button => button.addEventListener('click', () => { selectLayer(button.dataset.layerSelect); switchInspectorPanel('props'); }));
  $$('[data-layer-eye]', list).forEach(button => button.addEventListener('click', event => {
    event.stopPropagation();
    const key = button.dataset.layerEye;
    const layer = getLayerState(state.template, key);
    layer.visible = !layer.visible;
    setDesignDirty(true);
    renderPreview();
  }));
}

function syncInspectorFields() {
  const map = {
    inspectorProductInput:'productInput', inspectorBarcodeInput:'valueInput', inspectorTypeInput:'typeInput',
    inspectorSkuInput:'skuInput', inspectorPriceInput:'priceInput', inspectorBrandInput:'brandInput',
    inspectorWidthInput:'labelWidth', inspectorHeightInput:'labelHeight', inspectorBackgroundInput:'backgroundColorInput'
  };
  Object.entries(map).forEach(([proxy, source]) => {
    const proxyEl = $(`#${proxy}`), sourceEl = $(`#${source}`);
    if (proxyEl && sourceEl && document.activeElement !== proxyEl) proxyEl.value = sourceEl.value;
  });
  if ($('#editorCanvasSummary')) $('#editorCanvasSummary').textContent = `${$('#labelWidth')?.value || 70} × ${$('#labelHeight')?.value || 40} mm`;
}

function renderSelectionHandles() {
  const svg = $('#previewMount svg');
  if (!svg || !state.selectedElement || state.editorTool !== 'select') return;
  const selected = $$('g[data-element]', svg).find(group => group.dataset.element === state.selectedElement);
  if (!selected || getLayerState(state.template, state.selectedElement).visible === false) return;
  const screen = selected.getBoundingClientRect();
  if (!screen.width || !screen.height) return;
  const p1 = svgPoint(svg, screen.left, screen.top);
  const p2 = svgPoint(svg, screen.right, screen.bottom);
  const x = Math.min(p1.x, p2.x), y = Math.min(p1.y, p2.y), w = Math.max(1, Math.abs(p2.x - p1.x)), h = Math.max(1, Math.abs(p2.y - p1.y));
  const ns = 'http://www.w3.org/2000/svg';
  const overlay = document.createElementNS(ns, 'g');
  overlay.setAttribute('class', 'selection-overlay');
  const rect = document.createElementNS(ns, 'rect');
  rect.setAttribute('class', 'selection-box');
  rect.setAttribute('x', x); rect.setAttribute('y', y); rect.setAttribute('width', w); rect.setAttribute('height', h);
  overlay.appendChild(rect);
  const points = {
    nw:[x,y], n:[x+w/2,y], ne:[x+w,y], e:[x+w,y+h/2], se:[x+w,y+h], s:[x+w/2,y+h], sw:[x,y+h], w:[x,y+h/2]
  };
  Object.entries(points).forEach(([name,[hx,hy]]) => {
    const handle = document.createElementNS(ns, 'rect');
    handle.setAttribute('class', 'resize-handle');
    handle.setAttribute('data-handle', name);
    handle.setAttribute('x', hx-6); handle.setAttribute('y', hy-6); handle.setAttribute('width', 12); handle.setAttribute('height', 12); handle.setAttribute('rx', 2);
    handle.addEventListener('pointerdown', event => {
      event.preventDefault(); event.stopPropagation();
      const point = svgPoint(svg, event.clientX, event.clientY);
      const layer = getLayerState(state.template, state.selectedElement);
      state.resize = {
        key:state.selectedElement, handle:name, startX:point.x, startY:point.y,
        width:w, height:h, originalX:layer.x, originalY:layer.y,
        originalScaleX:layer.scaleX, originalScaleY:layer.scaleY,
        anchorX:name.includes('w') ? x+w : x,
        anchorY:name.includes('n') ? y+h : y,
        pivotX:Number(layer.x)+groupPivot(key,svg).x,
        pivotY:Number(layer.y)+groupPivot(key,svg).y
      };
    });
    overlay.appendChild(handle);
  });
  svg.appendChild(overlay);
}

function renderPreview() {
  validateBarcode();
  const result = buildLabelSVG(state.template, currentRenderData(), { editor:true });
  $('#previewMount').innerHTML = result.svg;
  $('#selectedTemplateName').textContent = templateById(state.template).name;
  populateLayerSelect(result.layers);
  wireSvgInteraction();
  renderSelectionHandles();
  syncInspectorFields();
}

function populateLayerSelect(layers) {
  const select = $('#layerSelect');
  const unique = layers.filter((layer, index, list) => list.findIndex(item => item.key === layer.key) === index);
  select.innerHTML = `<option value="">Select a layer</option>${unique.map(layer => `<option value="${escapeHtml(layer.key)}" data-field="${escapeHtml(layer.field)}">${escapeHtml(layer.label)}</option>`).join('')}`;
  if (unique.some(layer => layer.key === state.selectedElement)) select.value = state.selectedElement;
  else state.selectedElement = '';
  updateLayerControls(unique.find(layer => layer.key === state.selectedElement));
  renderEditorLayers(unique);
}

function selectLayer(key) {
  state.selectedElement = key || '';
  renderPreview();
}

function updateLayerControls(layerInfo) {
  const enabled = Boolean(layerInfo);
  ['layerXInput','layerYInput','layerScaleInput','layerScaleXInput','layerScaleYInput','layerVisibleInput','resetLayerBtn','centerLayerBtn'].forEach(id => { $(`#${id}`).disabled = !enabled; });
  ['layerXNumber','layerYNumber','layerScaleNumber','layerScaleXNumber','layerScaleYNumber'].forEach(id => { if ($(`#${id}`)) $(`#${id}`).disabled = !enabled; });
  $('#selectedLayerBadge').textContent = enabled ? layerInfo.label : 'None';
  const textRow=$('#selectedTextRow'), barcodeEditor=$('#selectedBarcodeEditor'), shapeEditor=$('#selectedShapeEditor'), assetEditor=$('#selectedAssetEditor');
  const resetEditors=()=>{textRow.classList.add('hidden');barcodeEditor.classList.add('hidden');shapeEditor.classList.add('hidden');assetEditor.classList.add('hidden');$('#selectedTextInput').dataset.field='';$('#selectedTextInput').dataset.customId='';};
  if(!enabled){resetEditors();return;}
  const layer=getLayerState(state.template,layerInfo.key);
  $('#layerXInput').value=layer.x;$('#layerYInput').value=layer.y;$('#layerScaleInput').value=layer.scale;$('#layerScaleXInput').value=layer.scaleX;$('#layerScaleYInput').value=layer.scaleY;$('#layerVisibleInput').checked=layer.visible;
  if($('#layerXNumber'))$('#layerXNumber').value=layer.x;if($('#layerYNumber'))$('#layerYNumber').value=layer.y;if($('#layerScaleNumber'))$('#layerScaleNumber').value=layer.scale;if($('#layerScaleXNumber'))$('#layerScaleXNumber').value=layer.scaleX;if($('#layerScaleYNumber'))$('#layerScaleYNumber').value=layer.scaleY;
  syncLayerOutputs();resetEditors();
  const custom=layerInfo.customId?customLayerById(layerInfo.customId):customLayerById(layerInfo.key);
  const baseText=layerInfo.baseTextStyle||{};
  if(custom?.type==='text'||layerInfo.hasText){
    textRow.classList.remove('hidden');
    const valueLabel=$('#selectedTextValueLabel');
    if(custom?.type==='text'){valueLabel.classList.remove('hidden');$('#selectedTextInput').dataset.customId=custom.id;$('#selectedTextInput').value=custom.text||'';}
    else if(layerInfo.field&&dataFieldIds[layerInfo.field]){valueLabel.classList.remove('hidden');$('#selectedTextInput').dataset.field=layerInfo.field;$('#selectedTextInput').value=$(`#${dataFieldIds[layerInfo.field]}`).value;}
    else valueLabel.classList.add('hidden');
    const family=layer.fontFamily||custom?.fontFamily||baseText.fontFamily||'Arial,Helvetica,sans-serif';
    const fontSelect=$('#selectedFontFamilyInput');
    if(![...fontSelect.options].some(option=>option.value===family)){const option=document.createElement('option');option.value=family;option.textContent=family.split(',')[0].replace(/["']/g,'');fontSelect.append(option);}fontSelect.value=family;
    $('#selectedFontSizeInput').value=Number(layer.fontSize)||Number(custom?.fontSize)||Number(baseText.fontSize)||38;
    $('#selectedFontWeightInput').value=String(Number(layer.fontWeight)||Number(custom?.fontWeight)||Number(baseText.fontWeight)||600);
    $('#selectedFontColorInput').value=layer.fontColor||custom?.color||baseText.color||'#111111';
    $('#selectedLetterSpacingInput').value=Number.isFinite(Number(layer.letterSpacing))?Number(layer.letterSpacing):(Number(baseText.letterSpacing)||0);
    const italic=(layer.fontStyle||baseText.fontStyle)==='italic', underline=(layer.textDecoration||baseText.textDecoration)==='underline', bold=(Number(layer.fontWeight)||Number(baseText.fontWeight)||600)>=700;
    [['selectedTextBoldBtn',bold],['selectedTextItalicBtn',italic],['selectedTextUnderlineBtn',underline]].forEach(([id,on])=>{$(`#${id}`).classList.toggle('active',on);$(`#${id}`).setAttribute('aria-pressed',String(on));});
  } else if(custom?.type==='barcode'){
    barcodeEditor.classList.remove('hidden');$('#selectedBarcodeValueInput').value=custom.value||'';$('#selectedBarcodeTypeInput').value=normalizeRecordType(custom.barcodeType||'code128');$('#selectedBarcodeColorInput').value=custom.color||'#111111';$('#selectedBarcodeColor2Input').value=custom.color2||'#ff7a00';$('#selectedBarcodeGradientInput').checked=Boolean(custom.gradient);$('#selectedBarcodeShowValueInput').checked=custom.showValue!==false;
  } else if(custom?.type==='shape'){
    shapeEditor.classList.remove('hidden');$('#selectedShapeTypeInput').value=custom.shapeType||'rect';$('#selectedShapeFillInput').value=custom.fill||'#0a84ff';$('#selectedShapeStrokeInput').value=custom.stroke||'#111111';$('#selectedShapeStrokeWidthInput').value=Number(custom.strokeWidth)||3;$('#selectedShapeRadiusInput').value=Number(custom.radius)||18;$('#selectedShapeFilledInput').checked=custom.filled!==false;
  } else if(custom?.type==='asset'){
    assetEditor.classList.remove('hidden');$('#selectedAssetTextInput').value=custom.text||'';$('#selectedAssetPrimaryInput').value=custom.primary||'#0a84ff';$('#selectedAssetSecondaryInput').value=custom.secondary||'#111111';
  }
}

function syncLayerOutputs() {
  $('#layerXOutput').textContent = $('#layerXInput').value;
  $('#layerYOutput').textContent = $('#layerYInput').value;
  $('#layerScaleOutput').textContent = `${$('#layerScaleInput').value}%`;
  $('#layerScaleXOutput').textContent = `${$('#layerScaleXInput').value}%`;
  $('#layerScaleYOutput').textContent = `${$('#layerScaleYInput').value}%`;
}

function svgPoint(svg, clientX, clientY) {
  const point = svg.createSVGPoint();
  point.x = clientX;
  point.y = clientY;
  const matrix = svg.getScreenCTM();
  return matrix ? point.matrixTransform(matrix.inverse()) : { x:clientX, y:clientY };
}

function wireSvgInteraction() {
  const svg = $('#previewMount svg');
  if (!svg) return;
  svg.addEventListener('pointerdown', event => {
    const group = event.target.closest('g[data-element]');
    if (state.editorTool === 'hand' || !group || event.button !== 0) return;
    event.preventDefault();
    const key = group.dataset.element;
    if (state.selectedElement !== key) state.selectedElement = key;
    const point = svgPoint(svg, event.clientX, event.clientY);
    const layer = getLayerState(state.template, key);
    state.drag = { key, startX:point.x, startY:point.y, originalX:layer.x, originalY:layer.y };
  });
  svg.addEventListener('click', event => {
    const group = event.target.closest('g[data-element]');
    if (group) selectLayer(group.dataset.element);
  });
  svg.addEventListener('dblclick', event => {
    const group = event.target.closest('g[data-element]');
    if (!group) return;
    state.selectedElement = group.dataset.element;
    renderPreview();
    if (!$('#selectedTextRow').classList.contains('hidden')) {
      $('#selectedTextInput').focus();
      $('#selectedTextInput').select();
    }
  });
}

window.addEventListener('pointermove', event => {
  if (state.resize) {
    const svg = $('#previewMount svg');
    if (!svg) return;
    const point = svgPoint(svg, event.clientX, event.clientY);
    const dx = point.x - state.resize.startX;
    const dy = point.y - state.resize.startY;
    const handle = state.resize.handle;
    const layer = getLayerState(state.template, state.resize.key);
    let factorX = 1, factorY = 1;
    if (handle.includes('e')) factorX = (state.resize.width + dx) / state.resize.width;
    if (handle.includes('w')) factorX = (state.resize.width - dx) / state.resize.width;
    if (handle.includes('s')) factorY = (state.resize.height + dy) / state.resize.height;
    if (handle.includes('n')) factorY = (state.resize.height - dy) / state.resize.height;
    if (handle === 'n' || handle === 's') factorX = 1;
    if (handle === 'e' || handle === 'w') factorY = 1;
    layer.scaleX = Math.max(10, Math.min(500, Math.round(state.resize.originalScaleX * factorX * 1000)/1000));
    layer.scaleY = Math.max(10, Math.min(500, Math.round(state.resize.originalScaleY * factorY * 1000)/1000));
    if (handle.includes('e') || handle.includes('w')) layer.x = state.resize.originalX + (Number.isFinite(state.resize.anchorX) ? (state.resize.anchorX-state.resize.pivotX)*(1-layer.scaleX/state.resize.originalScaleX) : dx/2);
    if (handle.includes('n') || handle.includes('s')) layer.y = state.resize.originalY + (Number.isFinite(state.resize.anchorY) ? (state.resize.anchorY-state.resize.pivotY)*(1-layer.scaleY/state.resize.originalScaleY) : dy/2);
    $('#layerScaleXInput').value = layer.scaleX;
    $('#layerScaleYInput').value = layer.scaleY;
    $('#layerScaleXNumber').value = layer.scaleX;
    $('#layerScaleYNumber').value = layer.scaleY;
    $('#layerXInput').value = Math.max(-350, Math.min(350, layer.x));
    $('#layerYInput').value = Math.max(-250, Math.min(250, layer.y));
    $('#layerXNumber').value = layer.x;
    $('#layerYNumber').value = layer.y;
    syncLayerOutputs();
    setDesignDirty(true);
    renderPreview();
    return;
  }
  if (state.pan) {
    const canvas = $('#canvasArea');
    canvas.scrollLeft = state.pan.scrollLeft - (event.clientX - state.pan.startX);
    canvas.scrollTop = state.pan.scrollTop - (event.clientY - state.pan.startY);
    return;
  }
  if (!state.drag || state.drag.keys) return;
  const svg = $('#previewMount svg');
  if (!svg) return;
  const point = svgPoint(svg, event.clientX, event.clientY);
  const layer = getLayerState(state.template, state.drag.key);
  layer.x = Math.round(state.drag.originalX + point.x - state.drag.startX);
  layer.y = Math.round(state.drag.originalY + point.y - state.drag.startY);
  $('#layerXInput').value = Math.max(-350, Math.min(350, layer.x));
  $('#layerYInput').value = Math.max(-250, Math.min(250, layer.y));
  if ($('#layerXNumber')) $('#layerXNumber').value = layer.x;
  if ($('#layerYNumber')) $('#layerYNumber').value = layer.y;
  syncLayerOutputs();
  setDesignDirty(true);
  renderPreview();
});
window.addEventListener('pointerup', () => { state.drag = null; state.resize = null; state.pan = null; });

function setZoom(next) {
  state.zoom = Math.min(4, Math.max(.25, next));
  $('#labelStage').style.transform = `scale(${state.zoom})`;
  $('#zoomValue').textContent = `${Math.round(state.zoom * 100)}%`;
}

function syncPropertyOutputs() {
  $('#radiusOutput').textContent = $('#radiusInput').value;
  $('#textScaleOutput').textContent = `${$('#textScaleInput').value}%`;
  $('#barcodeScaleOutput').textContent = `${$('#barcodeScaleInput').value}%`;
}

function updateDimensions() {
  const value = `${$('#labelWidth').value} × ${$('#labelHeight').value} mm`;
  $('#labelDimensionsText').textContent = value;
  if ($('#editorCanvasSummary')) $('#editorCanvasSummary').textContent = value;
}

function renderRecords() {
  const list = $('#recordsList');
  if (!state.records.length) {
    list.innerHTML = '<div class="empty">No batch records yet.</div>';
    return;
  }
  list.innerHTML = state.records.map((sourceRecord, index) => {
    const record = recordForDataView(sourceRecord);
    const codeLabel = record.codeMode === 'both' ? `${record.barcodeValue || 'Barcode'} + QR` : (record.codeMode === 'qr' ? (record.qrValue || 'QR Code') : (record.barcodeValue || 'Barcode'));
    return `<button class="record-item ${index === state.selectedRecord ? 'active' : ''}" data-index="${index}"><span class="record-index">${index + 1}</span><span class="record-main"><strong>${escapeHtml(codeLabel)}</strong><small>${escapeHtml(record.product || record.sku || 'Code record')}</small></span><small>${escapeHtml(record.price || '')}</small></button>`;
  }).join('');
  $$('.record-item', list).forEach(item => item.addEventListener('click', () => {
    state.selectedRecord = Number(item.dataset.index);
    ensureDualCodeLayersForRecord(state.records[state.selectedRecord]);
    setFormData(recordToEditorData(state.records[state.selectedRecord]));
    renderRecords();
    renderPreview();
  }));
}

function generateSequence() {
  const prefix = $('#sequencePrefix').value;
  const start = Number($('#sequenceStart').value);
  const count = Math.min(500, Math.max(1, Number($('#sequenceCount').value)));
  const digits = Math.min(12, Math.max(1, Number($('#sequenceDigits').value)));
  const base = getFormData();
  base.type = 'code128';
  state.records = Array.from({ length:count }, (_, index) => {
    const serial = `${prefix}${String(start + index).padStart(digits, '0')}`;
    return { ...base, value:serial, sku:serial, item:serial };
  });
  state.selectedRecord = 0;
  setFormData(state.records[0]);
  renderRecords();
  showToast(`${count} records generated`);
}

function parseCSV(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let index = 0; index < text.length; index++) {
    const char = text[index];
    if (char === '"') {
      if (quoted && text[index + 1] === '"') { cell += '"'; index++; }
      else quoted = !quoted;
    } else if (char === ',' && !quoted) {
      row.push(cell.trim()); cell = '';
    } else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[index + 1] === '\n') index++;
      row.push(cell.trim()); cell = '';
      if (row.some(value => value !== '')) rows.push(row);
      row = [];
    } else cell += char;
  }
  if (cell || row.length) {
    row.push(cell.trim());
    if (row.some(value => value !== '')) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map(header => header.toLowerCase().trim());
  return rows.slice(1).map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] || '']))).filter(record => record.value || record.barcode);
}

async function importCSV(file) {
  try {
    const base = getFormData();
    const parsed = parseCSV(await file.text()).map(row => ({ ...base, ...row, value:row.value || row.barcode || '', item:row.item || row.itemno || base.item, type:row.type || base.type }));
    if (!parsed.length) throw new Error('No usable rows found. Include a value column.');
    state.records = parsed;
    state.selectedRecord = 0;
    setFormData(parsed[0]);
    renderRecords();
    showToast(`${parsed.length} CSV records imported`);
  } catch (error) {
    showToast(error.message, true);
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function safeFilename(value) {
  return String(value || 'barcode-label').trim().replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '') || 'barcode-label';
}

function exportSVG() {
  try {
    if (!state.valid) throw new Error('Correct the barcode value before exporting.');
    const svg = buildLabelSVG(state.template, currentRenderData()).svg;
    downloadBlob(new Blob([svg], { type:'image/svg+xml;charset=utf-8' }), `${safeFilename($('#skuInput').value || templateById(state.template).name)}.svg`);
    showToast('SVG downloaded');
  } catch (error) {
    showToast(error.message, true);
  }
}

function exportPNG() {
  try {
    if (!state.valid) throw new Error('Correct the barcode value before exporting.');
    const settings = currentSettings();
    const svg = buildLabelSVG(state.template, currentRenderData()).svg;
    const blob = new Blob([svg], { type:'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      const dpi = 300;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(600, Math.round(settings.labelWidth / 25.4 * dpi));
      canvas.height = Math.max(300, Math.round(settings.labelHeight / 25.4 * dpi));
      const context = canvas.getContext('2d');
      context.fillStyle = settings.background;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(png => {
        if (png) downloadBlob(png, `${safeFilename($('#skuInput').value || templateById(state.template).name)}.png`);
        URL.revokeObjectURL(url);
        showToast('300 DPI PNG downloaded');
      }, 'image/png');
    };
    image.onerror = () => { URL.revokeObjectURL(url); showToast('PNG export failed.', true); };
    image.src = url;
  } catch (error) {
    showToast(error.message, true);
  }
}

function openPrintSheet() {
  if (!state.valid) { showToast('Correct the barcode before printing.', true); return; }
  const columns = Math.max(1, Number($('#printColumns').value));
  const rows = Math.max(1, Number($('#printRows').value));
  const copies = Math.max(1, Number($('#printCopies').value));
  const capacity = columns * rows;
  const useRecords = $('#fillWithRecords').checked && state.records.length;
  const source = useRecords ? state.records : [getFormData()];
  const naturalCount = source.length * copies;
  const labelCount = $('#fillWithRecords').checked ? Math.max(capacity, naturalCount) : naturalCount;
  const labels = Array.from({ length:labelCount }, (_, index) => source[Math.floor(index / copies) % source.length]);
  const labelWidth = Number($('#labelWidth').value);
  const labelHeight = Number($('#labelHeight').value);
  const gap = Number($('#printGap').value);
  const cutLines = $('#showCutLines').checked;
  const settings = currentSettings();
  const markup = labels.map(record => `<div class="sheet-label">${buildLabelSVG(state.template, record, { settings }).svg}</div>`).join('');
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast('Allow pop-ups to open the print sheet.', true); return; }
  printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Barcode Print Sheet</title><style>@page{size:A4;margin:10mm}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#eceff3}.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 14px;color:#fff;background:#111}.bar button{padding:8px 13px;border:0;border-radius:7px;font-weight:700;cursor:pointer}.sheet{width:190mm;min-height:277mm;margin:14px auto;padding:0;display:grid;grid-template-columns:repeat(${columns},${labelWidth}mm);grid-auto-rows:${labelHeight}mm;align-content:start;justify-content:start;gap:${gap}mm;background:#fff}.sheet-label{width:${labelWidth}mm;height:${labelHeight}mm;overflow:hidden;break-inside:avoid;${cutLines ? 'outline:1px dashed #aab0bb;' : ''}}.sheet-label svg{display:block;width:100%;height:100%}@media print{body{background:#fff}.bar{display:none}.sheet{margin:0}}</style></head><body><div class="bar"><strong>${labels.length} labels</strong><button onclick="window.print()">Print</button><button onclick="window.close()">Close</button></div><main class="sheet">${markup}</main></body></html>`);
  printWindow.document.close();
}

function designSnapshot(name, id = state.currentDesignId || '') {
  return {
    id:id || (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    name,
    savedAt:new Date().toISOString(),
    template:state.template,
    data:getFormData(),
    settings:currentSettings(),
    layout:JSON.parse(JSON.stringify(state.layout)),
    templateCopy:JSON.parse(JSON.stringify(state.templateCopy)),
    records:state.records,
    assets:JSON.parse(JSON.stringify(state.assets)),
    printOptions:JSON.parse(JSON.stringify(state.printOptions)),
    customLayers:JSON.parse(JSON.stringify(state.customLayers)),
    deletedLayers:JSON.parse(JSON.stringify(state.deletedLayers)),
    layerOrder:JSON.parse(JSON.stringify(state.layerOrder)),
    layerNames:JSON.parse(JSON.stringify(state.layerNames)),
    lockedLayers:JSON.parse(JSON.stringify(state.lockedLayers)),
    productData:{
      sheetTitle:$('#sheetTitleInput').value,
      productLines:$('#productLinesInput').value,
      productBarcodeType:$('#productBarcodeType').value,
      productShopName:$('#productShopName').value
    }
  };
}

function readSavedDesigns() {
  try {
    const saved = JSON.parse(localStorage.getItem('akaoraBarcodeDesignsV2') || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch { return []; }
}

function writeSavedDesigns(saved) {
  try {
    localStorage.setItem('akaoraBarcodeDesignsV2', JSON.stringify(saved));
    return true;
  } catch { return false; }
}

function saveDesign() {
  const defaultName = state.currentDesignName !== 'Untitled design' ? state.currentDesignName : `${templateById(state.template).name} – ${$('#skuInput').value || 'Barcode'}`;
  const name = prompt('Design name', defaultName);
  if (!name) return;
  const saved = readSavedDesigns();
  const snapshot = designSnapshot(name);
  const existingIndex = saved.findIndex(item => item.id === snapshot.id);
  if (existingIndex >= 0) saved.splice(existingIndex, 1);
  saved.unshift(snapshot);
  if (writeSavedDesigns(saved.slice(0, 100))) {
    state.currentDesignId = snapshot.id;
    setEditorDesignName(name);
    setDesignDirty(false);
    renderMyWorksPanel();
    showToast('Design saved in this browser');
  } else showToast('Browser storage is unavailable. Export the design instead.', true);
}

function saveAndExitDesigner() {
  const suggestedName = state.currentDesignName !== 'Untitled design'
    ? state.currentDesignName
    : `${templateById(state.template).name} – ${$('#skuInput').value || 'Barcode'}`;
  const saved = readSavedDesigns();
  const snapshot = designSnapshot(suggestedName);
  const existingIndex = saved.findIndex(item => item.id === snapshot.id);
  if (existingIndex >= 0) saved.splice(existingIndex, 1);
  saved.unshift(snapshot);
  const stored = writeSavedDesigns(saved.slice(0, 100));
  if (!stored) showToast('The project could not be stored permanently in this browser, but the editor was closed.', true);
  state.currentDesignId = snapshot.id;
  setEditorDesignName(suggestedName);
  setDesignDirty(false);
  state.selectedElement = '';
  state.selectedElements = [];
  renderMyWorksPanel();
  showDashboard({ instant:true });
  showToast('Design saved and closed');
}

function openSavedDesigns() {
  const saved = readSavedDesigns();
  const list = $('#savedDesignsList');
  if (!saved.length) list.innerHTML = '<div class="empty">No saved designs yet.</div>';
  else list.innerHTML = saved.map(item => `<div class="saved-item"><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(templateById(item.template).name)} • ${new Date(item.savedAt).toLocaleString()}</small></div><div><button data-load="${item.id}">Load</button><button data-delete="${item.id}">Delete</button></div></div>`).join('');
  $$('[data-load]', list).forEach(button => button.addEventListener('click', () => {
    const item = saved.find(entry => entry.id === button.dataset.load);
    if (!item) return;
    state.template = item.template || templates[0].id;
    state.layout = item.layout || Object.fromEntries(templates.map(template => [template.id, {}]));
    state.templateCopy = item.templateCopy || Object.fromEntries(templates.map(template => [template.id, { title:template.title, subtitle:template.subtitle }]));
    state.records = item.records || [];
    state.assets = item.assets || state.assets;
    state.printOptions = item.printOptions || state.printOptions;
    state.customLayers = item.customLayers || Object.fromEntries(templates.map(template => [template.id, []]));
    state.layerOrder = item.layerOrder || Object.fromEntries(templates.map(template => [template.id, []]));
    state.layerNames = item.layerNames || Object.fromEntries(templates.map(template => [template.id, {}]));
    state.lockedLayers = item.lockedLayers || Object.fromEntries(templates.map(template => [template.id, {}]));
    templates.forEach(template => { if (!Array.isArray(state.customLayers[template.id])) state.customLayers[template.id] = []; if (!Array.isArray(state.layerOrder[template.id])) state.layerOrder[template.id]=[]; if(!state.layerNames[template.id])state.layerNames[template.id]={}; if(!state.lockedLayers[template.id])state.lockedLayers[template.id]={}; });
    state.currentDesignId = item.id || '';
    state.selectedRecord = state.records.length ? 0 : -1;
    state.selectedElement = '';
    setFormData(item.data || {}, { skipCopy:true });
    applySettings(item.settings || {});
    renderTemplates();
    renderRecords();
    restoreProductWorkspace(item);
    $('#labelStyleInput').value = state.template;
    setEditorDesignName(item.name || 'Untitled design');
    setDesignDirty(false);
    $('#savedDialog').close();
    showEditor('data');
    showToast('Design loaded');
  }));
  $$('[data-delete]', list).forEach(button => button.addEventListener('click', () => {
    const next = saved.filter(entry => entry.id !== button.dataset.delete);
    writeSavedDesigns(next);
    openSavedDesigns();
  }));
  $('#savedDialog').showModal();
}

function resetDesign() {
  if (!confirm('Start a new barcode design?')) return;
  state.template = templates[0].id;
  state.records = [];
  state.selectedRecord = -1;
  state.selectedElement = '';
  state.layout = Object.fromEntries(templates.map(template => [template.id, {}]));
  state.templateCopy = Object.fromEntries(templates.map(template => [template.id, { title:template.title, subtitle:template.subtitle }]));
  state.customLayers = Object.fromEntries(templates.map(template => [template.id, []]));
  state.deletedLayers = Object.fromEntries(templates.map(template => [template.id, []]));
  state.currentDesignId = '';
  setEditorDesignName('Untitled design');
  setFormData({ title:templates[0].title, subtitle:templates[0].subtitle, brand:'AKAORA STORE', product:'Classic Cotton T-Shirt', item:'ITM-9001', sku:'A12-34B', value:'123456789012', type:'code128', price:'₹799.00', size:'M', color:'Black', batch:'BCH-2026-001', country:'Made in India', status:'QC PASSED', description:'Premium cotton • Regular fit', note:'Thank you for shopping with us' }, { skipCopy:true });
  applySettings({ accent:'#111111', background:'#ffffff', text:'#111111', radius:18, textScale:100, barcodeScale:100, barcodeColor:'#111111', barcodeColor2:'#ff7a00', colorfulBarcodes:false, showValue:true, showBorder:true, highContrast:false, labelWidth:70, labelHeight:40 });
  renderTemplates();
  renderRecords();
  setEditorDesignName('Untitled design');
  setDesignDirty(false);
  showToast('New design ready');
}

function downloadSampleCSV() {
  const csv = 'value,product,item,sku,price,brand,size,color,batch,country,description,note,status,type\nSKU-001,Classic T-Shirt,ITM-001,TSH-001,₹799.00,Akaora Store,M,Black,BCH-001,Made in India,Premium cotton,Thank you,QC PASSED,code128\nSKU-002,Classic T-Shirt,ITM-002,TSH-002,₹799.00,Akaora Store,L,Blue,BCH-001,Made in India,Premium cotton,Thank you,QC PASSED,code128\n';
  downloadBlob(new Blob([csv], { type:'text/csv;charset=utf-8' }), 'barcode-records-sample.csv');
}

let toastTimer;
function showToast(message, error = false) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.style.borderColor = error ? 'var(--danger)' : '';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function updateCurrentLayerFromControls() {
  if (!state.selectedElement) return;
  const layer = getLayerState(state.template, state.selectedElement);
  layer.x = Number($('#layerXInput').value);
  layer.y = Number($('#layerYInput').value);
  layer.scale = Number($('#layerScaleInput').value);
  layer.scaleX = Number($('#layerScaleXInput').value);
  layer.scaleY = Number($('#layerScaleYInput').value);
  layer.visible = $('#layerVisibleInput').checked;
  if ($('#layerXNumber')) $('#layerXNumber').value = layer.x;
  if ($('#layerYNumber')) $('#layerYNumber').value = layer.y;
  if ($('#layerScaleNumber')) $('#layerScaleNumber').value = layer.scale;
  if ($('#layerScaleXNumber')) $('#layerScaleXNumber').value = layer.scaleX;
  if ($('#layerScaleYNumber')) $('#layerScaleYNumber').value = layer.scaleY;
  syncLayerOutputs();
  setDesignDirty(true);
  renderPreview();
}


function switchLeftPanel(name) {
  const tab = $(`.tab[data-panel="${name}"]`);
  if (!tab) return;
  $$('.tab').forEach(item => item.classList.toggle('active', item === tab));
  $$('.panel').forEach(panel => panel.classList.toggle('active', panel.id === `panel-${name}`));
}

function wireEvents() {
  $$('.tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.tab').forEach(item => item.classList.toggle('active', item === tab));
    $$('.panel').forEach(panel => panel.classList.toggle('active', panel.id === `panel-${tab.dataset.panel}`));
  }));

  $$('.inspector-tabs button').forEach(button => button.addEventListener('click', () => switchInspectorPanel(button.dataset.inspectorPanel)));
  $('#editorSelectToolBtn')?.addEventListener('click', () => setEditorTool('select'));
  $('#editorHandToolBtn')?.addEventListener('click', () => setEditorTool('hand'));
  $('#editorTextToolBtn')?.addEventListener('click', () => addCustomTextLayer());
  $('#editorBarcodeToolBtn')?.addEventListener('click', () => {
    setEditorTool('select');
    const barcodeLayer = state.currentLayers.find(layer => layer.key === 'barcode' || layer.field === 'value');
    if (barcodeLayer) { selectLayer(barcodeLayer.key); switchInspectorPanel('props'); }
  });
  $('#editorImageToolBtn')?.addEventListener('click', () => $('#customImageInput')?.click());
  $('#customImageInput')?.addEventListener('change', event => {
    addCustomImageFiles(event.target.files);
    event.target.value = '';
  });
  $('#deleteSelectedLayerBtn')?.addEventListener('click', deleteSelectedLayer);
  $('#doneDesignBtn')?.addEventListener('click', saveAndExitDesigner);
  $('#toggleGridBtn')?.addEventListener('click', () => {
    state.canvasGrid = !state.canvasGrid;
    $('#canvasArea').classList.toggle('grid-enabled', state.canvasGrid);
    $('#toggleGridBtn').classList.toggle('active', state.canvasGrid);
    $('#toggleGridBtn').setAttribute('aria-pressed', String(state.canvasGrid));
    if ($('#inspectorGridToggle')) $('#inspectorGridToggle').checked = state.canvasGrid;
  });
  $('#canvasArea')?.addEventListener('pointerdown', event => {
    if (state.editorTool !== 'hand' || event.button !== 0) return;
    const canvas = $('#canvasArea');
    state.pan = { startX:event.clientX, startY:event.clientY, scrollLeft:canvas.scrollLeft, scrollTop:canvas.scrollTop };
    event.preventDefault();
  });
  $('#refreshMyWorksBtn')?.addEventListener('click', renderMyWorksPanel);
  $('#exportPdfTitleBtn')?.addEventListener('click', exportPDF);
  $('#openFullDetailsBtn')?.addEventListener('click', () => { switchLeftPanel('data'); });
  $('#openBatchPanelBtn')?.addEventListener('click', () => { switchLeftPanel('batch'); });
  $('#fitCanvasBtn')?.addEventListener('click', () => setZoom(1));


  Object.entries(dataFieldIds).forEach(([field, id]) => {
    const eventName = id === 'typeInput' ? 'change' : 'input';
    $(`#${id}`).addEventListener(eventName, () => {
      if (field === 'title' || field === 'subtitle') state.templateCopy[state.template][field] = $(`#${id}`).value;
      if (state.selectedRecord >= 0 && state.records[state.selectedRecord]) {
        const record = state.records[state.selectedRecord];
        record[field] = $(`#${id}`).value;
        if (field === 'value') {
          if (normalizeCodeMode(record.codeMode, record.type === 'qr' ? 'qr' : 'barcode') === 'qr') record.qrValue = $(`#${id}`).value;
          else record.barcodeValue = $(`#${id}`).value;
        }
        if (field === 'type' && $(`#${id}`).value !== 'qr') record.barcodeType = $(`#${id}`).value;
      }
      renderPreview();
    });
  });

  ['accentColorInput','backgroundColorInput','textColorInput','radiusInput','textScaleInput','barcodeScaleInput','barcodeColorInput','barcodeColor2Input'].forEach(id => $(`#${id}`).addEventListener('input', () => { syncPropertyOutputs(); renderPreview(); }));
  ['showValueInput','showBorderInput','highContrastInput','colorfulBarcodeInput'].forEach(id => $(`#${id}`).addEventListener('change', renderPreview));
  ['labelWidth','labelHeight'].forEach(id => $(`#${id}`).addEventListener('input', () => { updateDimensions(); renderPreview(); }));

  $('#layerSelect').addEventListener('change', event => selectLayer(event.target.value));
  ['layerXInput','layerYInput','layerScaleInput','layerScaleXInput','layerScaleYInput'].forEach(id => $(`#${id}`).addEventListener('input', updateCurrentLayerFromControls));
  [['layerXNumber','layerXInput'],['layerYNumber','layerYInput'],['layerScaleNumber','layerScaleInput'],['layerScaleXNumber','layerScaleXInput'],['layerScaleYNumber','layerScaleYInput']].forEach(([numberId, rangeId]) => {
    $(`#${numberId}`)?.addEventListener('input', event => { $(`#${rangeId}`).value = event.target.value; updateCurrentLayerFromControls(); });
  });
  const inspectorBindings = {
    inspectorProductInput:['productInput','input'], inspectorBarcodeInput:['valueInput','input'], inspectorTypeInput:['typeInput','change'],
    inspectorSkuInput:['skuInput','input'], inspectorPriceInput:['priceInput','input'], inspectorBrandInput:['brandInput','input'],
    inspectorWidthInput:['labelWidth','input'], inspectorHeightInput:['labelHeight','input'], inspectorBackgroundInput:['backgroundColorInput','input']
  };
  Object.entries(inspectorBindings).forEach(([proxyId,[sourceId,eventName]]) => {
    $(`#${proxyId}`)?.addEventListener(eventName === 'change' ? 'change' : 'input', event => {
      const source = $(`#${sourceId}`);
      source.value = event.target.value;
      source.dispatchEvent(new Event(eventName, { bubbles:true }));
      setDesignDirty(true);
    });
  });
  $('#inspectorGridToggle')?.addEventListener('change', event => {
    state.canvasGrid = event.target.checked;
    $('#canvasArea').classList.toggle('grid-enabled', state.canvasGrid);
    $('#toggleGridBtn').classList.toggle('active', state.canvasGrid);
    $('#toggleGridBtn').setAttribute('aria-pressed', String(state.canvasGrid));
  });
  $('#inspectorGridSizeInput')?.addEventListener('input', event => {
    state.gridSize = Math.max(8, Math.min(60, Number(event.target.value) || 20));
    $('#canvasArea').style.setProperty('--editor-grid-size', `${state.gridSize}px`);
  });
  $('#layerVisibleInput').addEventListener('change', updateCurrentLayerFromControls);
  $('#selectedTextInput').addEventListener('input', event => {
    const customId = event.target.dataset.customId;
    if (customId) {
      const custom = customLayerById(customId);
      if (!custom || custom.type !== 'text') return;
      custom.text = event.target.value;
      setDesignDirty(true);
      renderPreview();
      return;
    }
    const field = event.target.dataset.field;
    if (!field || !dataFieldIds[field]) return;
    $(`#${dataFieldIds[field]}`).value = event.target.value;
    if (field === 'title' || field === 'subtitle') state.templateCopy[state.template][field] = event.target.value;
    if (state.selectedRecord >= 0 && state.records[state.selectedRecord]) {
      const record = state.records[state.selectedRecord];
      record[field] = event.target.value;
      if (field === 'value') {
        if (normalizeCodeMode(record.codeMode, record.type === 'qr' ? 'qr' : 'barcode') === 'qr') record.qrValue = event.target.value;
        else record.barcodeValue = event.target.value;
      }
    }
    setDesignDirty(true);
    renderPreview();
  });
  $('#resetLayerBtn').addEventListener('click', () => {
    if (!state.selectedElement) return;
    delete state.layout[state.template][state.selectedElement];
    setDesignDirty(true);
    renderPreview();
  });
  $('#centerLayerBtn').addEventListener('click', () => {
    if (!state.selectedElement) return;
    const layer = getLayerState(state.template, state.selectedElement);
    layer.x = 0; layer.y = 0;
    setDesignDirty(true);
    renderPreview();
  });
  $('#resetLayoutBtn').addEventListener('click', () => {
    state.layout[state.template] = {};
    state.selectedElement = '';
    setDesignDirty(true);
    renderPreview();
    showToast('Template layout reset');
  });

  $('#zoomInBtn').addEventListener('click', () => setZoom(state.zoom + .1));
  $('#zoomOutBtn').addEventListener('click', () => setZoom(state.zoom - .1));
  $('#generateSequenceBtn').addEventListener('click', generateSequence);
  $('#clearRecordsBtn').addEventListener('click', () => { state.records = []; state.selectedRecord = -1; renderRecords(); });
  $('#csvInput').addEventListener('change', event => event.target.files[0] && importCSV(event.target.files[0]));
  const drop = $('.file-drop');
  ['dragenter','dragover'].forEach(name => drop.addEventListener(name, event => { event.preventDefault(); drop.classList.add('dragover'); }));
  ['dragleave','drop'].forEach(name => drop.addEventListener(name, event => { event.preventDefault(); drop.classList.remove('dragover'); }));
  drop.addEventListener('drop', event => event.dataTransfer.files[0] && importCSV(event.dataTransfer.files[0]));
  $('#downloadSampleBtn').addEventListener('click', downloadSampleCSV);

  ['downloadSvgBtn','exportSvgSideBtn'].forEach(id => $(`#${id}`).addEventListener('click', exportSVG));
  ['downloadPngBtn','exportPngSideBtn'].forEach(id => $(`#${id}`).addEventListener('click', exportPNG));
  ['printBtn','openPrintBtn'].forEach(id => $(`#${id}`).addEventListener('click', openPrintSheet));
  $('#newDesignBtn').addEventListener('click', resetDesign);
  $('#saveDesignBtn').addEventListener('click', saveDesign);
  $('#savedDesignsBtn').addEventListener('click', openSavedDesigns);
  $('#closeSavedDialogBtn').addEventListener('click', () => $('#savedDialog').close());

  document.addEventListener('input', event => {
    if (event.target.closest('.editor-only') && !event.target.matches('#dashboardSearchInput')) setDesignDirty(true);
  }, true);
  document.addEventListener('change', event => {
    if (event.target.closest('.editor-only')) setDesignDirty(true);
  }, true);

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') { event.preventDefault(); saveDesign(); }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') { event.preventDefault(); openPrintSheet(); }
    if ((event.ctrlKey || event.metaKey) && event.key === '=') { event.preventDefault(); setZoom(state.zoom + .1); }
    if ((event.ctrlKey || event.metaKey) && event.key === '-') { event.preventDefault(); setZoom(state.zoom - .1); }
    if (event.key === 'Delete' && state.selectedElement && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
      deleteSelectedLayer();
    }
    if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(event.key) && state.selectedElement && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      const layer = getLayerState(state.template, state.selectedElement);
      const amount = event.shiftKey ? 10 : 1;
      if (event.key === 'ArrowLeft') layer.x -= amount;
      if (event.key === 'ArrowRight') layer.x += amount;
      if (event.key === 'ArrowUp') layer.y -= amount;
      if (event.key === 'ArrowDown') layer.y += amount;
      setDesignDirty(true);
      renderPreview();
    }
  });
}


/* --- Product workspace, A4 sheet preview, offline Excel import and PDF export --- */

function switchPanel(panelName) {
  $$('.tab').forEach(tab => tab.classList.toggle('active', tab.dataset.panel === panelName));
  $$('.panel').forEach(panel => panel.classList.toggle('active', panel.id === `panel-${panelName}`));
}

function currentProductDefaults() {
  return {
    type: $('#productBarcodeType').value,
    brand: $('#productShopName').value.trim() || 'Akaora Workspace',
    price: $('#defaultPriceInput').value.trim(),
    sku: $('#defaultSkuInput').value.trim(),
    note: $('#footerTextInput').value.trim()
  };
}

function normalizeImportedRecord(row, index = 0) {
  const base = getFormData();
  const defaults = currentProductDefaults();
  const lowered = Object.fromEntries(Object.entries(row || {}).map(([key, value]) => [String(key).trim().toLowerCase(), String(value ?? '').trim()]));
  const pick = (...keys) => {
    for (const key of keys) if (lowered[key] !== undefined && lowered[key] !== '') return lowered[key];
    return '';
  };
  const product = pick('product', 'product name', 'name', 'item name', 'title') || `Product ${index + 1}`;
  const legacyType = normalizeRecordType(pick('type', 'barcode type', 'format') || defaults.type);
  const barcodeValue = pick('barcodevalue','barcode value','barcode_value','barcode','linear code') || (legacyType === 'qr' ? '' : pick('value','code','product code'));
  const qrValue = pick('qrvalue','qr value','qr_value','qr','qr content','qr_content','qr url','qr link') || (legacyType === 'qr' ? pick('value','code','product code') : '');
  const barcodeType = normalizeRecordType(pick('barcodetype','barcode type','barcode_type','linear format') || (legacyType === 'qr' ? defaults.type : legacyType));
  const inferredMode = barcodeValue && qrValue ? 'both' : (qrValue ? 'qr' : 'barcode');
  const codeMode = normalizeCodeMode(pick('codemode','code mode','code_mode','mode','output','display') || inferredMode, inferredMode);
  const sku = pick('sku', 'stock keeping unit') || defaults.sku || barcodeValue || qrValue;
  const brand = pick('brand', 'shop', 'shop name', 'store', 'store name') || defaults.brand;
  return recordForDataView({
    ...base, product, codeMode, barcodeValue, barcodeType, qrValue, sku,
    item: pick('item', 'item no', 'item number') || sku || barcodeValue || qrValue,
    price: pick('price', 'mrp', 'selling price') || defaults.price,
    brand, size: pick('size') || base.size, color: pick('color', 'colour') || base.color,
    batch: pick('batch', 'batch no', 'lot') || base.batch,
    country: pick('country', 'origin') || base.country,
    description: pick('description', 'details') || base.description,
    note: pick('note', 'footer', 'footer text') || defaults.note,
    status: pick('status') || base.status
  });
}

function generatedBarcodeValue(sequenceNumber, type) {
  const prefix = $('#randomPrefixInput').value;
  const suffix = $('#randomSuffixInput').value;
  if (type === 'ean13') return String(sequenceNumber).replace(/\D/g, '').padStart(12, '0').slice(-12);
  if (type === 'upca') return String(sequenceNumber).replace(/\D/g, '').padStart(11, '0').slice(-11);
  return `${prefix}${String(sequenceNumber).padStart(6, '0')}${suffix}`;
}

function parseProductLines(text = $('#productLinesInput').value) {
  const defaults = currentProductDefaults();
  const lines = String(text).split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const selectedLines = $('#bulkModeInput').checked ? lines : lines.slice(0, 1);
  return selectedLines.map((line, index) => {
    const parts = line.split('|').map(part => part.trim());
    const product = parts[0] || `Product ${index + 1}`;
    const fallbackNumber = Number($('#randomStartInput').value || 1) + index;
    const rawValue = parts[1] || ($('#randomModeInput').checked ? generatedBarcodeValue(fallbackNumber, defaults.type) : '');
    const sku = parts[3] || defaults.sku || rawValue;
    return {
      ...getFormData(),
      product,
      value: rawValue,
      price: parts[2] || defaults.price,
      sku,
      item: sku || rawValue,
      brand: parts[4] || defaults.brand,
      type: defaults.type,
      note: defaults.note
    };
  });
}

function recordsToProductLines(records = state.records) {
  return records.map(record => [record.product, record.value, record.price, record.sku, record.brand].map(value => String(value ?? '').trim()).join(' | ')).join('\n');
}

function updateProductCount() {
  const count = Math.max(1, state.records.length || parseProductLines().length || 1);
  $('#productCountBadge').textContent = count;
  $('#randomStatus').textContent = `${count} product${count === 1 ? '' : 's'}`;
}

function applyRecordToEditor(record) {
  if (!record) return;
  state.selectedRecord = Math.max(0, state.selectedRecord);
  ensureDualCodeLayersForRecord(record);
  const editorRecord = recordToEditorData(record);
  setFormData(editorRecord);
  $('#typeInput').value = editorRecord.type || $('#productBarcodeType').value;
  $('#showValueInput').checked = $('#showBarcodeNumberProduct').checked;
  renderPreview();
}

function syncRecordsFromProductInput() {
  const records = parseProductLines();
  state.records = records;
  state.selectedRecord = records.length ? 0 : -1;
  if (records[0]) applyRecordToEditor(records[0]);
  renderRecords();
  updateProductCount();
}

function generateRandomProducts() {
  const count = Math.min(500, Math.max(1, Number($('#randomCountInput').value) || 1));
  const start = Math.max(0, Number($('#randomStartInput').value) || 0);
  const defaults = currentProductDefaults();
  const base = getFormData();
  const records = Array.from({ length: count }, (_, index) => {
    const sequence = start + index;
    const value = generatedBarcodeValue(sequence, defaults.type);
    const skuPrefix = defaults.sku || 'SKU';
    const sku = `${skuPrefix}-${String(sequence).padStart(4, '0')}`;
    return {
      ...base,
      product: `Product ${sequence}`,
      value,
      price: defaults.price,
      sku,
      item: sku,
      brand: defaults.brand,
      type: defaults.type,
      note: defaults.note
    };
  });
  state.records = records;
  state.selectedRecord = 0;
  $('#productLinesInput').value = recordsToProductLines(records);
  applyRecordToEditor(records[0]);
  renderRecords();
  updateProductCount();
  showToast(`${count} barcode products generated`);
}

function csvOrTsvRows(text, delimiter) {
  if (delimiter === ',') return parseCSV(text);
  const lines = String(text).split(/\r?\n/).filter(line => line.trim());
  if (lines.length < 2) return [];
  const headers = lines[0].split(delimiter).map(value => value.trim().toLowerCase());
  return lines.slice(1).map(line => {
    const values = line.split(delimiter).map(value => value.trim());
    return Object.fromEntries(headers.map((header, index) => [header, values[index] || '']));
  });
}

function findZipEnd(bytes) {
  for (let offset = bytes.length - 22; offset >= Math.max(0, bytes.length - 65557); offset--) {
    if (bytes[offset] === 0x50 && bytes[offset + 1] === 0x4b && bytes[offset + 2] === 0x05 && bytes[offset + 3] === 0x06) return offset;
  }
  throw new Error('The Excel file is not a valid XLSX archive.');
}

async function unzipXlsx(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  const end = findZipEnd(bytes);
  const entryCount = view.getUint16(end + 10, true);
  let cursor = view.getUint32(end + 16, true);
  const entries = new Map();
  const decoder = new TextDecoder();
  for (let entryIndex = 0; entryIndex < entryCount; entryIndex++) {
    if (view.getUint32(cursor, true) !== 0x02014b50) throw new Error('The Excel ZIP directory is damaged.');
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const name = decoder.decode(bytes.slice(cursor + 46, cursor + 46 + nameLength));
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    const compressed = bytes.slice(dataStart, dataStart + compressedSize);
    let output;
    if (method === 0) output = compressed;
    else if (method === 8) {
      if (typeof DecompressionStream === 'undefined') throw new Error('Excel import needs a modern Chrome or Edge browser.');
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      output = new Uint8Array(await new Response(stream).arrayBuffer());
    } else throw new Error(`Unsupported XLSX compression method ${method}.`);
    entries.set(name, output);
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

function xmlText(entry) {
  if (!entry) return '';
  return new TextDecoder('utf-8').decode(entry);
}

function columnIndexFromReference(reference) {
  const letters = String(reference).match(/[A-Z]+/i)?.[0]?.toUpperCase() || 'A';
  let value = 0;
  for (const letter of letters) value = value * 26 + letter.charCodeAt(0) - 64;
  return value - 1;
}

async function parseXlsxFile(file) {
  const entries = await unzipXlsx(await file.arrayBuffer());
  const parser = new DOMParser();
  const shared = [];
  const sharedXml = xmlText(entries.get('xl/sharedStrings.xml'));
  if (sharedXml) {
    const doc = parser.parseFromString(sharedXml, 'application/xml');
    for (const si of doc.getElementsByTagName('si')) {
      shared.push([...si.getElementsByTagName('t')].map(node => node.textContent || '').join(''));
    }
  }
  let sheetPath = 'xl/worksheets/sheet1.xml';
  const workbookXml = xmlText(entries.get('xl/workbook.xml'));
  const relsXml = xmlText(entries.get('xl/_rels/workbook.xml.rels'));
  if (workbookXml && relsXml) {
    const workbook = parser.parseFromString(workbookXml, 'application/xml');
    const firstSheet = workbook.getElementsByTagName('sheet')[0];
    const relationId = firstSheet?.getAttribute('r:id') || firstSheet?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
    const rels = parser.parseFromString(relsXml, 'application/xml');
    const relation = [...rels.getElementsByTagName('Relationship')].find(node => node.getAttribute('Id') === relationId);
    const target = relation?.getAttribute('Target');
    if (target) sheetPath = target.startsWith('/') ? target.slice(1) : `xl/${target.replace(/^\.\//, '')}`.replace('xl/xl/', 'xl/');
  }
  const sheetXml = xmlText(entries.get(sheetPath));
  if (!sheetXml) throw new Error('No worksheet was found in the Excel file.');
  const sheet = parser.parseFromString(sheetXml, 'application/xml');
  const rows = [];
  for (const rowNode of sheet.getElementsByTagName('row')) {
    const values = [];
    for (const cell of rowNode.getElementsByTagName('c')) {
      const index = columnIndexFromReference(cell.getAttribute('r'));
      const type = cell.getAttribute('t');
      const valueNode = cell.getElementsByTagName('v')[0];
      let value = valueNode?.textContent || '';
      if (type === 's') value = shared[Number(value)] || '';
      if (type === 'inlineStr') value = [...cell.getElementsByTagName('t')].map(node => node.textContent || '').join('');
      values[index] = value;
    }
    rows.push(values);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map(value => String(value || '').trim().toLowerCase());
  return rows.slice(1).map(values => Object.fromEntries(headers.map((header, index) => [header, values[index] ?? '']))).filter(row => Object.values(row).some(Boolean));
}

async function importProductFile(file) {
  try {
    let rows;
    const name = file.name.toLowerCase();
    if (name.endsWith('.xlsx')) rows = await parseXlsxFile(file);
    else {
      const text = await file.text();
      rows = csvOrTsvRows(text, name.endsWith('.tsv') ? '\t' : ',');
      if (!rows.length && !text.includes(',')) {
        const lines = text.split(/\r?\n/).filter(Boolean);
        rows = lines.map(line => ({ product:line }));
      }
    }
    const records = rows.map((row, index) => normalizeImportedRecord(row, index));
    if (!records.length) throw new Error('No usable product rows were found.');
    records.forEach((record, index) => {
      if (!record.value) record.value = generatedBarcodeValue(Number($('#randomStartInput').value || 1) + index, record.type);
    });
    state.records = records;
    state.selectedRecord = 0;
    $('#productLinesInput').value = recordsToProductLines(records);
    applyRecordToEditor(records[0]);
    renderRecords();
    updateProductCount();
    showToast(`${records.length} products imported`);
  } catch (error) {
    showToast(error.message, true);
  } finally {
    $('#productImportInput').value = '';
  }
}

function readImageAsset(file, kind) {
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('Choose a PNG, JPG, WebP or SVG image.', true); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const dataKey = kind === 'logo' ? 'logoData' : 'thumbnailData';
    const nameKey = kind === 'logo' ? 'logoName' : 'thumbnailName';
    state.assets[dataKey] = String(reader.result || '');
    state.assets[nameKey] = file.name;
    if (kind === 'logo') {
      state.assets.showLogo = true;
      $('#showLogoInput').checked = true;
      $('#logoFileName').textContent = file.name;
    } else {
      state.assets.showThumbnail = true;
      $('#showThumbnailInput').checked = true;
      $('#thumbnailFileName').textContent = file.name;
    }
    renderPreview();
    showToast(`${kind === 'logo' ? 'Logo' : 'Product image'} added`);
  };
  reader.onerror = () => showToast('The selected image could not be read.', true);
  reader.readAsDataURL(file);
}

const printMediaProfiles = {
  a4: { label:'A4 sheet', pageCss:'A4', pageWidth:190, pageMinHeight:277, margin:10, defaultPreset:'24', defaultWidth:62, defaultHeight:32, defaultColumns:3, defaultRows:8, defaultGap:2 },
  a5: { label:'A5 sheet', pageCss:'A5', pageWidth:138, pageMinHeight:200, margin:8, defaultPreset:'12', defaultWidth:62, defaultHeight:32, defaultColumns:2, defaultRows:6, defaultGap:2 },
  thermal58: { label:'Thermal 58 mm', pageCss:'58mm auto', pageWidth:58, pageMinHeight:0, margin:0, defaultPreset:'custom', defaultWidth:58, defaultHeight:40, defaultColumns:1, defaultRows:1, defaultGap:0 },
  thermal88: { label:'Thermal 88 mm', pageCss:'88mm auto', pageWidth:88, pageMinHeight:0, margin:0, defaultPreset:'custom', defaultWidth:88, defaultHeight:40, defaultColumns:1, defaultRows:1, defaultGap:0 },
  custom: { label:'Custom output', pageCss:'A4', pageWidth:190, pageMinHeight:277, margin:10, defaultPreset:'custom', defaultWidth:62, defaultHeight:32, defaultColumns:3, defaultRows:8, defaultGap:2 }
};

function currentPrintMedia() {
  return printMediaProfiles[$('#printMediaInput')?.value] || printMediaProfiles.a4;
}

const printPresets = {
  '12': { columns:3, rows:4, width:62, height:65, gap:2 },
  '18': { columns:3, rows:6, width:62, height:43, gap:2 },
  '24': { columns:3, rows:8, width:62, height:32, gap:2 },
  '30': { columns:3, rows:10, width:62, height:25.8, gap:2 },
  '40': { columns:4, rows:10, width:46, height:25.8, gap:2 }
};

function applyPrintPreset(value = $('#labelsPerPageInput').value) {
  const preset = printPresets[value];
  if (!preset) {
    updatePrintRecommendation();
    return;
  }
  $('#printColumns').value = preset.columns;
  $('#printRows').value = preset.rows;
  $('#labelWidth').value = preset.width;
  $('#labelHeight').value = preset.height;
  $('#printGap').value = preset.gap;
  updateDimensions();
  renderPreview();
  updatePrintRecommendation();
}

function applyPrintMedia(autoPreset = true) {
  const media = currentPrintMedia();
  const presetSelect = $('#labelsPerPageInput');
  const helper = $('#printMediaHelper');
  if (!presetSelect) return;
  if (media === printMediaProfiles.thermal58 || media === printMediaProfiles.thermal88) {
    presetSelect.value = 'custom';
    presetSelect.disabled = true;
    $('#printColumns').value = media.defaultColumns;
    $('#printRows').value = media.defaultRows;
    $('#labelWidth').value = media.defaultWidth;
    $('#labelHeight').value = media.defaultHeight;
    $('#printGap').value = media.defaultGap;
    if (helper) helper.textContent = `${media.label} prints best as a single label roll. Width is set to ${media.defaultWidth} mm automatically, and you can adjust the height.`;
  } else if (media === printMediaProfiles.a5) {
    presetSelect.disabled = false;
    if (autoPreset) presetSelect.value = media.defaultPreset;
    if (presetSelect.value !== 'custom') {
      $('#printColumns').value = media.defaultColumns;
      $('#printRows').value = media.defaultRows;
      $('#labelWidth').value = media.defaultWidth;
      $('#labelHeight').value = media.defaultHeight;
      $('#printGap').value = media.defaultGap;
    }
    if (helper) helper.textContent = 'A5 works well for smaller print sheets. Use fewer labels per page for better spacing.';
  } else if (media === printMediaProfiles.a4) {
    presetSelect.disabled = false;
    if (autoPreset) presetSelect.value = media.defaultPreset;
    if (helper) helper.textContent = 'A4 is ideal for label sheets and multi-column printing.';
    if (autoPreset && presetSelect.value !== 'custom') applyPrintPreset(presetSelect.value);
  } else {
    presetSelect.disabled = false;
    if (helper) helper.textContent = 'Use a custom printer or paper size and fine-tune the layout below.';
  }
  updatePrintRecommendation();
}

function updatePrintRecommendation() {
  const media = currentPrintMedia();
  const width = Math.max(10, Number($('#labelWidth').value) || 0);
  const height = Math.max(10, Number($('#labelHeight').value) || 0);
  const columns = Math.max(1, Number($('#printColumns').value) || 1);
  const rows = Math.max(1, Number($('#printRows').value) || 1);
  const gap = Math.max(0, Number($('#printGap').value) || 0);
  const capacity = columns * rows;
  const titleEl = $('#printRecommendationTitle');
  const textEl = $('#printRecommendationText');
  const metaEl = $('#printRecommendationMeta');
  if (!titleEl || !textEl || !metaEl) return;

  let title = 'Best fit suggestion';
  let text = '';
  let meta = `Current setup: ${width} × ${height} mm • ${columns} column${columns === 1 ? '' : 's'} • ${rows} row${rows === 1 ? '' : 's'} • gap ${gap} mm`;

  if (media === printMediaProfiles.thermal58 || media === printMediaProfiles.thermal88) {
    const limit = media.pageWidth;
    const okWidth = width <= limit;
    title = okWidth ? `${media.label} is a good fit` : `Adjust width for ${media.label}`;
    text = okWidth
      ? `For ${media.label}, a single-column roll layout works best. Your current label is ${width} × ${height} mm and should print cleanly.`
      : `Your current label width is ${width} mm, which is wider than the ${limit} mm printer roll. Reduce the width to ${limit} mm or less for the best result.`;
    meta = `Recommended: 1 column, 1 row, 0 mm gap • Best for continuous roll printing.`;
  } else {
    const printableWidth = media.pageWidth;
    const totalWidth = columns * width + Math.max(0, columns - 1) * gap;
    const fitsWidth = totalWidth <= printableWidth;
    title = fitsWidth ? `${media.label} fits your layout` : `Layout is wider than ${media.label}`;
    text = fitsWidth
      ? `${media.label} can print approximately ${capacity} label${capacity === 1 ? '' : 's'} per page with this setup.`
      : `The current grid needs about ${totalWidth.toFixed(1)} mm of width, which exceeds the usable ${media.pageWidth} mm page width. Reduce the label width, columns, or gap.`;
    meta = `Current output: ${capacity} label${capacity === 1 ? '' : 's'} per ${media.label} page.`;
  }

  titleEl.textContent = title;
  textEl.textContent = text;
  metaEl.textContent = meta;
}

function syncPrintOptions() {
  state.assets.showLogo = $('#showLogoInput').checked;
  state.assets.showThumbnail = $('#showThumbnailInput').checked;
  state.printOptions = {
    price: $('#includePriceInput').checked,
    brand: $('#includeShopInput').checked,
    sku: $('#includeSkuInput').checked
  };
  $('#showValueInput').checked = $('#showBarcodeNumberProduct').checked;
  renderPreview();
}

function sheetRecords() {
  const parsed = parseProductLines();
  if ($('#fillWithRecords').checked && state.records.length) return state.records;
  if ($('#fillWithRecords').checked && parsed.length) return parsed;
  return [getFormData()];
}

function buildSheetPlan() {
  const source = sheetRecords();
  const copiesPerProduct = Math.max(1, Number($('#copiesPerProductInput').value) || 1);
  const totalCopies = Math.max(1, Number($('#printCopies').value) || 1);
  const columns = Math.max(1, Number($('#printColumns').value) || 1);
  const rows = Math.max(1, Number($('#printRows').value) || 1);
  const capacity = columns * rows;
  const expanded = [];
  for (let pass = 0; pass < totalCopies; pass++) {
    for (const record of source) for (let copy = 0; copy < copiesPerProduct; copy++) expanded.push(record);
  }
  if (!expanded.length) expanded.push(getFormData());
  const pages = [];
  for (let index = 0; index < expanded.length; index += capacity) pages.push(expanded.slice(index, index + capacity));
  const media = currentPrintMedia();
  return {
    title: $('#sheetTitleInput').value.trim() || 'Akaora Barcode Sheet',
    records: expanded,
    pages,
    columns,
    rows,
    capacity,
    media,
    labelWidth: Math.max(10, Number($('#labelWidth').value) || 62),
    labelHeight: Math.max(10, Number($('#labelHeight').value) || 32),
    gap: Math.max(0, Number($('#printGap').value) || 0),
    cutLines: $('#showCutLines').checked,
    footer: $('#footerTextInput').value.trim()
  };
}

function svgForSheetRecord(record, plan) {
  const settings = { ...currentSettings(), labelWidth:plan.labelWidth, labelHeight:plan.labelHeight };
  return buildLabelSVG(state.template, record, {
    settings,
    assets:{ ...state.assets },
    fieldVisibility:{ ...state.printOptions },
    footerText:plan.footer
  }).svg;
}

function renderSheetPreview() {
  const plan = buildSheetPlan();
  const page = plan.pages[0] || [];
  const preview = $('#sheetPreview');
  preview.style.gridTemplateColumns = `repeat(${plan.columns}, ${plan.labelWidth}mm)`;
  preview.style.gridAutoRows = `${plan.labelHeight}mm`;
  preview.style.gap = `${plan.gap}mm`;
  preview.innerHTML = page.map(record => `<div class="sheet-label" style="width:${plan.labelWidth}mm;height:${plan.labelHeight}mm;${plan.cutLines ? 'outline:1px dashed #aab0bb;' : ''}">${svgForSheetRecord(record, plan)}</div>`).join('');
  $('#sheetDialogTitle').textContent = plan.title;
  $('#sheetDialogMeta').textContent = `${plan.records.length} label${plan.records.length === 1 ? '' : 's'} • ${plan.pages.length} ${plan.media.label} page${plan.pages.length === 1 ? '' : 's'} • first page preview`;
  return plan;
}

function openSheetPreview() {
  renderSheetPreview();
  $('#sheetDialog').showModal();
}

function openPrintSheet() {
  const plan = buildSheetPlan();
  if (!plan.records.length) { showToast('Add at least one product before printing.', true); return; }
  const pageMarkup = plan.pages.map(page => `<section class="sheet">${page.map(record => `<div class="sheet-label">${svgForSheetRecord(record, plan)}</div>`).join('')}</section>`).join('');
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast('Allow pop-ups to open the print sheet.', true); return; }
  const pageSize = plan.media.pageCss || 'A4';
  const pageMargin = Number(plan.media.margin ?? 10);
  const sheetWidth = Number(plan.media.pageWidth || (plan.columns * plan.labelWidth + Math.max(0, plan.columns - 1) * plan.gap));
  const sheetMinHeight = plan.media.pageMinHeight ? `${plan.media.pageMinHeight}mm` : 'auto';
  printWindow.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(plan.title)}</title><style>@page{size:${pageSize};margin:${pageMargin}mm}*{box-sizing:border-box}body{margin:0;font-family:Arial,sans-serif;background:#e7eaf0}.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:10px;padding:10px 14px;color:#fff;background:#111}.bar button{padding:8px 13px;border:0;border-radius:7px;font-weight:700;cursor:pointer}.sheet{width:${sheetWidth}mm;min-height:${sheetMinHeight};margin:14px auto;padding:0;display:grid;grid-template-columns:repeat(${plan.columns},${plan.labelWidth}mm);grid-auto-rows:${plan.labelHeight}mm;align-content:start;justify-content:start;gap:${plan.gap}mm;background:#fff;page-break-after:always}.sheet:last-child{page-break-after:auto}.sheet-label{width:${plan.labelWidth}mm;height:${plan.labelHeight}mm;overflow:hidden;break-inside:avoid;${plan.cutLines ? 'outline:1px dashed #aab0bb;' : ''}}.sheet-label svg{display:block;width:100%;height:100%}@media print{body{background:#fff}.bar{display:none}.sheet{margin:0}}</style></head><body><div class="bar"><strong>${escapeHtml(plan.title)} • ${plan.records.length} labels • ${escapeHtml(plan.media.label)}</strong><button onclick="window.print()">Print</button><button onclick="window.close()">Close</button></div>${pageMarkup}</body></html>`);
  printWindow.document.close();
}

function loadSvgImage(svg) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svg], { type:'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error('A label image could not be rendered.')); };
    image.src = url;
  });
}

async function renderPdfPageImages(plan) {
  const dpi = 150;
  const pageWidth = Math.round(210 / 25.4 * dpi);
  const pageHeight = Math.round(297 / 25.4 * dpi);
  const margin = Math.round(10 / 25.4 * dpi);
  const labelWidthPx = plan.labelWidth / 25.4 * dpi;
  const labelHeightPx = plan.labelHeight / 25.4 * dpi;
  const gapPx = plan.gap / 25.4 * dpi;
  const cache = new Map();
  const outputs = [];
  for (const page of plan.pages) {
    const canvas = document.createElement('canvas');
    canvas.width = pageWidth;
    canvas.height = pageHeight;
    const context = canvas.getContext('2d');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, pageWidth, pageHeight);
    for (let index = 0; index < page.length; index++) {
      const record = page[index];
      const svg = svgForSheetRecord(record, plan);
      let imagePromise = cache.get(svg);
      if (!imagePromise) { imagePromise = loadSvgImage(svg); cache.set(svg, imagePromise); }
      const image = await imagePromise;
      const column = index % plan.columns;
      const row = Math.floor(index / plan.columns);
      const x = margin + column * (labelWidthPx + gapPx);
      const y = margin + row * (labelHeightPx + gapPx);
      context.drawImage(image, x, y, labelWidthPx, labelHeightPx);
      if (plan.cutLines) {
        context.save();
        context.strokeStyle = '#aab0bb';
        context.lineWidth = 1;
        context.setLineDash([4, 4]);
        context.strokeRect(x, y, labelWidthPx, labelHeightPx);
        context.restore();
      }
    }
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .94));
    if (!blob) throw new Error('The PDF page image could not be created.');
    outputs.push({ bytes:new Uint8Array(await blob.arrayBuffer()), width:pageWidth, height:pageHeight });
  }
  return outputs;
}

function buildPdfFromJpegs(images) {
  const encoder = new TextEncoder();
  const objectCount = 2 + images.length * 3;
  const offsets = new Array(objectCount + 1).fill(0);
  const chunks = [];
  let length = 0;
  const appendBytes = bytes => { chunks.push(bytes); length += bytes.length; };
  const appendText = text => appendBytes(encoder.encode(text));
  appendText('%PDF-1.4\n%AKAORA\n');

  const pageIds = images.map((_, index) => 3 + index * 3);
  const objects = new Map();
  objects.set(1, { text:`<< /Type /Catalog /Pages 2 0 R >>` });
  objects.set(2, { text:`<< /Type /Pages /Count ${images.length} /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] >>` });
  images.forEach((image, index) => {
    const pageId = 3 + index * 3;
    const contentId = pageId + 1;
    const imageId = pageId + 2;
    const content = `q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n`;
    objects.set(pageId, { text:`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>` });
    objects.set(contentId, { stream:encoder.encode(content), dict:`<< /Length ${encoder.encode(content).length} >>` });
    objects.set(imageId, { stream:image.bytes, dict:`<< /Type /XObject /Subtype /Image /Width ${image.width} /Height ${image.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${image.bytes.length} >>` });
  });

  for (let id = 1; id <= objectCount; id++) {
    offsets[id] = length;
    const object = objects.get(id);
    appendText(`${id} 0 obj\n`);
    if (object.stream) {
      appendText(`${object.dict}\nstream\n`);
      appendBytes(object.stream);
      appendText('\nendstream\nendobj\n');
    } else appendText(`${object.text}\nendobj\n`);
  }
  const xrefOffset = length;
  appendText(`xref\n0 ${objectCount + 1}\n0000000000 65535 f \n`);
  for (let id = 1; id <= objectCount; id++) appendText(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
  appendText(`trailer\n<< /Size ${objectCount + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
  return new Blob(chunks, { type:'application/pdf' });
}

async function exportPDF() {
  try {
    const plan = buildSheetPlan();
    showToast('Preparing the PDF…');
    const pageImages = await renderPdfPageImages(plan);
    const pdf = buildPdfFromJpegs(pageImages);
    downloadBlob(pdf, `${safeFilename(plan.title)}.pdf`);
    showToast(`${plan.pages.length}-page PDF downloaded`);
  } catch (error) {
    showToast(error.message || 'PDF export failed.', true);
  }
}

function resetDesign() {
  if (!confirm('Start a new barcode design?')) return;
  state.template = templates[0].id;
  state.records = [];
  state.selectedRecord = -1;
  state.selectedElement = '';
  state.layout = Object.fromEntries(templates.map(template => [template.id, {}]));
  state.templateCopy = Object.fromEntries(templates.map(template => [template.id, { title:template.title, subtitle:template.subtitle }]));
  state.customLayers = Object.fromEntries(templates.map(template => [template.id, []]));
  state.currentDesignId = '';
  setEditorDesignName('Untitled design');
  state.assets = { logoData:'', logoName:'', thumbnailData:'', thumbnailName:'', showLogo:false, showThumbnail:false };
  state.printOptions = { price:true, brand:true, sku:true };
  setFormData({ title:templates[0].title, subtitle:templates[0].subtitle, brand:'AKAORA WORKSPACE', product:'Akaora Workspace', item:'AKA-001', sku:'AKA-001', value:'AKA-000001', type:'code128', price:'₹499', size:'M', color:'Black', batch:'BCH-2026-001', country:'Made in India', status:'QC PASSED', description:'Professional barcode label', note:'Generated by Akaora Barcode Studio' }, { skipCopy:true });
  $('#sheetTitleInput').value = 'Akaora Barcode Sheet';
  $('#productBarcodeType').value = 'code128';
  $('#productShopName').value = 'Akaora Workspace';
  $('#productLinesInput').value = 'Akaora Workspace | AKA-000001 | ₹499 | AKA-001 | Akaora Workspace';
  $('#showLogoInput').checked = false;
  $('#showThumbnailInput').checked = false;
  $('#logoFileName').textContent = 'No logo selected';
  $('#thumbnailFileName').textContent = 'No product image selected';
  $('#includePriceInput').checked = true;
  $('#includeShopInput').checked = true;
  $('#includeSkuInput').checked = true;
  $('#showBarcodeNumberProduct').checked = true;
  applySettings({ accent:'#111111', background:'#ffffff', text:'#111111', radius:18, textScale:100, barcodeScale:100, barcodeColor:'#111111', barcodeColor2:'#ff7a00', colorfulBarcodes:false, showValue:true, showBorder:true, highContrast:false, labelWidth:62, labelHeight:32 });
  applyPrintPreset('24');
  applyPrintMedia(false);
  updatePrintRecommendation();
  syncRecordsFromProductInput();
  renderTemplates();
  setEditorDesignName('Untitled design');
  setDesignDirty(false);
  switchPanel('products');
  showToast('New design ready');
}

function restoreProductWorkspace(snapshot = {}) {
  if (snapshot.assets) state.assets = snapshot.assets;
  if (snapshot.printOptions) state.printOptions = snapshot.printOptions;
  const product = snapshot.productData || {};
  if (product.sheetTitle) $('#sheetTitleInput').value = product.sheetTitle;
  if (product.productLines) $('#productLinesInput').value = product.productLines;
  if (product.productBarcodeType) $('#productBarcodeType').value = product.productBarcodeType;
  if (product.productShopName) $('#productShopName').value = product.productShopName;
  $('#showLogoInput').checked = Boolean(state.assets.showLogo);
  $('#showThumbnailInput').checked = Boolean(state.assets.showThumbnail);
  $('#logoFileName').textContent = state.assets.logoName || 'No logo selected';
  $('#thumbnailFileName').textContent = state.assets.thumbnailName || 'No product image selected';
  $('#includePriceInput').checked = state.printOptions.price !== false;
  $('#includeShopInput').checked = state.printOptions.brand !== false;
  $('#includeSkuInput').checked = state.printOptions.sku !== false;
  updateProductCount();
  renderPreview();
}

function initProductWorkspace() {
  const styleSelect = $('#labelStyleInput');
  styleSelect.innerHTML = templates.map(template => `<option value="${escapeHtml(template.id)}">${escapeHtml(template.name)}</option>`).join('');
  styleSelect.value = state.template;
  applyPrintPreset($('#labelsPerPageInput').value);
  syncRecordsFromProductInput();

  let inputTimer;
  $('#productLinesInput').addEventListener('input', () => {
    clearTimeout(inputTimer);
    inputTimer = setTimeout(syncRecordsFromProductInput, 180);
  });
  ['productBarcodeType','productShopName','defaultPriceInput','defaultSkuInput','footerTextInput'].forEach(id => {
    const eventName = id === 'productBarcodeType' ? 'change' : 'input';
    $(`#${id}`).addEventListener(eventName, () => {
      if (id === 'productBarcodeType') $('#typeInput').value = $('#productBarcodeType').value;
      if (id === 'productShopName') $('#brandInput').value = $('#productShopName').value;
      if (id === 'footerTextInput') $('#noteInput').value = $('#footerTextInput').value;
      syncRecordsFromProductInput();
    });
  });
  $('#bulkModeInput').addEventListener('change', syncRecordsFromProductInput);
  $('#randomModeInput').addEventListener('change', () => {
    state.productMode.random = $('#randomModeInput').checked;
    $('#randomStatus').textContent = state.productMode.random ? 'Random mode on' : `${state.records.length || 1} product${state.records.length === 1 ? '' : 's'}`;
    requestAnimationFrame(() => {
      document.body.scrollTop = 0;
      document.documentElement.scrollTop = 0;
      window.dispatchEvent(new Event('resize'));
      renderPreview();
    });
  });
  $('#generateRandomBtn').addEventListener('click', generateRandomProducts);
  $('#copyProductDataBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText($('#productLinesInput').value);
      showToast('Product data copied');
    } catch {
      $('#productLinesInput').focus();
      $('#productLinesInput').select();
      document.execCommand('copy');
      showToast('Product data copied');
    }
  });
  $('#productImportInput').addEventListener('change', event => { if(event.target.files[0]) importProductFile(event.target.files[0]).then?.(()=>{if($('#dataViewDialog')?.open){dataViewDraft=state.records.map(recordForDataView);renderDataViewTable();}}); });
  $('#labelStyleInput').addEventListener('change', event => {
    selectTemplate(event.target.value);
    applyPrintPreset($('#labelsPerPageInput').value);
  });
  $('#labelsPerPageInput').addEventListener('change', event => applyPrintPreset(event.target.value));
  $('#printMediaInput').addEventListener('change', () => applyPrintMedia(true));
  $('#logoInput').addEventListener('change', event => readImageAsset(event.target.files[0], 'logo'));
  $('#thumbnailInput').addEventListener('change', event => readImageAsset(event.target.files[0], 'thumbnail'));
  ['showLogoInput','showThumbnailInput','includePriceInput','includeShopInput','includeSkuInput','showBarcodeNumberProduct'].forEach(id => $(`#${id}`).addEventListener('change', syncPrintOptions));
  $('#previewSheetBtn').addEventListener('click', openSheetPreview);
  $('#exportPdfBtn').addEventListener('click', exportPDF);
  $('#closeSheetDialogBtn').addEventListener('click', () => $('#sheetDialog').close());
  $('#sheetPrintBtn').addEventListener('click', openPrintSheet);
  $('#sheetPdfBtn').addEventListener('click', exportPDF);
  $('#sheetDialog').addEventListener('click', event => { if (event.target === $('#sheetDialog')) $('#sheetDialog').close(); });
  $('#showValueInput').addEventListener('change', () => { $('#showBarcodeNumberProduct').checked = $('#showValueInput').checked; });
  ['printColumns','printRows','printGap','labelWidth','labelHeight','copiesPerProductInput','printCopies','showCutLines','fillWithRecords'].forEach(id => {
    const element = $(`#${id}`);
    const eventName = element.type === 'checkbox' || element.tagName === 'SELECT' ? 'change' : 'input';
    element.addEventListener(eventName, () => {
      updatePrintRecommendation();
      if ($('#sheetDialog').open) renderSheetPreview();
    });
  });
}


function setApplicationTheme(theme, options = {}) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = normalized;
  const button = $('#themeToggleBtn');
  const label = $('#themeToggleLabel');
  const icon = button?.querySelector('.theme-toggle-icon');
  const nextTheme = normalized === 'dark' ? 'light' : 'dark';
  if (button) {
    button.setAttribute('aria-pressed', String(normalized === 'dark'));
    button.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    button.title = `Switch to ${nextTheme} mode`;
  }
  if (label) label.textContent = normalized === 'dark' ? 'Light' : 'Dark';
  if (icon) icon.innerHTML = uiIcon(normalized === 'dark' ? 'sun' : 'moon');
  const dashboardThemeButton = $('#dashboardThemeToggle');
  const dashboardThemeIcon = $('#dashboardThemeIcon');
  if (dashboardThemeButton) {
    dashboardThemeButton.setAttribute('aria-label', `Switch to ${nextTheme} mode`);
    dashboardThemeButton.title = `Switch to ${nextTheme} mode`;
  }
  if (dashboardThemeIcon) dashboardThemeIcon.innerHTML = uiIcon(normalized === 'dark' ? 'sun' : 'moon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.content = normalized === 'dark' ? '#0b1428' : '#eaf0f8';
  if (options.persist !== false) {
    try { localStorage.setItem('akaoraBarcodeTheme', normalized); } catch {}
  }
}

function initApplicationTheme() {
  let savedTheme = '';
  try { savedTheme = localStorage.getItem('akaoraBarcodeTheme') || ''; } catch {}
  const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');
  setApplicationTheme(savedTheme || (systemQuery.matches ? 'dark' : 'light'), { persist:false });
  $('#themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setApplicationTheme(current === 'dark' ? 'light' : 'dark');
  });
  systemQuery.addEventListener?.('change', event => {
    let hasSavedTheme = false;
    try { hasSavedTheme = Boolean(localStorage.getItem('akaoraBarcodeTheme')); } catch {}
    if (!hasSavedTheme) setApplicationTheme(event.matches ? 'dark' : 'light', { persist:false });
  });
}


/* --- Responsive dashboard and template browser --- */
const dashboardTemplateMeta = {
  'product-header': { category:'retail', popularity:100 },
  'item-number': { category:'inventory', popularity:88 },
  'brand-dashed': { category:'retail', popularity:82 },
  'side-sku': { category:'warehouse', popularity:94 },
  'description': { category:'boutique', popularity:91 },
  'double-border': { category:'inventory', popularity:86 },
  'store-name': { category:'retail', popularity:96 },
  'round-item': { category:'boutique', popularity:78 },
  'price-tag': { category:'retail', popularity:99 },
  'property-of': { category:'warehouse', popularity:73 },
  'thank-you': { category:'boutique', popularity:84 },
  'handmade': { category:'boutique', popularity:89 },
  'origin-side': { category:'logistics', popularity:77 },
  'batch-number': { category:'warehouse', popularity:92 },
  'qc-passed': { category:'warehouse', popularity:81 },
  'reorder-code': { category:'inventory', popularity:87 }
};

const generatedCategoryByFamily = {
  creator:'retail', 'top-band':'retail', 'split-card':'inventory', 'badge-pill':'boutique',
  'neon-border':'boutique', 'corner-tag':'retail', 'ribbon-strip':'boutique', 'minimal-card':'retail',
  'ticket-edge':'logistics', 'price-pop':'retail', 'warehouse-band':'warehouse'
};
dashboardTemplateMeta['creator-blank'] = { category:'retail', popularity:110 };
dashboardTemplateMeta['custom-canvas'] = { category:'retail', popularity:130 };
stylishTemplates.forEach((template, index) => {
  dashboardTemplateMeta[template.id] = {
    category:generatedCategoryByFamily[template.family] || 'retail',
    popularity:70 + ((stylishTemplates.length - index) % 28)
  };
});
const portraitCategoryByFamily={
  'portrait-header':'retail','portrait-price':'retail','portrait-dual-code':'retail','portrait-boutique':'boutique','portrait-warehouse':'warehouse','portrait-shipping':'logistics','portrait-ticket':'logistics','portrait-minimal':'retail','portrait-hangtag':'boutique','portrait-inventory':'inventory'
};
portraitTemplates.forEach((template,index)=>{dashboardTemplateMeta[template.id]={category:portraitCategoryByFamily[template.family]||'retail',popularity:96-(index%24)};});

const dashboardState = { query:'', category:'all', orientation:'all', sort:'popular', view:'grid' };

function dashboardCategoryLabel(category) {
  return ({ retail:'Retail', inventory:'Inventory', warehouse:'Warehouse', boutique:'Boutique', logistics:'Logistics' })[category] || 'General';
}

function readRecentTemplates() {
  try {
    const value = JSON.parse(localStorage.getItem('akaoraRecentTemplates') || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

function rememberRecentTemplate(templateId) {
  const recent = readRecentTemplates().filter(id => id !== templateId);
  recent.unshift(templateId);
  try { localStorage.setItem('akaoraRecentTemplates', JSON.stringify(recent.slice(0, 16))); } catch {}
}

function showDashboard(options = {}) {
  document.body.classList.add('dashboard-active');
  document.body.classList.remove('editor-active');
  renderDashboardTemplates();
  if (options.scrollTemplates) requestAnimationFrame(() => $('#dashboardTemplates')?.scrollIntoView({ behavior:'smooth', block:'start' }));
  else window.scrollTo({ top:0, behavior:options.instant ? 'auto' : 'smooth' });
}

function showEditor(panelName = 'products') {
  setMobilePane('canvas');
  document.body.classList.remove('dashboard-active');
  document.body.classList.add('editor-active');
  switchPanel(panelName);
  requestAnimationFrame(() => {
    renderPreview();
    updateDimensions();
  });
  window.scrollTo(0, 0);
}

function launchDashboardTemplate(templateId) {
  rememberRecentTemplate(templateId);
  if (templateId !== state.template) selectTemplate(templateId);
  $('#labelStyleInput').value = templateId;
  showEditor('data');
}

function renderDashboardCategoryCounts() {
  const counts = { all:templates.length, retail:0, inventory:0, warehouse:0, boutique:0, logistics:0 };
  templates.forEach(template => { const category = dashboardTemplateMeta[template.id]?.category; if (category) counts[category] += 1; });
  Object.entries(counts).forEach(([category, count]) => {
    const id = `categoryCount${category === 'all' ? 'All' : category[0].toUpperCase() + category.slice(1)}`;
    const element = $(`#${id}`);
    if (element) element.textContent = count;
  });
}

function dashboardTemplateThumbnail(template) {
  const data = { ...sampleData, title:template.title, subtitle:template.subtitle, brand:'AKAORA', product:'PRODUCT LABEL', price:'₹499', sku:'AKA-001' };
  const settings = {
    accent:template.palette?.primary || '#111111',
    background:template.palette?.background || '#ffffff',
    text:'#111111', radius:14, textScale:100, barcodeScale:100,
    barcodeColor:template.palette?.primary || '#111111',
    barcodeColor2:template.palette?.secondary || '#ff7a00',
    colorfulBarcodes:Boolean(template.kind === 'generated' && template.family !== 'creator'),
    showValue:true, showBorder:true, highContrast:false,
    labelWidth:template.size[0], labelHeight:template.size[1]
  };
  return buildLabelSVG(template.id, data, { settings, ignoreLayout:true, ignoreAssets:true, ignoreDeleted:true, fieldVisibility:{}, footerText:'' }).svg;
}

function renderDashboardTemplates() {
  const grid = $('#dashboardTemplateGrid');
  if (!grid) return;
  const query = dashboardState.query.trim().toLowerCase();
  const recent = readRecentTemplates();
  let result = templates.filter(template => {
    const meta = dashboardTemplateMeta[template.id] || { category:'retail' };
    const categoryMatch = dashboardState.category === 'all' || meta.category === dashboardState.category;
    const orientation = template.orientation || (template.size?.[1] > template.size?.[0] ? 'portrait' : (template.size?.[0] > template.size?.[1] ? 'landscape' : 'square'));
    const orientationMatch = dashboardState.orientation === 'all' || orientation === dashboardState.orientation;
    const queryMatch = !query || `${template.name} ${template.hint} ${meta.category} ${orientation}`.toLowerCase().includes(query);
    return categoryMatch && orientationMatch && queryMatch;
  });

  if (dashboardState.sort === 'az') result.sort((a,b) => a.name.localeCompare(b.name));
  else if (dashboardState.sort === 'recent') result.sort((a,b) => {
    const ai = recent.indexOf(a.id), bi = recent.indexOf(b.id);
    const ar = ai === -1 ? 999 + templates.indexOf(a) : ai;
    const br = bi === -1 ? 999 + templates.indexOf(b) : bi;
    return ar - br;
  });
  else result.sort((a,b) => (dashboardTemplateMeta[b.id]?.popularity || 0) - (dashboardTemplateMeta[a.id]?.popularity || 0));

  grid.classList.toggle('list-view', dashboardState.view === 'list');
  grid.innerHTML = result.map(template => {
    const category = dashboardTemplateMeta[template.id]?.category || 'retail';
    return `<button class="dashboard-template-card" data-orientation="${template.orientation||(template.size[1]>template.size[0]?'portrait':'landscape')}" type="button" data-dashboard-template="${escapeHtml(template.id)}" aria-label="Open ${escapeHtml(template.name)} template">
      <span class="dashboard-template-thumb"><span class="dashboard-template-category">${escapeHtml(dashboardCategoryLabel(category))}</span>${dashboardTemplateThumbnail(template)}</span>
      <span class="dashboard-template-info"><span><strong>${escapeHtml(template.name)}</strong><small>${escapeHtml(template.hint)}</small></span><span class="template-open-icon">${uiIcon('arrow')}</span></span>
    </button>`;
  }).join('');

  $$('[data-dashboard-template]', grid).forEach(card => card.addEventListener('click', () => launchDashboardTemplate(card.dataset.dashboardTemplate)));
  $('#dashboardTemplateResultCount').textContent = result.length;
  const selectedCategory = dashboardState.category === 'all' ? 'all categories' : dashboardCategoryLabel(dashboardState.category).toLowerCase();
  const selectedOrientation = dashboardState.orientation === 'all' ? 'all orientations' : `${dashboardState.orientation} designs`;
  $('#dashboardTemplateSummary').textContent = query
    ? `${result.length} result${result.length === 1 ? '' : 's'} for “${dashboardState.query.trim()}” in ${selectedCategory}, ${selectedOrientation}.`
    : `Professional templates for ${selectedCategory}, ${selectedOrientation}.`;
  $('#dashboardEmptyState').hidden = result.length > 0;
}

function startBlankDashboardDesign() {
  state.template = 'creator-blank';
  state.selectedElement = '';
  state.layout[state.template] = {};
  state.templateCopy[state.template] = { title:'', subtitle:'' };
  setFormData({
    title:'', subtitle:'', brand:'AKAORA', product:'New Product', item:'ITEM-001', sku:'SKU-001',
    value:'NEW-000001', type:'code128', price:'₹0.00', size:'', color:'', batch:'', country:'',
    status:'', description:'', note:'Generated by Akaora Barcode Studio'
  }, { skipCopy:true });
  applySettings({ accent:'#0f172a', background:'#ffffff', text:'#111111', radius:16, textScale:100, barcodeScale:100, barcodeColor:'#0f172a', barcodeColor2:'#10b981', colorfulBarcodes:false, showValue:true, showBorder:true, highContrast:false, labelWidth:70, labelHeight:40 });
  renderTemplates();
  $('#labelStyleInput').value = state.template;
  showEditor('data');
}

function handleDashboardQuickAction(action) {
  if (action === 'blank') return startBlankDashboardDesign();
  if (action === 'a4') return showEditor('print');
  if (action === 'barcode') return showEditor('products');
  if (action === 'batch') return showEditor('batch');
  if (action === 'import') {
    showEditor('products');
    setTimeout(() => $('#productImportInput').click(), 100);
  }
}

function openDashboardHelp() {
  const dialog = $('#helpDialog');
  if (dialog && !dialog.open) dialog.showModal();
}

function initDashboard() {
  renderDashboardCategoryCounts();
  renderDashboardTemplates();

  $('#dashboardSearchInput').addEventListener('input', event => {
    dashboardState.query = event.target.value;
    renderDashboardTemplates();
  });
  $('#dashboardAllTemplatesBtn').addEventListener('click', () => {
    dashboardState.category = 'all';
    $$('.dashboard-category').forEach(button => button.classList.toggle('active', button.dataset.category === 'all'));
    renderDashboardTemplates();
    $('#dashboardTemplates').scrollIntoView({ behavior:'smooth', block:'start' });
  });
  $('#dashboardProjectsBtn').addEventListener('click', openSavedDesigns);
  $$('.dashboard-category').forEach(button => button.addEventListener('click', () => {
    dashboardState.category = button.dataset.category;
    $$('.dashboard-category').forEach(item => item.classList.toggle('active', item === button));
    renderDashboardTemplates();
    $('#dashboardTemplates').scrollIntoView({ behavior:'smooth', block:'start' });
  }));
  $$('[data-dashboard-sort]').forEach(button => button.addEventListener('click', () => {
    dashboardState.sort = button.dataset.dashboardSort;
    $$('[data-dashboard-sort]').forEach(item => item.classList.toggle('active', item === button));
    renderDashboardTemplates();
  }));
  $$('[data-dashboard-orientation]').forEach(button => button.addEventListener('click', () => {
    dashboardState.orientation = button.dataset.dashboardOrientation;
    $$('[data-dashboard-orientation]').forEach(item => item.classList.toggle('active', item === button));
    renderDashboardTemplates();
  }));
  $('#dashboardGridViewBtn').addEventListener('click', () => {
    dashboardState.view = 'grid';
    $('#dashboardGridViewBtn').classList.add('active');
    $('#dashboardListViewBtn').classList.remove('active');
    renderDashboardTemplates();
  });
  $('#dashboardListViewBtn').addEventListener('click', () => {
    dashboardState.view = 'list';
    $('#dashboardListViewBtn').classList.add('active');
    $('#dashboardGridViewBtn').classList.remove('active');
    renderDashboardTemplates();
  });
  $('#dashboardRefreshBtn').addEventListener('click', () => {
    renderDashboardTemplates();
    showToast('Template library refreshed');
  });
  $('#dashboardThemeToggle').addEventListener('click', () => {
    const current = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    setApplicationTheme(current === 'dark' ? 'light' : 'dark');
  });
  ['dashboardHelpBtn','dashboardHelpCard'].forEach(id => $(`#${id}`).addEventListener('click', openDashboardHelp));
  $('#closeHelpDialogBtn').addEventListener('click', () => $('#helpDialog').close());
  $('#helpStartDesigningBtn').addEventListener('click', () => { $('#helpDialog').close(); showEditor('products'); });
  $('#helpDialog').addEventListener('click', event => { if (event.target === $('#helpDialog')) $('#helpDialog').close(); });
  $('#dashboardStartBtn').addEventListener('click', () => showEditor('products'));
  $('#dashboardBrowseBtn').addEventListener('click', () => $('#dashboardTemplates').scrollIntoView({ behavior:'smooth', block:'start' }));
  $$('.quick-start-card').forEach(card => card.addEventListener('click', () => handleDashboardQuickAction(card.dataset.quickAction)));
  $('#backDashboardBtn').addEventListener('click', () => showDashboard());
  $('#editorHomeLink').addEventListener('click', event => { event.preventDefault(); showDashboard(); });
  $('#dashboardBrand').addEventListener('click', event => { event.preventDefault(); showDashboard({ scrollTemplates:true }); });

  document.addEventListener('keydown', event => {
    if (document.body.classList.contains('dashboard-active') && event.ctrlKey && event.key === '/') {
      event.preventDefault();
      $('#dashboardSearchInput').focus();
    }
    if (event.key === 'Escape' && document.body.classList.contains('editor-active') && !document.querySelector('dialog[open]')) showDashboard();
  });
}



/* ===== Advanced projects, settings, menu, multi-select and non-destructive templates ===== */
const ICONS = {
  open:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h7l2 2h9v11H3z"/><path d="m3 19 3-8h15"/></svg>',
  duplicate:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/></svg>',
  trash:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg>',
  eye:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  eyeOff:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M10.6 6.2A10.8 10.8 0 0 1 12 6c6 0 9.5 6 9.5 6a15.5 15.5 0 0 1-2.1 2.8M6.2 6.2C3.8 7.7 2.5 12 2.5 12s3.5 6 9.5 6a10 10 0 0 0 3-.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  edit:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 16-1 5 5-1L19 9l-4-4Z"/><path d="m13.5 6.5 4 4"/></svg>'
};

function selectedKeys() {
  const list = Array.isArray(state.selectedElements) ? state.selectedElements.filter(Boolean) : [];
  if (!list.length && state.selectedElement) return [state.selectedElement];
  return [...new Set(list)];
}
function setSelection(keys = [], primary = '') {
  const valid = [...new Set((keys || []).filter(key => state.currentLayers.some(layer => layer.key === key) || customLayerById(key) || state.layout[state.template]?.[key]))];
  state.selectedElements = valid;
  state.selectedElement = primary && valid.includes(primary) ? primary : (valid.at(-1) || '');
}
function clearSelection(render = true) { setSelection([], ''); if (render) renderPreview(); }
function toggleLayerSelection(key) {
  const list = selectedKeys();
  if (list.includes(key)) setSelection(list.filter(item => item !== key), list.find(item => item !== key) || '');
  else setSelection([...list, key], key);
}
function selectAllLayers() {
  setSelection(state.currentLayers.filter(layer => getLayerState(state.template, layer.key).visible).map(layer => layer.key));
  renderPreview();
  showToast(`${selectedKeys().length} layers selected`);
}

function currentHistorySnapshot() {
  return {
    data:getFormData(), settings:currentSettings(), template:state.template,
    layout:JSON.parse(JSON.stringify(state.layout)), customLayers:JSON.parse(JSON.stringify(state.customLayers)),
    deletedLayers:JSON.parse(JSON.stringify(state.deletedLayers)), layerOrder:JSON.parse(JSON.stringify(state.layerOrder)), layerNames:JSON.parse(JSON.stringify(state.layerNames)), lockedLayers:JSON.parse(JSON.stringify(state.lockedLayers)), templateCopy:JSON.parse(JSON.stringify(state.templateCopy))
  };
}
function historySignature(snapshot) { try { return JSON.stringify(snapshot); } catch { return String(Date.now()); } }
function pushHistorySnapshot() {
  if (state.suspendHistory) return;
  const snapshot = currentHistorySnapshot();
  const signature = historySignature(snapshot);
  const last = state.history.at(-1);
  if (last?.signature === signature) return;
  state.history.push({ snapshot, signature });
  if (state.history.length > 60) state.history.shift();
  state.redoStack = [];
}
function scheduleHistorySnapshot() {
  clearTimeout(state.historyTimer);
  state.historyTimer = setTimeout(pushHistorySnapshot, 160);
}
function applyHistorySnapshot(snapshot) {
  if (!snapshot) return;
  state.suspendHistory = true;
  state.template = snapshot.template || state.template;
  state.layout = JSON.parse(JSON.stringify(snapshot.layout || {}));
  state.customLayers = JSON.parse(JSON.stringify(snapshot.customLayers || {}));
  state.deletedLayers = JSON.parse(JSON.stringify(snapshot.deletedLayers || {}));
  state.layerOrder = JSON.parse(JSON.stringify(snapshot.layerOrder || {}));
  state.layerNames = JSON.parse(JSON.stringify(snapshot.layerNames || {}));
  state.lockedLayers = JSON.parse(JSON.stringify(snapshot.lockedLayers || {}));
  state.templateCopy = JSON.parse(JSON.stringify(snapshot.templateCopy || {}));
  templates.forEach(template => {
    if (!state.layout[template.id]) state.layout[template.id] = {};
    if (!Array.isArray(state.customLayers[template.id])) state.customLayers[template.id] = [];
    if (!Array.isArray(state.deletedLayers[template.id])) state.deletedLayers[template.id] = [];
    if (!Array.isArray(state.layerOrder[template.id])) state.layerOrder[template.id] = [];
    if (!state.layerNames[template.id]) state.layerNames[template.id] = {};
    if (!state.lockedLayers[template.id]) state.lockedLayers[template.id] = {};
  });
  setFormData(snapshot.data || {}, {skipCopy:true});
  applySettings(snapshot.settings || {});
  setSelection([], '');
  renderTemplates(); renderPreview();
  state.suspendHistory = false;
  setDesignDirty(true);
}
function undoEditor() {
  if (state.history.length <= 1) { showToast('Nothing to undo'); return; }
  const current = state.history.pop();
  state.redoStack.push(current);
  applyHistorySnapshot(state.history.at(-1)?.snapshot);
}
function redoEditor() {
  const next = state.redoStack.pop();
  if (!next) { showToast('Nothing to redo'); return; }
  state.history.push(next);
  applyHistorySnapshot(next.snapshot);
}

function loadAppSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem('akaoraBarcodeStudioSettings') || '{}');
    state.appSettings = {...state.appSettings, ...saved};
  } catch {}
}
function applyAppSettings(options = {}) {
  const settings = state.appSettings;
  if (settings.theme === 'light' || settings.theme === 'dark') setApplicationTheme(settings.theme, {persist:false});
  else if (settings.theme === 'system') setApplicationTheme(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', {persist:false});
  state.canvasGrid = settings.showGrid !== false;
  state.gridSize = Math.max(5, Math.min(60, Number(settings.gridSize) || 20));
  $('#canvasArea')?.classList.toggle('grid-enabled', state.canvasGrid);
  $('#toggleGridBtn')?.classList.toggle('active', state.canvasGrid);
  if ($('#inspectorGridToggle')) $('#inspectorGridToggle').checked = state.canvasGrid;
  if ($('#inspectorGridSizeInput')) $('#inspectorGridSizeInput').value = state.gridSize;
  if (!options.skipZoom) setZoom(Number(settings.defaultZoom) || 1);
}
function openSettingsDialog() {
  const dialog=$('#settingsDialog'); if (!dialog) return;
  $('#settingsThemeInput').value=state.appSettings.theme || 'system';
  $('#settingsZoomInput').value=String(state.appSettings.defaultZoom || 1);
  $('#settingsGridInput').checked=state.appSettings.showGrid !== false;
  $('#settingsSnapInput').checked=Boolean(state.appSettings.snapToGrid);
  $('#settingsGridSizeInput').value=state.appSettings.gridSize || 20;
  $('#settingsAutosaveInput').checked=state.appSettings.autoSave !== false;
  $('#settingsBarcodeTypeInput').value=state.appSettings.defaultBarcodeType || 'code128';
  if(!dialog.open) dialog.showModal();
}
function saveAppSettings() {
  state.appSettings={
    theme:$('#settingsThemeInput').value, defaultZoom:Number($('#settingsZoomInput').value)||1,
    showGrid:$('#settingsGridInput').checked, snapToGrid:$('#settingsSnapInput').checked,
    gridSize:Math.max(5,Math.min(60,Number($('#settingsGridSizeInput').value)||20)),
    autoSave:$('#settingsAutosaveInput').checked, defaultBarcodeType:$('#settingsBarcodeTypeInput').value
  };
  try { localStorage.setItem('akaoraBarcodeStudioSettings', JSON.stringify(state.appSettings)); } catch {}
  applyAppSettings(); $('#settingsDialog').close(); showToast('Settings saved');
}
function resetAppSettings() {
  state.appSettings={theme:'system',autoSave:true,showGrid:true,snapToGrid:false,gridSize:20,defaultZoom:1,defaultBarcodeType:'code128'};
  try { localStorage.removeItem('akaoraBarcodeStudioSettings'); } catch {}
  applyAppSettings(); openSettingsDialog(); showToast('Default settings restored');
}

const originalSetDesignDirty = setDesignDirty;
setDesignDirty = function(dirty = true) {
  originalSetDesignDirty(dirty);
  if (dirty && !state.suspendHistory) {
    scheduleHistorySnapshot();
    if (state.appSettings.autoSave !== false) {
      clearTimeout(state.autosaveTimer);
      state.autosaveTimer=setTimeout(() => saveDesignSilently(), 1100);
    }
  }
};
function saveDesignSilently() {
  if (!state.isDirty || document.body.classList.contains('dashboard-active')) return;
  const name=state.currentDesignName !== 'Untitled design' ? state.currentDesignName : `${templateById(state.template).name} Project`;
  const saved=readSavedDesigns(); const snapshot=designSnapshot(name);
  const index=saved.findIndex(item=>item.id===snapshot.id); if(index>=0) saved.splice(index,1);
  saved.unshift(snapshot);
  if(writeSavedDesigns(saved.slice(0,100))){ state.currentDesignId=snapshot.id; setEditorDesignName(name); originalSetDesignDirty(false); renderMyWorksPanel(); }
}

function freshProjectFromTemplate(templateId, options={}) {
  const template=templateById(templateId);
  state.template=template.id;
  state.layout=Object.fromEntries(templates.map(item=>[item.id,{}]));
  state.customLayers=Object.fromEntries(templates.map(item=>[item.id,[]]));
  state.deletedLayers=Object.fromEntries(templates.map(item=>[item.id,[]]));
  state.layerOrder=Object.fromEntries(templates.map(item=>[item.id,[]]));
  state.layerNames=Object.fromEntries(templates.map(item=>[item.id,{}]));
  state.lockedLayers=Object.fromEntries(templates.map(item=>[item.id,{}]));
  state.templateCopy=Object.fromEntries(templates.map(item=>[item.id,{title:item.title,subtitle:item.subtitle}]));
  state.records=[]; state.selectedRecord=-1; state.currentDesignId='';
  setSelection([], '');
  const palette=template.palette || {};
  const data={...sampleData,title:template.title,subtitle:template.subtitle,brand:'AKAORA',product:'New Product',item:'ITEM-001',sku:'SKU-001',value:'AKA-000001',type:state.appSettings.defaultBarcodeType||'code128',price:'₹499',batch:'BCH-001',country:'Made in India',status:'QC PASSED',description:'New barcode project',note:'Generated by Akaora Barcode Studio'};
  setFormData(data,{skipCopy:true});
  applySettings({accent:palette.primary||'#111111',background:palette.background||'#ffffff',text:'#111111',radius:16,textScale:100,barcodeScale:100,barcodeColor:palette.primary||'#111111',barcodeColor2:palette.secondary||'#ff7a00',colorfulBarcodes:Boolean(template.kind==='generated'&&template.family!=='creator'),showValue:true,showBorder:true,highContrast:false,labelWidth:template.size[0],labelHeight:template.size[1]});
  setEditorDesignName(options.name || `${template.name} Project`);
  originalSetDesignDirty(false);
  state.history=[]; state.redoStack=[]; pushHistorySnapshot();
  renderTemplates(); renderRecords(); if($('#labelStyleInput')) $('#labelStyleInput').value=template.id;
}
launchDashboardTemplate = function(templateId) { rememberRecentTemplate(templateId); freshProjectFromTemplate(templateId); showEditor('data'); };
startBlankDashboardDesign = function(){ openCustomCanvasDialog(); };
resetDesign = function(){ if(state.isDirty && !confirm('Start a new design? Your current project is auto-saved locally.')) return; saveDesignSilently(); freshProjectFromTemplate('product-header',{name:'Untitled Design'}); showEditor('data'); showToast('New design ready'); };

function customSnapshotForKey(key) {
  const custom=customLayerById(key);
  if(custom) return JSON.parse(JSON.stringify(custom));
  const info=state.currentLayers.find(layer=>layer.key===key);
  if(!info) return null;
  if(info.field==='value' || key.includes('barcode')) return {type:'barcode',label:'Barcode copy',value:getFormData().value,barcodeType:getFormData().type,baseX:95,baseY:125,width:510,height:118,showValue:true,color:$('#barcodeColorInput').value,color2:$('#barcodeColor2Input').value,gradient:$('#colorfulBarcodeInput').checked};
  if(info.field && dataFieldIds[info.field]) return {type:'text',label:`${info.label} copy`,text:$(`#${dataFieldIds[info.field]}`).value,baseX:350,baseY:200,fontSize:36,fontWeight:700,color:$('#textColorInput').value};
  return null;
}
function copySelection() { state.clipboard=selectedKeys().map(customSnapshotForKey).filter(Boolean); if(state.clipboard.length) showToast(`${state.clipboard.length} layer${state.clipboard.length===1?'':'s'} copied`); else showToast('Nothing copyable selected',true); }
function pasteSelection() {
  if(!state.clipboard.length){showToast('Clipboard is empty',true);return;}
  const created=[]; const list=customLayersFor();
  state.clipboard.forEach((source,index)=>{ const layer=JSON.parse(JSON.stringify(source)); layer.id=createLayerId(`custom-${layer.type}`); layer.label=`${layer.label||layer.type} copy`; layer.baseX=(Number(layer.baseX)||200)+18+index*8; layer.baseY=(Number(layer.baseY)||140)+18+index*8; list.push(layer); state.layout[state.template][layer.id]={x:0,y:0,scale:100,scaleX:100,scaleY:100,visible:true}; created.push(layer.id); });
  setSelection(created,created.at(-1)); setDesignDirty(true); renderPreview(); showToast(`${created.length} layer${created.length===1?'':'s'} pasted`);
}
function duplicateSelection(){copySelection();pasteSelection();}
function cutSelection(){copySelection();deleteSelectedLayer();}

function setSelectedVisibility(visible){ const keys=selectedKeys(); if(!keys.length){showToast('Select a layer first',true);return;} keys.forEach(key=>getLayerState(state.template,key).visible=visible); setDesignDirty(true); renderPreview(); }
deleteSelectedLayer = function(){
  let keys=selectedKeys(); if(!keys.length){showToast('Select one or more layers first.',true);return;}
  const locked=keys.filter(key=>isLayerLocked(key));
  keys=keys.filter(key=>!isLayerLocked(key));
  if(!keys.length){showToast('Unlock the selected layer before deleting it.',true);return;}
  const deleted=deletedLayersFor();
  keys.forEach(key=>{
    const custom=customLayerById(key);
    if(custom){
      state.customLayers[state.template]=customLayersFor().filter(layer=>layer.id!==key);
    } else if(!deleted.includes(key)) {
      deleted.push(key);
    }
    delete state.layout[state.template][key];
    delete state.layerNames[state.template]?.[key];
    delete state.lockedLayers[state.template]?.[key];
    state.layerOrder[state.template] = layerOrderFor().filter(item=>item!==key);
  });
  setSelection([], ''); setDesignDirty(true); renderPreview(); showToast(`${keys.length} layer${keys.length===1?'':'s'} permanently deleted from this project`);
};

renderEditorLayers = function(layers){
  const orderedBottomToTop=orderedLayerInfos(layers||[]);
  state.currentLayers=orderedBottomToTop;
  const list=$('#editorLayersList'); if(!list)return;
  if(!state.currentLayers.length){list.innerHTML='<div class="empty">No editable layers in this template.</div>';return;}
  const chosen=selectedKeys();
  const panelOrder=[...state.currentLayers].reverse();
  list.innerHTML=panelOrder.map(layer=>{
    const s=getLayerState(state.template,layer.key);
    const icon=layer.customType==='image'||layer.key.includes('image')||layer.key.includes('thumbnail')||layer.key.includes('logo')?uiIcon('image'):layer.customType==='barcode'||layer.key.includes('barcode')?uiIcon('barcode'):layer.customType==='asset'?uiIcon('asset'):layer.customType==='shape'?uiIcon('shape'):uiIcon('text');
    const active=chosen.includes(layer.key); const locked=isLayerLocked(layer.key);
    return `<div class="editor-layer-row organized-row ${state.selectedElement===layer.key?'active':''} ${active?'multi-active':''} ${locked?'locked':''}" draggable="true" data-layer-row="${escapeHtml(layer.key)}"><button class="layer-drag-handle" type="button" title="Drag to reorder" aria-label="Drag ${escapeHtml(layer.label)}">${uiIcon('grip')}</button><span class="layer-type">${icon}</span><button class="editor-layer-select" type="button" data-layer-select="${escapeHtml(layer.key)}"><strong>${escapeHtml(layerDisplayName(layer.key,layer.label))}</strong><small>${escapeHtml(layer.field||layer.customType||layer.key)}</small></button><span class="layer-actions"><button class="layer-action" type="button" data-layer-lock="${escapeHtml(layer.key)}" title="${locked?'Unlock':'Lock'} layer">${uiIcon(locked?'lock':'unlock')}</button><button class="layer-action" type="button" data-layer-eye="${escapeHtml(layer.key)}" title="${s.visible?'Hide':'Show'} layer">${s.visible?ICONS.eye:ICONS.eyeOff}</button><button class="layer-action delete" type="button" data-layer-delete="${escapeHtml(layer.key)}" title="Delete layer">${ICONS.trash}</button></span></div>`;
  }).join('');
  $$('[data-layer-select]',list).forEach(button=>button.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey)toggleLayerSelection(button.dataset.layerSelect);else setSelection([button.dataset.layerSelect],button.dataset.layerSelect);renderPreview();}));
  $$('[data-layer-eye]',list).forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();const key=button.dataset.layerEye;const s=getLayerState(state.template,key);s.visible=!s.visible;setDesignDirty(true);renderPreview();}));
  $$('[data-layer-lock]',list).forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();setSelection([button.dataset.layerLock],button.dataset.layerLock);toggleSelectedLayerLock();}));
  $$('[data-layer-delete]',list).forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();setSelection([button.dataset.layerDelete],button.dataset.layerDelete);deleteSelectedLayer();}));
  let draggingKey='';
  $$('.organized-row',list).forEach(row=>{
    row.addEventListener('dragstart',event=>{draggingKey=row.dataset.layerRow;row.classList.add('dragging');event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',draggingKey);});
    row.addEventListener('dragend',()=>{draggingKey='';$$('.organized-row',list).forEach(item=>item.classList.remove('dragging','drag-over'));});
    row.addEventListener('dragover',event=>{event.preventDefault();if(!draggingKey||draggingKey===row.dataset.layerRow)return;event.dataTransfer.dropEffect='move';$$('.organized-row',list).forEach(item=>item.classList.remove('drag-over'));row.classList.add('drag-over');});
    row.addEventListener('drop',event=>{event.preventDefault();const targetKey=row.dataset.layerRow;if(!draggingKey||draggingKey===targetKey)return;const visiblePanel=[...state.currentLayers].reverse().map(layer=>layer.key);const from=visiblePanel.indexOf(draggingKey);const to=visiblePanel.indexOf(targetKey);if(from<0||to<0)return;visiblePanel.splice(from,1);visiblePanel.splice(to,0,draggingKey);state.layerOrder[state.template]=visiblePanel.reverse();setDesignDirty(true);renderPreview();scheduleHistorySnapshot();});
  });
};

const originalUpdateLayerControls=updateLayerControls;
updateLayerControls=function(layerInfo){
  originalUpdateLayerControls(layerInfo);
  const panel=$('#selectedBarcodeEditor'); if(!panel)return;
  const custom=layerInfo ? (customLayerById(layerInfo.customId||layerInfo.key)) : null;
  if(custom?.type==='barcode'){
    panel.classList.remove('hidden');
    $('#selectedBarcodeValueInput').value=custom.value||''; $('#selectedBarcodeTypeInput').value=custom.barcodeType||'code128';
    $('#selectedBarcodeColorInput').value=custom.color||'#111111'; $('#selectedBarcodeColor2Input').value=custom.color2||'#ff7a00';
    $('#selectedBarcodeGradientInput').checked=Boolean(custom.gradient); $('#selectedBarcodeShowValueInput').checked=custom.showValue!==false;
  }else panel.classList.add('hidden');
  if(selectedKeys().length>1) $('#selectedLayerBadge').textContent=`${selectedKeys().length} selected`;
};

populateLayerSelect=function(layers){
  const select=$('#layerSelect'); const unique=orderedLayerInfos(layers);
  state.currentLayers=unique;
  const validKeys=selectedKeys().filter(key=>unique.some(layer=>layer.key===key)); setSelection(validKeys,validKeys.includes(state.selectedElement)?state.selectedElement:validKeys.at(-1));
  const panelOrder=[...unique].reverse();
  select.innerHTML=`<option value="">Select a layer</option>${panelOrder.map(layer=>`<option value="${escapeHtml(layer.key)}" data-field="${escapeHtml(layer.field)}">${escapeHtml(layerDisplayName(layer.key,layer.label))}</option>`).join('')}`;
  if(state.selectedElement)select.value=state.selectedElement;
  updateLayerControls(unique.find(layer=>layer.key===state.selectedElement)); renderEditorLayers(unique);
};
selectLayer=function(key,options={}){ if(!key)return clearSelection(); if(options.toggle)toggleLayerSelection(key);else if(options.additive)setSelection([...selectedKeys(),key],key);else setSelection([key],key); renderPreview(); };

function getElementSvgBounds(svg, element){
  if(!svg||!element||typeof element.getBBox!=='function') return null;
  try{
    const bbox=element.getBBox();
    if(!bbox||!isFinite(bbox.x)||!isFinite(bbox.y)||!bbox.width||!bbox.height) return null;
    const rootMatrix=svg.getScreenCTM();
    const elementMatrix=element.getScreenCTM();
    const matrix=rootMatrix && elementMatrix ? rootMatrix.inverse().multiply(elementMatrix) : null;
    if(!matrix){
      return {x:bbox.x,y:bbox.y,w:bbox.width,h:bbox.height};
    }
    const point=svg.createSVGPoint();
    const corners=[
      [bbox.x,bbox.y],
      [bbox.x+bbox.width,bbox.y],
      [bbox.x+bbox.width,bbox.y+bbox.height],
      [bbox.x,bbox.y+bbox.height]
    ].map(([x,y])=>{
      point.x=x; point.y=y;
      return point.matrixTransform(matrix);
    });
    const xs=corners.map(p=>p.x), ys=corners.map(p=>p.y);
    const minX=Math.min(...xs), maxX=Math.max(...xs), minY=Math.min(...ys), maxY=Math.max(...ys);
    return {x:minX,y:minY,w:maxX-minX,h:maxY-minY};
  }catch(error){
    console.warn('Selection bounds fallback failed', error);
    return null;
  }
}

function groupPivot(key,svg){
  const group=$$('g[data-element]',svg).find(item=>item.dataset.element===key);
  const list=group?.transform?.baseVal;
  const matrix=list && list.numberOfItems>1 ? list.getItem(1).matrix : null;
  return {x:matrix?.e||0,y:matrix?.f||0};
}
renderSelectionHandles=function(){
  const svg=$('#previewMount svg');
  if(!svg||state.editorTool!=='select')return;
  const keys=selectedKeys();
  if(!keys.length)return;

  const ns='http://www.w3.org/2000/svg';
  const boxes=[];
  keys.forEach(key=>{
    const group=$$('g[data-element]',svg).find(item=>item.dataset.element===key);
    if(!group||getLayerState(state.template,key).visible===false)return;
    const bounds=getElementSvgBounds(svg,group);
    if(!bounds||!bounds.w||!bounds.h)return;
    boxes.push({ key, ...bounds });
  });
  if(!boxes.length)return;

  if(boxes.length>1){
    boxes.forEach(box=>{
      const itemBox=document.createElementNS(ns,'rect');
      itemBox.setAttribute('class','selection-box item-selection');
      itemBox.setAttribute('x',box.x);
      itemBox.setAttribute('y',box.y);
      itemBox.setAttribute('width',box.w);
      itemBox.setAttribute('height',box.h);
      svg.appendChild(itemBox);
    });
    const minX=Math.min(...boxes.map(box=>box.x));
    const minY=Math.min(...boxes.map(box=>box.y));
    const maxX=Math.max(...boxes.map(box=>box.x+box.w));
    const maxY=Math.max(...boxes.map(box=>box.y+box.h));
    const groupBox=document.createElementNS(ns,'rect');
    groupBox.setAttribute('class','multi-selection-box');
    groupBox.setAttribute('x',minX);
    groupBox.setAttribute('y',minY);
    groupBox.setAttribute('width',maxX-minX);
    groupBox.setAttribute('height',maxY-minY);
    svg.appendChild(groupBox);
    return;
  }

  const {x,y,w,h,key}=boxes[0];
  const locked=isLayerLocked(key);
  const overlay=document.createElementNS(ns,'g');
  overlay.setAttribute('class','selection-overlay');

  const border=document.createElementNS(ns,'rect');
  border.setAttribute('class','selection-box single-selection');
  border.setAttribute('x',x);
  border.setAttribute('y',y);
  border.setAttribute('width',w);
  border.setAttribute('height',h);
  overlay.appendChild(border);

  const points={
    nw:[x,y], n:[x+w/2,y], ne:[x+w,y],
    e:[x+w,y+h/2], se:[x+w,y+h], s:[x+w/2,y+h],
    sw:[x,y+h], w:[x,y+h/2]
  };
  if(!locked) Object.entries(points).forEach(([name,[hx,hy]])=>{
    const handle=document.createElementNS(ns,'rect');
    handle.setAttribute('class','resize-handle');
    handle.dataset.handle=name;
    handle.setAttribute('x',hx-6.5);
    handle.setAttribute('y',hy-6.5);
    handle.setAttribute('width',13);
    handle.setAttribute('height',13);
    handle.setAttribute('rx',2.5);
    handle.addEventListener('pointerdown',event=>{
      event.preventDefault();
      event.stopPropagation();
      const point=svgPoint(svg,event.clientX,event.clientY);
      const layer=getLayerState(state.template,key);
      state.resize={
        key,
        handle:name,
        startX:point.x,
        startY:point.y,
        width:w,
        height:h,
        originalX:layer.x,
        originalY:layer.y,
        originalScaleX:layer.scaleX,
        originalScaleY:layer.scaleY,
        anchorX:name.includes('w') ? x+w : x,
        anchorY:name.includes('n') ? y+h : y,
        pivotX:Number(layer.x)+groupPivot(key,svg).x,
        pivotY:Number(layer.y)+groupPivot(key,svg).y
      };
    });
    overlay.appendChild(handle);
  });
  svg.appendChild(overlay);
};

function drawMarquee(svg){ svg.querySelector('.marquee-selection')?.remove(); if(!state.marquee)return;const ns='http://www.w3.org/2000/svg';const a=svgPoint(svg,state.marquee.startClientX,state.marquee.startClientY),b=svgPoint(svg,state.marquee.currentClientX,state.marquee.currentClientY);const r=document.createElementNS(ns,'rect');r.setAttribute('class','marquee-selection');r.setAttribute('x',Math.min(a.x,b.x));r.setAttribute('y',Math.min(a.y,b.y));r.setAttribute('width',Math.abs(b.x-a.x));r.setAttribute('height',Math.abs(b.y-a.y));svg.appendChild(r);}
wireSvgInteraction=function(){
  const svg=$('#previewMount svg'); if(!svg)return;
  svg.addEventListener('pointerdown',event=>{if(state.editorTool==='hand'||event.button!==0)return;const group=event.target.closest('g[data-element]');
    if(group){event.preventDefault();event.stopPropagation();const key=group.dataset.element;if(event.ctrlKey||event.metaKey||event.shiftKey)toggleLayerSelection(key);else if(!selectedKeys().includes(key))setSelection([key],key);else state.selectedElement=key;const point=svgPoint(svg,event.clientX,event.clientY);const keys=selectedKeys().filter(k=>!isLayerLocked(k));if(keys.length)state.drag={keys,startX:point.x,startY:point.y,originals:Object.fromEntries(keys.map(k=>{const l=getLayerState(state.template,k);return[k,{x:l.x,y:l.y}]}))};else state.drag=null;renderPreview();return;}
    const targetTag=event.target.tagName.toLowerCase();if(targetTag==='svg'||targetTag==='rect'){if(!(event.ctrlKey||event.metaKey||event.shiftKey))setSelection([], '');state.marquee={startClientX:event.clientX,startClientY:event.clientY,currentClientX:event.clientX,currentClientY:event.clientY,base:selectedKeys(),additive:event.ctrlKey||event.metaKey||event.shiftKey};drawMarquee(svg);event.preventDefault();}
  });
  svg.addEventListener('dblclick',event=>{const group=event.target.closest('g[data-element]');if(!group)return;event.preventDefault();event.stopPropagation();const key=group.dataset.element;setSelection([key],key);renderPreview();requestAnimationFrame(()=>beginInlineTextEdit(key));});
};

const originalPointerMoveHandlersInstalled=true;
window.addEventListener('pointermove',event=>{
  if(state.marquee){state.marquee.currentClientX=event.clientX;state.marquee.currentClientY=event.clientY;const svg=$('#previewMount svg');if(svg)drawMarquee(svg);return;}
  if(state.drag?.keys){const svg=$('#previewMount svg');if(!svg)return;const point=svgPoint(svg,event.clientX,event.clientY);let dx=point.x-state.drag.startX,dy=point.y-state.drag.startY;if(state.appSettings.snapToGrid){const step=Math.max(1,state.gridSize);dx=Math.round(dx/step)*step;dy=Math.round(dy/step)*step;}state.drag.keys.forEach(key=>{const l=getLayerState(state.template,key),o=state.drag.originals[key];l.x=Math.round(o.x+dx);l.y=Math.round(o.y+dy);});setDesignDirty(true);renderPreview();}
},true);
window.addEventListener('pointerup',event=>{
  if(state.marquee){const marquee=state.marquee;const left=Math.min(marquee.startClientX,marquee.currentClientX),right=Math.max(marquee.startClientX,marquee.currentClientX),top=Math.min(marquee.startClientY,marquee.currentClientY),bottom=Math.max(marquee.startClientY,marquee.currentClientY);const svg=$('#previewMount svg');const found=svg?$$('g[data-element]',svg).filter(group=>{const r=group.getBoundingClientRect();return r.right>=left&&r.left<=right&&r.bottom>=top&&r.top<=bottom;}).map(group=>group.dataset.element):[];setSelection(marquee.additive?[...marquee.base,...found]:found,found.at(-1));state.marquee=null;renderPreview();}
  if(state.drag?.keys){state.drag=null;pushHistorySnapshot();}
},true);

$('#layerToFrontBtn')?.addEventListener('click',()=>moveLayerSelection('front'));
$('#layerForwardBtn')?.addEventListener('click',()=>moveLayerSelection('forward'));
$('#layerBackwardBtn')?.addEventListener('click',()=>moveLayerSelection('backward'));
$('#layerToBackBtn')?.addEventListener('click',()=>moveLayerSelection('back'));
$('#renameLayerBtn')?.addEventListener('click',renameSelectedLayer);
$('#lockLayerBtn')?.addEventListener('click',toggleSelectedLayerLock);

function updateSidebarToggleUI() {
  const hidden = document.body.classList.contains('editor-sidebar-hidden');
  const button = $('#sidebarToggleBtn');
  if (!button) return;
  button.setAttribute('aria-pressed', String(hidden));
  button.setAttribute('aria-label', hidden ? 'Show left sidebar' : 'Hide left sidebar');
  button.title = `${hidden ? 'Show' : 'Hide'} sidebar (Ctrl+Shift+B)`;
}

function setEditorSidebarHidden(hidden, options = {}) {
  document.body.classList.toggle('editor-sidebar-hidden', Boolean(hidden));
  updateSidebarToggleUI();
  if (!options.skipStore) {
    try { localStorage.setItem('akaora-editor-sidebar-hidden', hidden ? '1' : '0'); } catch {}
  }
  if (document.body.classList.contains('editor-active')) {
    requestAnimationFrame(() => {
      renderPreview();
      if (state.inlineTextEditor) positionInlineTextEditor(state.inlineTextEditor);
    });
  }
}

function toggleEditorSidebar() {
  setEditorSidebarHidden(!document.body.classList.contains('editor-sidebar-hidden'));
}

function restoreEditorSidebarState() {
  let hidden = false;
  try { hidden = localStorage.getItem('akaora-editor-sidebar-hidden') === '1'; } catch {}
  setEditorSidebarHidden(hidden, { skipStore:true });
}

function closeMenus(){ $$('.app-menu').forEach(menu=>menu.classList.remove('open')); state.menuOpen=''; }
function runMenuAction(action){
  const actions={
    new:()=>openCustomCanvasDialog(),projects:()=>openSavedDesigns(),save:()=>saveDesign(), 'save-as':()=>saveDesignAs(),import:()=>$('#productImportInput').click(),
    'export-svg':exportSVG,'export-png':exportPNG,'export-pdf':exportPDF,print:openPrintSheet,settings:openSettingsDialog,exit:()=>saveAndExitDesigner(),
    undo:undoEditor,redo:redoEditor,cut:cutSelection,copy:copySelection,paste:pasteSelection,duplicate:duplicateSelection,delete:deleteSelectedLayer,
    'select-all':selectAllLayers,deselect:()=>clearSelection(), 'add-text':()=>addCustomTextLayer(), 'add-image':()=>$('#customImageInput').click(), 'add-barcode':()=>addCustomBarcodeLayer(), 'add-qr':()=>addCustomQrLayer(), 'add-shape':()=>addCustomShapeLayer(),
    'toggle-grid':()=>$('#toggleGridBtn').click(),'zoom-in':()=>setZoom(state.zoom+.1),'zoom-out':()=>setZoom(state.zoom-.1),fit:()=>setZoom(1),'toggle-sidebar':toggleEditorSidebar,theme:()=>setApplicationTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'),
    'show-props':()=>switchInspectorPanel('props'),'show-layers':()=>switchInspectorPanel('layers'),'show-data':()=>switchInspectorPanel('data'),'show-canvas':()=>switchInspectorPanel('canvas'),
    'open-data-view':()=>openDataView(),'show-current-data':()=>switchInspectorPanel('data'),'open-batch-data':()=>showEditor('batch'),'export-data-csv':()=>exportCurrentDataCSV(),
    'show-selected':()=>setSelectedVisibility(true),'hide-selected':()=>setSelectedVisibility(false),'bring-front':()=>moveLayerSelection('front'),'bring-forward':()=>moveLayerSelection('forward'),'send-backward':()=>moveLayerSelection('backward'),'send-back':()=>moveLayerSelection('back'),'rename-layer':renameSelectedLayer,'lock-layer':toggleSelectedLayerLock
  }; actions[action]?.(); closeMenus();
}
function saveDesignAs(){ const previous=state.currentDesignId;state.currentDesignId='';saveDesign();if(!state.currentDesignId)state.currentDesignId=previous; }

openSavedDesigns=function(){
  const dialog=$('#savedDialog');const list=$('#savedDesignsList');const render=()=>{const saved=readSavedDesigns();const query=($('#projectSearchInput')?.value||'').trim().toLowerCase();const filtered=saved.filter(item=>!query||`${item.name} ${templateById(item.template).name}`.toLowerCase().includes(query));if(!filtered.length){list.innerHTML='<div class="empty">No matching projects yet. Start with any template and press Done or Save.</div>';return;}list.innerHTML=filtered.map(item=>{let thumb='';try{thumb=buildLabelSVG(item.template||templates[0].id,item.data||sampleData,{settings:item.settings||currentSettings(),ignoreLayout:true,ignoreAssets:true,customLayers:item.customLayers||{},deletedLayers:item.deletedLayers||{},layerOrder:item.layerOrder||{},footerText:''}).svg}catch{}return `<article class="project-card ${item.id===state.currentDesignId?'active':''}"><div class="project-thumb">${thumb}</div><div class="project-meta"><strong>${escapeHtml(item.name||'Untitled project')}</strong><small>${escapeHtml(templateById(item.template).name)} · ${new Date(item.savedAt||Date.now()).toLocaleString()}</small></div><div class="project-actions"><button class="primary-action" type="button" data-project-open="${escapeHtml(item.id)}">Open</button><button type="button" data-project-duplicate="${escapeHtml(item.id)}" title="Duplicate">${ICONS.duplicate}</button><button class="danger" type="button" data-project-delete="${escapeHtml(item.id)}" title="Delete">${ICONS.trash}</button></div></article>`}).join('');
    $$('[data-project-open]',list).forEach(button=>button.addEventListener('click',()=>{const item=saved.find(v=>v.id===button.dataset.projectOpen);if(item){dialog.close();loadDesignSnapshot(item);state.history=[];state.redoStack=[];pushHistorySnapshot();}}));
    $$('[data-project-duplicate]',list).forEach(button=>button.addEventListener('click',()=>{const item=saved.find(v=>v.id===button.dataset.projectDuplicate);if(!item)return;const copy=JSON.parse(JSON.stringify(item));copy.id=crypto.randomUUID?crypto.randomUUID():String(Date.now());copy.name=`${item.name} Copy`;copy.savedAt=new Date().toISOString();writeSavedDesigns([copy,...saved].slice(0,100));render();renderMyWorksPanel();showToast('Project duplicated');}));
    $$('[data-project-delete]',list).forEach(button=>button.addEventListener('click',()=>{const item=saved.find(v=>v.id===button.dataset.projectDelete);if(!item||!confirm(`Delete “${item.name}”?`))return;writeSavedDesigns(saved.filter(v=>v.id!==item.id));render();renderMyWorksPanel();showToast('Project deleted');}));
  }; $('#projectSearchInput').value='';$('#projectSearchInput').oninput=render;$('#newProjectDialogBtn').onclick=()=>{dialog.close();startBlankDashboardDesign();};render();dialog.showModal();
};


let dataViewDraft = [];
let dataViewOriginalSnapshot = null;

function normalizeRecordType(value, fallback = 'code128') {
  const raw = String(value ?? '').trim().toLowerCase();
  const compact = raw.replace(/[\s_-]+/g, '');
  if (['qr', 'qrcode', 'quickresponse'].includes(compact)) return 'qr';
  if (['ean13', 'ean'].includes(compact)) return 'ean13';
  if (['upca', 'upc'].includes(compact)) return 'upca';
  if (['code128', 'code'].includes(compact)) return 'code128';
  return normalizeRecordType(fallback === value ? 'code128' : fallback, 'code128');
}

function normalizeCodeMode(value, fallback = 'barcode') {
  const compact = String(value ?? '').trim().toLowerCase().replace(/[\s_+&-]+/g, '');
  if (['both','barcodeqr','qrcodebarcode','dual','all'].includes(compact)) return 'both';
  if (['qr','qrcode','quickresponse'].includes(compact)) return 'qr';
  if (['barcode','bar','code','linear'].includes(compact)) return 'barcode';
  return fallback;
}

function recordToEditorData(record = {}) {
  const normalized = recordForDataView(record);
  const qrOnly = normalized.codeMode === 'qr';
  return {
    ...normalized,
    value: qrOnly ? normalized.qrValue : normalized.barcodeValue,
    type: qrOnly ? 'qr' : normalized.barcodeType
  };
}

function currentRenderData() {
  const form = getFormData();
  const record = state.selectedRecord >= 0 ? state.records[state.selectedRecord] : null;
  if (!record) return form;
  const normalized = recordForDataView(record);
  const merged = { ...normalized, ...form };
  merged.codeMode = normalized.codeMode;
  merged.barcodeValue = normalized.barcodeValue;
  merged.barcodeType = normalized.barcodeType;
  merged.qrValue = normalized.qrValue;
  if (normalized.codeMode === 'qr') {
    merged.value = normalized.qrValue;
    merged.type = 'qr';
  } else {
    merged.value = normalized.barcodeValue;
    merged.type = normalized.barcodeType;
  }
  return merged;
}

function recordForDataView(record = {}) {
  const base = getFormData();
  const legacyType = normalizeRecordType(record.type ?? base.type ?? 'code128');
  const barcodeType = normalizeRecordType(record.barcodeType ?? record.barcode_type ?? (legacyType === 'qr' ? 'code128' : legacyType));
  const barcodeValue = String(record.barcodeValue ?? record.barcode_value ?? record.barcode ?? (legacyType === 'qr' ? '' : (record.value ?? base.value ?? '')));
  const qrValue = String(record.qrValue ?? record.qr_value ?? record.qr ?? record.qrContent ?? record.qr_content ?? (legacyType === 'qr' ? (record.value ?? '') : ''));
  const inferredMode = barcodeValue && qrValue ? 'both' : (legacyType === 'qr' || (!barcodeValue && qrValue) ? 'qr' : 'barcode');
  const codeMode = normalizeCodeMode(record.codeMode ?? record.code_mode ?? record.mode ?? record.output, inferredMode);
  return {
    product:String(record.product ?? base.product ?? ''),
    value:codeMode === 'qr' ? qrValue : barcodeValue,
    type:codeMode === 'qr' ? 'qr' : barcodeType,
    codeMode, barcodeValue, barcodeType, qrValue,
    sku:String(record.sku ?? base.sku ?? ''), price:String(record.price ?? base.price ?? ''),
    brand:String(record.brand ?? base.brand ?? ''), item:String(record.item ?? base.item ?? ''),
    title:String(record.title ?? base.title ?? ''), subtitle:String(record.subtitle ?? base.subtitle ?? ''),
    size:String(record.size ?? base.size ?? ''), color:String(record.color ?? base.color ?? ''),
    batch:String(record.batch ?? base.batch ?? ''), country:String(record.country ?? base.country ?? ''),
    status:String(record.status ?? base.status ?? ''), description:String(record.description ?? base.description ?? ''),
    note:String(record.note ?? base.note ?? '')
  };
}

function renderDataViewTable() {
  const body = $('#dataViewTableBody');
  if (!body) return;
  $('#dataViewCount').textContent = `${dataViewDraft.length} record${dataViewDraft.length === 1 ? '' : 's'}`;
  if (!dataViewDraft.length) {
    body.innerHTML = '<tr><td class="data-view-empty" colspan="18">No records. Add a barcode row, a QR row, a combined row, or import CSV / Excel data.</td></tr>';
    return;
  }

  const inputCell = (field, value, index, label, options = {}) => {
    const placeholder = options.placeholder ? ` placeholder="${escapeHtml(options.placeholder)}"` : '';
    return `<td class="data-field-${field}"><input data-data-field="${field}" value="${escapeHtml(value)}" aria-label="${escapeHtml(label)} ${index + 1}"${placeholder} /></td>`;
  };

  body.innerHTML = dataViewDraft.map((record, index) => {
    const row = recordForDataView(record);
    const mode = row.codeMode;
    return `<tr data-data-row="${index}" data-record-mode="${mode}">
      <td class="data-row-number">${index + 1}</td>
      ${inputCell('product', row.product, index, 'Product')}
      <td class="data-field-codeMode"><select data-data-field="codeMode" aria-label="Output ${index + 1}">
        <option value="barcode" ${mode === 'barcode' ? 'selected' : ''}>Barcode only</option>
        <option value="qr" ${mode === 'qr' ? 'selected' : ''}>QR only</option>
        <option value="both" ${mode === 'both' ? 'selected' : ''}>Barcode + QR</option>
      </select></td>
      ${inputCell('barcodeValue', row.barcodeValue, index, 'Barcode value', { placeholder:'Barcode value' })}
      <td class="data-field-barcodeType"><select data-data-field="barcodeType" aria-label="Barcode format ${index + 1}">
        <option value="code128" ${row.barcodeType === 'code128' ? 'selected' : ''}>Code 128</option>
        <option value="ean13" ${row.barcodeType === 'ean13' ? 'selected' : ''}>EAN-13</option>
        <option value="upca" ${row.barcodeType === 'upca' ? 'selected' : ''}>UPC-A</option>
      </select></td>
      ${inputCell('qrValue', row.qrValue, index, 'QR content', { placeholder:'URL, text, email, phone or action' })}
      ${inputCell('sku', row.sku, index, 'SKU')}
      ${inputCell('price', row.price, index, 'Price')}
      ${inputCell('brand', row.brand, index, 'Brand')}
      ${inputCell('item', row.item, index, 'Item')}
      ${inputCell('batch', row.batch, index, 'Batch')}
      ${inputCell('size', row.size, index, 'Size')}
      ${inputCell('color', row.color, index, 'Colour')}
      ${inputCell('country', row.country, index, 'Country')}
      ${inputCell('status', row.status, index, 'Status')}
      ${inputCell('description', row.description, index, 'Description')}
      ${inputCell('note', row.note, index, 'Note')}
      <td class="data-actions-cell"><button class="data-row-delete" type="button" data-delete-data-row="${index}" title="Delete row" aria-label="Delete row ${index + 1}">${ICONS.trash}</button></td>
    </tr>`;
  }).join('');

  $$('[data-data-field]', body).forEach(input => input.addEventListener(input.tagName === 'SELECT' ? 'change' : 'input', () => {
    const rowIndex = Number(input.closest('[data-data-row]').dataset.dataRow);
    const field = input.dataset.dataField;
    if (field === 'barcodeType') dataViewDraft[rowIndex][field] = normalizeRecordType(input.value);
    else if (field === 'codeMode') dataViewDraft[rowIndex][field] = normalizeCodeMode(input.value);
    else dataViewDraft[rowIndex][field] = input.value;
    const normalized = recordForDataView(dataViewDraft[rowIndex]);
    dataViewDraft[rowIndex] = normalized;
    if (field === 'codeMode') renderDataViewTable();
  }));
  $$('[data-delete-data-row]', body).forEach(button => button.addEventListener('click', () => {
    deleteDataViewRow(Number(button.dataset.deleteDataRow));
  }));
}

function openDataView() {
  const dialog = $('#dataViewDialog');
  if (!dialog?.open) {
    dataViewOriginalSnapshot = {
      records: JSON.parse(JSON.stringify(state.records || [])),
      selectedRecord: state.selectedRecord,
      formData: { ...getFormData() },
      productLines: $('#productLinesInput')?.value || ''
    };
  }
  dataViewDraft=(state.records.length?state.records:[getFormData()]).map(recordForDataView);
  renderDataViewTable();
  if(dialog&&!dialog.open){ dialog.showModal(); requestAnimationFrame(() => focusDataViewCell(dataViewEditableCells()[0])); }
}

function closeDataViewWithoutApplying() {
  const dialog = $('#dataViewDialog');
  if (!dialog?.open) return;
  if (dataViewOriginalSnapshot) {
    state.records = JSON.parse(JSON.stringify(dataViewOriginalSnapshot.records || []));
    state.selectedRecord = dataViewOriginalSnapshot.selectedRecord;
    setFormData(dataViewOriginalSnapshot.formData || {}, { skipCopy:true });
    if ($('#productLinesInput')) $('#productLinesInput').value = dataViewOriginalSnapshot.productLines || '';
    renderRecords();
    updateProductCount();
    renderPreview();
  }
  dataViewDraft = [];
  dataViewOriginalSnapshot = null;
  dialog.close();
  showToast('Data View closed without applying changes');
}

function applyDataView() {
  state.records=dataViewDraft.map(recordForDataView);
  state.selectedRecord=state.records.length?0:-1;
  if(state.records.length){
    ensureDualCodeLayersForRecord(state.records[0]);
    setFormData(recordToEditorData(state.records[0]),{skipCopy:true});
    $('#productLinesInput').value=recordsToProductLines(state.records);
  } else $('#productLinesInput').value='';
  renderRecords();renderPreview();setDesignDirty(true);dataViewOriginalSnapshot=null;$('#dataViewDialog').close();showToast(`${state.records.length} data record${state.records.length===1?'':'s'} applied`);
}

function csvCell(value){const text=String(value??'');return /[",\n]/.test(text)?`"${text.replace(/"/g,'""')}"`:text;}
function exportCurrentDataCSV(){
  const rows=(dataViewDraft.length&&$('#dataViewDialog')?.open?dataViewDraft:(state.records.length?state.records:[getFormData()])).map(recordForDataView);
  const headers=['product','codeMode','barcodeValue','barcodeType','qrValue','sku','price','brand','item','batch','size','color','country','status','description','note'];
  const csv=[headers.join(','),...rows.map(row=>headers.map(key=>csvCell(row[key])).join(','))].join('\n');
  downloadBlob(new Blob([csv],{type:'text/csv;charset=utf-8'}),'akaora-barcode-data.csv');showToast('Data CSV downloaded');
}

function updateCustomCanvasPreview(){
  let width=Math.max(15,Number($('#customCanvasWidth').value)||70),height=Math.max(15,Number($('#customCanvasHeight').value)||40);
  const orientation=$('input[name="customCanvasOrientation"]:checked')?.value||'landscape';
  if(orientation==='landscape'&&height>width)[width,height]=[height,width];
  if(orientation==='portrait'&&width>height)[width,height]=[height,width];
  const maxW=230,maxH=190,ratio=Math.min(maxW/width,maxH/height);
  const shape=$('#customCanvasPreviewShape');shape.style.width=`${Math.max(65,width*ratio)}px`;shape.style.height=`${Math.max(65,height*ratio)}px`;shape.style.background=$('#customCanvasBackground').value;shape.style.borderColor=$('#customCanvasBorderColor').value;shape.style.borderWidth=$('#customCanvasBorder').checked?'2px':'0';
  $('#customCanvasPreviewSize').textContent=`${width} × ${height} mm · ${orientation[0].toUpperCase()+orientation.slice(1)}`;
}
function openCustomCanvasDialog(){
  const dialog=$('#customCanvasDialog');if(!dialog)return;
  $('#customCanvasPreset').value='custom';$('#customCanvasWidth').value=70;$('#customCanvasHeight').value=40;$('input[name="customCanvasOrientation"][value="landscape"]').checked=true;$('#customCanvasBackground').value='#ffffff';$('#customCanvasBorderColor').value='#111111';$('#customCanvasBorder').checked=true;updateCustomCanvasPreview();if(!dialog.open)dialog.showModal();
}
function createCustomCanvasProject(){
  let width=Math.max(15,Math.min(300,Number($('#customCanvasWidth').value)||70));let height=Math.max(15,Math.min(300,Number($('#customCanvasHeight').value)||40));const orientation=$('input[name="customCanvasOrientation"]:checked')?.value||'landscape';if(orientation==='landscape'&&height>width)[width,height]=[height,width];if(orientation==='portrait'&&width>height)[width,height]=[height,width];
  customCanvasTemplate.size=[width,height];customCanvasTemplate.viewBox=[Math.round(width*10),Math.round(height*10)];customCanvasTemplate.orientation=orientation;
  freshProjectFromTemplate('custom-canvas',{name:`Custom ${orientation==='portrait'?'Portrait':'Landscape'} Barcode Design`});
  $('#footerTextInput').value='';
  setFormData({title:'',subtitle:'',brand:'',product:'',item:'',sku:'',value:'CUSTOM-000001',type:state.appSettings.defaultBarcodeType||'code128',price:'',size:'',color:'',batch:'',country:'',status:'',description:'',note:''},{skipCopy:true});
  applySettings({accent:$('#customCanvasBorderColor').value,background:$('#customCanvasBackground').value,text:'#111111',radius:10,textScale:100,barcodeScale:100,barcodeColor:'#111111',barcodeColor2:'#0a84ff',colorfulBarcodes:false,showValue:true,showBorder:$('#customCanvasBorder').checked,highContrast:false,labelWidth:width,labelHeight:height});
  state.customLayers['custom-canvas']=[];state.deletedLayers['custom-canvas']=[];state.layerOrder['custom-canvas']=[];state.layerNames['custom-canvas']={};state.lockedLayers['custom-canvas']={};state.layout['custom-canvas']={};originalSetDesignDirty(false);$('#customCanvasDialog').close();showEditor('data');switchInspectorPanel('canvas');renderPreview();showToast('Blank custom canvas created. Use Insert to add text, barcodes, QR codes, shapes or images.');
}

function dataViewEditableCells() {
  const dialog = $('#dataViewDialog');
  if (!dialog?.open) return [];
  return $$('[data-data-field]', dialog).filter(element => !element.disabled && element.offsetParent !== null);
}

function focusDataViewCell(element) {
  if (!element) return;
  element.focus({ preventScroll:false });
  if (element.tagName === 'INPUT') element.select();
  element.scrollIntoView({ block:'nearest', inline:'nearest', behavior:'smooth' });
}

function moveDataViewFocus(current, direction) {
  const row = current.closest('[data-data-row]');
  if (!row) return;
  const rowIndex = Number(row.dataset.dataRow);
  const field = current.dataset.dataField;
  const nextRow = $(`[data-data-row="${rowIndex + direction}"]`, $('#dataViewTableBody'));
  if (!nextRow) return;
  const next = $(`[data-data-field="${field}"]`, nextRow) || $$('[data-data-field]', nextRow)[0];
  focusDataViewCell(next);
}

function moveDataViewFocusHorizontal(current, direction) {
  const row = current.closest('[data-data-row]');
  if (!row) return;
  const rowCells = $$('[data-data-field]', row).filter(element => !element.disabled && element.offsetParent !== null);
  const currentIndex = rowCells.indexOf(current);
  if (currentIndex < 0) return;
  const next = rowCells[currentIndex + direction];
  if (next) focusDataViewCell(next);
}

function shouldMoveDataViewHorizontally(target, direction) {
  if (target.tagName === 'SELECT') return true;
  if (target.tagName !== 'INPUT') return true;
  const valueLength = String(target.value || '').length;
  const start = Number(target.selectionStart ?? 0);
  const end = Number(target.selectionEnd ?? start);
  if (start === 0 && end === valueLength) return true;
  return direction < 0 ? start === 0 && end === 0 : start === valueLength && end === valueLength;
}

function addDataViewEntry(mode = 'barcode') {
  const number = dataViewDraft.length + 1;
  const record = mode === 'qr'
    ? {
        product:`QR Product ${number}`,
        codeMode:'qr',
        barcodeValue:'',
        barcodeType:'code128',
        qrValue:'https://www.akaoratechnologies.in',
        sku:`QR-${String(number).padStart(3, '0')}`
      }
    : mode === 'both'
      ? {
          product:`Product ${number}`,
          codeMode:'both',
          barcodeValue:`AKA-${String(number).padStart(6, '0')}`,
          barcodeType:'code128',
          qrValue:`https://www.akaoratechnologies.in/product/${number}`,
          sku:`SKU-${String(number).padStart(3, '0')}`
        }
      : {
          product:`Product ${number}`,
          codeMode:'barcode',
          barcodeValue:`AKA-${String(number).padStart(6, '0')}`,
          barcodeType:'code128',
          qrValue:'',
          sku:`SKU-${String(number).padStart(3, '0')}`
        };
  dataViewDraft.push(recordForDataView(record));
  renderDataViewTable();
  requestAnimationFrame(() => {
    const newRow = $(`[data-data-row="${dataViewDraft.length - 1}"]`, $('#dataViewTableBody'));
    focusDataViewCell($('[data-data-field="product"]', newRow) || $$('[data-data-field]', newRow)[0]);
  });
  showToast('New data entry added');
}

function deleteDataViewRow(rowIndex, options = {}) {
  const index = Number(rowIndex);
  if (!Number.isInteger(index) || index < 0 || index >= dataViewDraft.length) return;
  if (dataViewDraft.length <= 1) {
    showToast('Keep at least one Data View entry.', true);
    return;
  }
  const focusedField = options.field || document.activeElement?.dataset?.dataField || 'product';
  dataViewDraft.splice(index, 1);
  renderDataViewTable();
  requestAnimationFrame(() => {
    const nextIndex = Math.min(index, dataViewDraft.length - 1);
    const nextRow = $(`[data-data-row="${nextIndex}"]`, $('#dataViewTableBody'));
    const nextCell = $(`[data-data-field="${focusedField}"]`, nextRow) || $$('[data-data-field]', nextRow)[0];
    focusDataViewCell(nextCell);
  });
  showToast('Data row deleted');
}

function handleDataViewKeyboard(event) {
  const dialog = $('#dataViewDialog');
  if (!dialog?.open) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    event.stopPropagation();
    closeDataViewWithoutApplying();
    return;
  }
  if ((event.key === 'Delete' || event.key === 'Backspace') && (event.ctrlKey || event.metaKey) && event.shiftKey && !event.isComposing) {
    const focusedRow = event.target.closest?.('[data-data-row]');
    if (!focusedRow) return;
    event.preventDefault();
    event.stopPropagation();
    deleteDataViewRow(Number(focusedRow.dataset.dataRow), { field:event.target.dataset?.dataField });
    return;
  }
  if (event.key === 'Enter' && event.ctrlKey && event.shiftKey && !event.isComposing) {
    event.preventDefault();
    event.stopPropagation();
    addDataViewEntry('barcode');
    return;
  }
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    event.stopPropagation();
    applyDataView();
    return;
  }
  const target = event.target.closest?.('[data-data-field]');
  if (!target) return;
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    moveDataViewFocus(target, 1);
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    moveDataViewFocus(target, -1);
  } else if (event.key === 'ArrowRight' && shouldMoveDataViewHorizontally(target, 1)) {
    event.preventDefault();
    moveDataViewFocusHorizontal(target, 1);
  } else if (event.key === 'ArrowLeft' && shouldMoveDataViewHorizontally(target, -1)) {
    event.preventDefault();
    moveDataViewFocusHorizontal(target, -1);
  }
}

function initDataAndCustomCanvasUI(){
  $('#openDataViewBtn')?.addEventListener('click', openDataView);
  $('#applyDataViewBtn')?.addEventListener('click', applyDataView);
  $('#dataViewDialog')?.addEventListener('cancel', event => { event.preventDefault(); closeDataViewWithoutApplying(); });
  $('#dataViewDialog')?.addEventListener('keydown', handleDataViewKeyboard, true);
  $('#dataViewDialog')?.addEventListener('pointerdown', event => {
    if (event.target !== $('#dataViewDialog')) return;
    event.preventDefault();
    const activeCell = dataViewEditableCells()[0];
    focusDataViewCell(activeCell);
  });
  $('#dataViewAddRowBtn')?.addEventListener('click', () => addDataViewEntry('barcode'));
  $('#dataViewAddQrRowBtn')?.addEventListener('click', () => addDataViewEntry('qr'));
  $('#dataViewAddBothRowBtn')?.addEventListener('click', () => addDataViewEntry('both'));
  $('#dataViewImportBtn')?.addEventListener('click', () => $('#productImportInput').click());
  $('#dataViewExportBtn')?.addEventListener('click', exportCurrentDataCSV);
  $('#closeCustomCanvasBtn')?.addEventListener('click',()=>$('#customCanvasDialog').close());$('#cancelCustomCanvasBtn')?.addEventListener('click',()=>$('#customCanvasDialog').close());$('#createCustomCanvasBtn')?.addEventListener('click',createCustomCanvasProject);$('#customCanvasDialog')?.addEventListener('click',event=>{if(event.target===$('#customCanvasDialog'))$('#customCanvasDialog').close();});
  $('#customCanvasPreset')?.addEventListener('change',event=>{if(event.target.value!=='custom'){const [w,h]=event.target.value.split('x').map(Number);$('#customCanvasWidth').value=w;$('#customCanvasHeight').value=h;const orientation=$('input[name="customCanvasOrientation"]:checked')?.value||'landscape';if(orientation==='portrait'&&w>h){$('#customCanvasWidth').value=h;$('#customCanvasHeight').value=w;}}updateCustomCanvasPreview();});
  ['customCanvasWidth','customCanvasHeight','customCanvasBackground','customCanvasBorderColor','customCanvasBorder'].forEach(id=>$(`#${id}`)?.addEventListener('input',updateCustomCanvasPreview));$$('input[name="customCanvasOrientation"]').forEach(radio=>radio.addEventListener('change',()=>{let w=Number($('#customCanvasWidth').value)||70,h=Number($('#customCanvasHeight').value)||40;const target=radio.value;if(target==='landscape'&&h>w)[w,h]=[h,w];if(target==='portrait'&&w>h)[w,h]=[h,w];$('#customCanvasWidth').value=w;$('#customCanvasHeight').value=h;updateCustomCanvasPreview();}));
}

function initCanvasPinchZoom(){
  const canvas=$('#canvasArea'),stage=$('#labelStage');if(!canvas||!stage)return;
  let pinch=null;
  const distance=touches=>Math.hypot(touches[0].clientX-touches[1].clientX,touches[0].clientY-touches[1].clientY);
  stage.addEventListener('touchstart',event=>{if(event.touches.length===2){event.preventDefault();pinch={distance:Math.max(1,distance(event.touches)),zoom:state.zoom};canvas.classList.add('gesture-active');clearSelection();}}, {passive:false});
  stage.addEventListener('touchmove',event=>{if(pinch&&event.touches.length===2){event.preventDefault();setZoom(pinch.zoom*(distance(event.touches)/pinch.distance));}}, {passive:false});
  const end=event=>{if(!event.touches||event.touches.length<2){pinch=null;canvas.classList.remove('gesture-active');}};stage.addEventListener('touchend',end,{passive:true});stage.addEventListener('touchcancel',end,{passive:true});
  canvas.addEventListener('wheel',event=>{if(event.ctrlKey||event.metaKey){event.preventDefault();setZoom(state.zoom*(event.deltaY<0?1.08:.92));}}, {passive:false});
}


function getEditableTextTarget(key) {
  const custom = customLayerById(key);
  if (custom?.type === 'text') {
    return { key, custom, field:'', value:String(custom.text || '') };
  }
  const layerInfo = (state.currentLayers || []).find(layer => layer.key === key);
  const field = layerInfo?.field || '';
  const inputId = dataFieldIds[field];
  const input = inputId ? $(`#${inputId}`) : null;
  if (!field || !input) return null;
  return { key, custom:null, field, input, value:String(input.value || '') };
}

function findEditableSvgText(group, value) {
  const nodes = $$('text', group);
  if (!nodes.length) return null;
  const normalized = String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const exact = nodes.find(node => String(node.textContent || '').trim().replace(/\s+/g, ' ').toLowerCase() === normalized);
  if (exact) return exact;
  return nodes.slice().sort((a,b) => {
    const ar = a.getBoundingClientRect(), br = b.getBoundingClientRect();
    return (br.width * br.height) - (ar.width * ar.height);
  })[0];
}

function closeInlineTextEditor(options = {}) {
  const session = state.inlineTextEditor;
  if (!session) return;
  const commit = options.commit !== false;
  const rerender = options.rerender !== false;
  const value = String(session.input.value ?? '').replace(/[\r\n]+/g, ' ');
  state.inlineTextEditor = null;
  session.textNode.style.visibility = session.originalVisibility;
  session.input.remove();
  if (commit) {
    if (session.target.custom) session.target.custom.text = value;
    else if (session.target.input) session.target.input.value = value;
    const inspectorInput = $('#selectedTextInput');
    if (inspectorInput && state.selectedElement === session.key) inspectorInput.value = value;
    setDesignDirty(true);
  }
  if (rerender) renderPreview();
}

function positionInlineTextEditor(session) {
  if (!session?.input?.isConnected || !session.textNode?.isConnected) return;
  const rect = session.textNode.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const anchor = session.textNode.getAttribute('text-anchor') || 'start';
  const width = Math.max(96, Math.min(window.innerWidth - 24, rect.width + 30));
  const height = Math.max(34, rect.height + 14);
  let left = rect.left - 15;
  if (anchor === 'middle') left = rect.left + rect.width / 2 - width / 2;
  if (anchor === 'end') left = rect.right - width + 15;
  session.input.style.left = `${Math.max(8, Math.min(window.innerWidth - width - 8, left))}px`;
  session.input.style.top = `${Math.max(8, Math.min(window.innerHeight - height - 8, rect.top - 7))}px`;
  session.input.style.width = `${width}px`;
  session.input.style.height = `${height}px`;
  session.input.style.fontSize = `${Math.max(14, rect.height * .72)}px`;
}

function beginInlineTextEdit(key) {
  closeInlineTextEditor({ commit:true, rerender:false });
  const svg = $('#previewMount svg');
  if (!svg) return;
  const group = $$('g[data-element]', svg).find(item => item.dataset.element === key);
  const target = getEditableTextTarget(key);
  if (!group || !target) {
    showToast('This layer has no directly editable text.', true);
    return;
  }
  const textNode = findEditableSvgText(group, target.value);
  if (!textNode) return;

  const input = document.createElement('input');
  input.type = 'text';
  input.className = 'inline-canvas-text-editor';
  input.value = target.value;
  input.setAttribute('aria-label', `Edit ${group.dataset.layerLabel || 'text'}`);
  input.spellcheck = false;

  const style = getComputedStyle(textNode);
  input.style.fontFamily = style.fontFamily || textNode.getAttribute('font-family') || 'Arial, sans-serif';
  input.style.fontWeight = style.fontWeight || textNode.getAttribute('font-weight') || '600';
  input.style.color = style.fill && style.fill !== 'none' ? style.fill : (textNode.getAttribute('fill') || '#111111');
  const colorNumbers = String(input.style.color).match(/[\d.]+/g)?.map(Number) || [];
  let perceivedLightness = 0;
  if (colorNumbers.length >= 3) perceivedLightness = colorNumbers[0] * .299 + colorNumbers[1] * .587 + colorNumbers[2] * .114;
  else if (/^#[0-9a-f]{6}$/i.test(input.style.color)) {
    const hex = input.style.color.slice(1);
    perceivedLightness = parseInt(hex.slice(0,2),16) * .299 + parseInt(hex.slice(2,4),16) * .587 + parseInt(hex.slice(4,6),16) * .114;
  }
  input.style.background = perceivedLightness > 190 ? 'rgba(24,24,27,.97)' : 'rgba(255,255,255,.97)';
  const anchor = textNode.getAttribute('text-anchor') || 'start';
  input.style.textAlign = anchor === 'middle' ? 'center' : anchor === 'end' ? 'right' : 'left';

  const session = {
    key, target, group, textNode, input,
    originalVisibility:textNode.style.visibility || ''
  };
  state.inlineTextEditor = session;
  textNode.style.visibility = 'hidden';
  document.body.appendChild(input);
  positionInlineTextEditor(session);

  input.addEventListener('input', () => {
    if ($('#selectedTextInput') && state.selectedElement === key) $('#selectedTextInput').value = input.value;
  });
  input.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Enter') {
      event.preventDefault();
      input.blur();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeInlineTextEditor({ commit:false });
    }
  }, true);
  input.addEventListener('blur', () => closeInlineTextEditor({ commit:true }));
  input.addEventListener('pointerdown', event => event.stopPropagation());
  requestAnimationFrame(() => {
    input.focus({ preventScroll:true });
    input.setSelectionRange(0, input.value.length);
  });
}

function initInlineTextEditing() {
  window.addEventListener('resize', () => {
    if (state.inlineTextEditor) positionInlineTextEditor(state.inlineTextEditor);
  });
  window.addEventListener('scroll', () => {
    if (state.inlineTextEditor) positionInlineTextEditor(state.inlineTextEditor);
  }, true);
  document.addEventListener('keydown', event => {
    if (!document.body.classList.contains('editor-active')) return;
    if (event.target?.classList?.contains('inline-canvas-text-editor') || event.target?.closest?.('dialog, input, textarea, select, button, [contenteditable=true]')) return;
    if ((event.key === 'Enter' || event.key === 'F2') && state.selectedElement) {
      const target = getEditableTextTarget(state.selectedElement);
      if (target) {
        event.preventDefault();
        beginInlineTextEdit(state.selectedElement);
      }
    }
  }, true);
}

function initAdvancedWorkspace(){
  loadAppSettings();applyAppSettings({skipZoom:true});
  initDataAndCustomCanvasUI();initCanvasPinchZoom();initInlineTextEditing();restoreEditorSidebarState();
  $('#sidebarToggleBtn')?.addEventListener('click', toggleEditorSidebar);
  $('#dashboardSettingsBtn')?.addEventListener('click',openSettingsDialog);$('#editorSettingsBtn')?.addEventListener('click',openSettingsDialog);$('#closeSettingsDialogBtn')?.addEventListener('click',()=>$('#settingsDialog').close());$('#saveSettingsBtn')?.addEventListener('click',saveAppSettings);$('#resetSettingsBtn')?.addEventListener('click',resetAppSettings);$('#settingsDialog')?.addEventListener('click',e=>{if(e.target===$('#settingsDialog'))$('#settingsDialog').close();});
  $$('.app-menu-button').forEach(button=>button.addEventListener('click',event=>{event.stopPropagation();const menu=button.closest('.app-menu');const opening=!menu.classList.contains('open');closeMenus();if(opening){menu.classList.add('open');state.menuOpen=button.dataset.menu;}}));
  $$('[data-menu-action]').forEach(button=>button.addEventListener('click',()=>runMenuAction(button.dataset.menuAction)));document.addEventListener('pointerdown',event=>{if(!event.target.closest('.app-menu'))closeMenus();});
  ['selectedBarcodeValueInput','selectedBarcodeTypeInput','selectedBarcodeColorInput','selectedBarcodeColor2Input','selectedBarcodeGradientInput','selectedBarcodeShowValueInput'].forEach(id=>{const el=$(`#${id}`);if(!el)return;el.addEventListener(el.type==='checkbox'||el.tagName==='SELECT'?'change':'input',()=>{const primary=customLayerById(state.selectedElement);if(!primary||primary.type!=='barcode')return;const targets=selectedKeys().map(key=>customLayerById(key)).filter(layer=>layer?.type==='barcode');const applyTo=id==='selectedBarcodeValueInput'?[primary]:(targets.length?targets:[primary]);applyTo.forEach(custom=>{if(id==='selectedBarcodeValueInput')custom.value=$('#selectedBarcodeValueInput').value;if(id==='selectedBarcodeTypeInput'){custom.barcodeType=$('#selectedBarcodeTypeInput').value;if(custom.barcodeType==='qr' && !custom.value)custom.value='https://www.akaoratechnologies.in';if(custom.barcodeType==='qr')custom.showValue=false;}if(id==='selectedBarcodeColorInput')custom.color=$('#selectedBarcodeColorInput').value;if(id==='selectedBarcodeColor2Input')custom.color2=$('#selectedBarcodeColor2Input').value;if(id==='selectedBarcodeGradientInput')custom.gradient=$('#selectedBarcodeGradientInput').checked;if(id==='selectedBarcodeShowValueInput')custom.showValue=$('#selectedBarcodeShowValueInput').checked;});setDesignDirty(true);renderPreview();});});

  ['selectedShapeTypeInput','selectedShapeFillInput','selectedShapeStrokeInput','selectedShapeStrokeWidthInput','selectedShapeRadiusInput','selectedShapeFilledInput'].forEach(id=>{const el=$(`#${id}`);if(!el)return;el.addEventListener(el.type==='checkbox'||el.tagName==='SELECT'||el.type==='number'?'change':'input',()=>{const primary=customLayerById(state.selectedElement);if(!primary||primary.type!=='shape')return;const targets=selectedKeys().map(key=>customLayerById(key)).filter(layer=>layer?.type==='shape');const applyTo=targets.length?targets:[primary];applyTo.forEach(shape=>{if(id==='selectedShapeTypeInput')shape.shapeType=$('#selectedShapeTypeInput').value;if(id==='selectedShapeFillInput')shape.fill=$('#selectedShapeFillInput').value;if(id==='selectedShapeStrokeInput')shape.stroke=$('#selectedShapeStrokeInput').value;if(id==='selectedShapeStrokeWidthInput')shape.strokeWidth=Number($('#selectedShapeStrokeWidthInput').value)||0;if(id==='selectedShapeRadiusInput')shape.radius=Number($('#selectedShapeRadiusInput').value)||0;if(id==='selectedShapeFilledInput')shape.filled=$('#selectedShapeFilledInput').checked;});setDesignDirty(true);renderPreview();});});

  const applyTypography=()=>{const keys=selectedKeys().length?selectedKeys():[state.selectedElement].filter(Boolean);keys.forEach(key=>{const info=state.currentLayers.find(layer=>layer.key===key);if(!info?.hasText&&customLayerById(key)?.type!=='text')return;const layer=getLayerState(state.template,key);layer.fontFamily=$('#selectedFontFamilyInput').value;layer.fontSize=Math.max(8,Number($('#selectedFontSizeInput').value)||38);layer.fontWeight=Number($('#selectedFontWeightInput').value)||600;layer.fontColor=$('#selectedFontColorInput').value;layer.letterSpacing=Number($('#selectedLetterSpacingInput').value)||0;});setDesignDirty(true);renderPreview();};
  ['selectedFontFamilyInput','selectedFontSizeInput','selectedFontWeightInput','selectedFontColorInput','selectedLetterSpacingInput'].forEach(id=>{const el=$(`#${id}`);if(el)el.addEventListener(el.tagName==='SELECT'||el.type==='number'?'change':'input',applyTypography);});
  $('#selectedTextBoldBtn')?.addEventListener('click',()=>{const layer=getLayerState(state.template,state.selectedElement);const current=Number($('#selectedFontWeightInput').value)||400;layer.fontWeight=current>=700?400:700;setDesignDirty(true);renderPreview();});
  $('#selectedTextItalicBtn')?.addEventListener('click',()=>{const layer=getLayerState(state.template,state.selectedElement);layer.fontStyle=layer.fontStyle==='italic'?'normal':'italic';setDesignDirty(true);renderPreview();});
  $('#selectedTextUnderlineBtn')?.addEventListener('click',()=>{const layer=getLayerState(state.template,state.selectedElement);layer.textDecoration=layer.textDecoration==='underline'?'none':'underline';setDesignDirty(true);renderPreview();});
  $('#resetTextStyleBtn')?.addEventListener('click',()=>{const layer=getLayerState(state.template,state.selectedElement);['fontFamily','fontSize','fontWeight','fontColor','letterSpacing','fontStyle','textDecoration'].forEach(key=>delete layer[key]);setDesignDirty(true);renderPreview();});
  ['selectedAssetTextInput','selectedAssetPrimaryInput','selectedAssetSecondaryInput'].forEach(id=>{const el=$(`#${id}`);if(!el)return;el.addEventListener('input',()=>{const asset=customLayerById(state.selectedElement);if(!asset||asset.type!=='asset')return;if(id==='selectedAssetTextInput')asset.text=el.value;if(id==='selectedAssetPrimaryInput')asset.primary=el.value;if(id==='selectedAssetSecondaryInput')asset.secondary=el.value;setDesignDirty(true);renderPreview();});});
  renderAssetLibrary();$('#assetSearchInput')?.addEventListener('input',event=>renderAssetLibrary(event.target.value));
  const canvas=$('#canvasArea');['dragenter','dragover'].forEach(name=>canvas.addEventListener(name,event=>{event.preventDefault();canvas.classList.add('drop-active');}));['dragleave','drop'].forEach(name=>canvas.addEventListener(name,event=>{event.preventDefault();if(name==='dragleave'&&canvas.contains(event.relatedTarget))return;canvas.classList.remove('drop-active');}));canvas.addEventListener('drop',event=>{const assetId=event.dataTransfer.getData('application/x-akaora-asset');if(assetId){const svg=$('#previewMount svg');const point=svg?svgPoint(svg,event.clientX,event.clientY):{};addPredefinedAsset(assetId,point);return;}const files=[...(event.dataTransfer.files||[])];const images=files.filter(file=>file.type.startsWith('image/'));if(images.length)addCustomImageFiles(images);const dataFile=files.find(file=>/\.(csv|tsv|txt|xlsx)$/i.test(file.name));if(dataFile)importProductFile(dataFile);const text=event.dataTransfer.getData('text/plain');if(!files.length&&text)addCustomTextLayer(text.slice(0,500));});
  canvas.addEventListener('click',event=>{if(event.target===canvas||event.target===$('#labelStage')||event.target===$('#previewMount'))clearSelection();});
  document.addEventListener('keydown',event=>{if(!document.body.classList.contains('editor-active')||['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;const mod=event.ctrlKey||event.metaKey;const key=event.key.toLowerCase();if(mod&&key==='a'){event.preventDefault();selectAllLayers();}else if(mod&&key==='c'){event.preventDefault();copySelection();}else if(mod&&key==='x'){event.preventDefault();cutSelection();}else if(mod&&key==='v'){event.preventDefault();pasteSelection();}else if(mod&&key==='d'){event.preventDefault();duplicateSelection();}else if(mod&&key==='z'&&!event.shiftKey){event.preventDefault();undoEditor();}else if((mod&&key==='y')||(mod&&event.shiftKey&&key==='z')){event.preventDefault();redoEditor();}else if(mod&&event.shiftKey&&key==='b'){event.preventDefault();toggleEditorSidebar();}else if(mod&&key==='n'){event.preventDefault();openCustomCanvasDialog();}else if(mod&&key==='o'){event.preventDefault();openSavedDesigns();}else if(event.key==='Escape'){event.preventDefault();clearSelection();closeMenus();}});
  ['input','change'].forEach(eventName=>document.addEventListener(eventName,event=>{if(!document.body.classList.contains('editor-active')||!event.target.closest('.app-shell'))return;if(event.target.matches('input,textarea,select'))setDesignDirty(true);},true));
  state.history=[];state.redoStack=[];pushHistorySnapshot();
}

function init() {
  initApplicationTheme();
  setEditorTool('select');
  renderMyWorksPanel();
  renderTemplates();
  renderRecords();
  wireEvents();
  syncPropertyOutputs();
  updateDimensions();
  setZoom(1);
  renderPreview();
  initProductWorkspace();
  initDashboard();
  initAdvancedWorkspace();
  showDashboard({ instant:true });
}

init();


// Enable offline installation when the app is served from HTTPS or localhost.
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {
      // The core application remains fully functional if service-worker registration is unavailable.
    });
  });
}

function setMobilePane(pane) {
  document.body.dataset.mobilePane = pane;
  document.querySelectorAll('[data-mobile-pane]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mobilePane === pane)));
  if (pane === 'canvas') requestAnimationFrame(() => { if (document.body.classList.contains('editor-active')) renderPreview(); });
}
document.querySelectorAll('[data-mobile-pane]').forEach(button => button.addEventListener('click', () => setMobilePane(button.dataset.mobilePane)));
