/* Focused workspace navigation. Existing app.js remains the source of truth for label operations. */
(() => {
  'use strict';
  const one = (selector, root=document) => root.querySelector(selector);
  const all = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const body = document.body;
  const dialog = one('#studioCommandDialog');
  const input = one('#studioCommandInput');
  const list = one('#studioCommandList');
  const canvas = one('#canvasArea');
  const preview = one('#previewMount');
  const inspectorTabs = all('.inspector-tabs button[data-inspector-panel]');
  const mobile = () => matchMedia('(max-width:720px)').matches;
  let lastInspector = 'props', scope = '', highlighted = 0, previousFocus = null;
  const panelAction = (name) => {
    if (name === 'canvas') { setPane('canvas'); return; }
    if (name === 'tools') { setPane('tools'); return; }
    switchInspectorPanel(name); setPane('right');
  };
  function syncDock() {
    const pane = body.dataset.studioPane || 'canvas';
    all('[data-studio-pane]').forEach(b => b.setAttribute('aria-pressed', String(pane === 'right' ? b.dataset.studioPane === lastInspector : b.dataset.studioPane === pane)));
    const toggle = one('#sidebarToggleBtn');
    if (toggle) toggle.setAttribute('aria-pressed', String(pane !== 'tools'));
  }
  function fitPreview() {
    if (!body.classList.contains('editor-active') || !canvas.clientWidth || !canvas.clientHeight) return;
    const svg = preview.querySelector('svg');
    if (!svg) return;
    const box = svg.viewBox.baseVal;
    if (!box.width || !box.height) return;
    const cs = getComputedStyle(canvas);
    const availableW = Math.max(40, canvas.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 2);
    const availableH = Math.max(40, canvas.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - 2);
    const width = Math.max(1, Math.floor(Math.min(availableW, availableH * box.width / box.height, 1250)));
    if (preview.style.getPropertyValue('--studio-fit-width') !== `${width}px`) preview.style.setProperty('--studio-fit-width', `${width}px`);
  }
  let fitPending = false;
  function scheduleFit() {
    if (fitPending) return; fitPending=true;
    requestAnimationFrame(() => { fitPending=false; fitPreview(); if (state.inlineTextEditor) positionInlineTextEditor(state.inlineTextEditor); });
  }
  function setPane(pane) {
    body.dataset.studioPane = pane;
    body.classList.remove('editor-sidebar-hidden');
    syncDock(); scheduleFit();
  }
  const originalShowEditor = showEditor;
  showEditor = function(panel='products') {
    originalShowEditor(panel);
    setPane(mobile() && !['batch','print'].includes(panel) ? 'canvas' : 'tools');
  };
  const originalQuickAction=handleDashboardQuickAction;
  handleDashboardQuickAction=function(action){originalQuickAction(action);if(mobile() && ['a4','barcode','batch','import'].includes(action))setPane('tools');};
  const originalSwitchInspector = switchInspectorPanel;
  switchInspectorPanel = function(name) {
    originalSwitchInspector(name); lastInspector=name;
    if (body.classList.contains('editor-active')) setPane('right');
    else syncDock();
  };
  const originalSwitchPanel = switchPanel;
  switchPanel = function(name) {
    originalSwitchPanel(name);
    if (body.classList.contains('editor-active')) setPane('tools');
  };
  toggleEditorSidebar = function(){setPane(body.dataset.studioPane === 'tools' ? 'canvas' : 'tools');};
  all('[data-studio-pane]').forEach(b => b.addEventListener('click', () => panelAction(b.dataset.studioPane)));
  inspectorTabs.forEach(b => b.addEventListener('click', syncDock));
  one('#studioCloseLeft').addEventListener('click', () => setPane('canvas'));
  one('#studioCloseRight').addEventListener('click', () => setPane('canvas'));
  one('#studioFitBtn').addEventListener('click', () => {setZoom(1); scheduleFit(); canvas.scrollTo(0,0);});
  one('#studioEditSelectionBtn').addEventListener('click', () => panelAction('props'));
  for(const id of ['#editorSelectToolBtn','#editorHandToolBtn'])one(id).addEventListener('click',()=>{if(mobile())setPane('canvas');});
  one('#studioNewDashboard').addEventListener('click', () => openCustomCanvasDialog());
  all('[data-studio-command]').forEach(b => b.addEventListener('click', () => {
    const action = b.dataset.studioCommand;
    // New layers are visible in the editor. The original add-layer functions open their properties.
    if (action.startsWith('add-') && mobile()) setPane('canvas');
    runMenuAction(action);
  }));
  // Allow the old application to perform a complete render while the new layout fits the actual viewport.
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(scheduleFit).observe(canvas);
  new MutationObserver(scheduleFit).observe(preview,{childList:true});
  new MutationObserver(() => {
    const selected = one('#selectedLayerBadge').textContent.trim();
    const caption = one('.studio-canvas-caption span');
    caption.textContent = selected && selected !== 'None' ? `Selected: ${selected}` : 'Click an element to select it';
    one('#studioEditSelectionBtn').title = selected && selected !== 'None' ? `Edit ${selected}` : 'Open properties';
  }).observe(one('#selectedLayerBadge'),{childList:true,characterData:true,subtree:true});
  window.addEventListener('resize', scheduleFit);
  const symbols = {
    File:'<path d="M6 3h8l4 4v14H6zM14 3v5h5"/>', Edit:'<path d="m4 16 12-12 4 4L8 20H4zM13 7l4 4"/>', Insert:'<path d="M12 5v14M5 12h14"/>', Data:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 10v10M15 10v10"/>', View:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', Layer:'<path d="m12 3 9 5-9 5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>', Workspace:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/>', Export:'<path d="M12 16V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/>', Settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3"/>'
  };
  function svgFor(group) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${symbols[group] || symbols.Workspace}</svg>`; }
  const commands = [];
  all('#editorMenubar .app-menu').forEach(menu => {
    const group = one('.app-menu-button',menu)?.textContent.trim() || 'Tools';
    all('[data-menu-action]',menu).forEach(b => {
      const key=b.dataset.menuAction;
      const label=one('strong',b)?.textContent.trim() || one('span',b)?.textContent.trim() || b.textContent.trim();
      const hint=one('kbd',b)?.textContent.trim() || '';
      const category = /^(export-|print$)/.test(key) ? 'Export' : key === 'settings' || key === 'theme' ? 'Settings' : group;
      commands.push({key,label,group:category,hint,description:one('small',b)?.textContent.trim()||'',run:() => runMenuAction(key)});
    });
  });
  const extras = [
    ['products','Barcode products','Workspace','product label shop name bulk',()=>{switchPanel('products');setPane('tools');}],
    ['templates','Browse label templates','Workspace','template library',()=>{switchPanel('templates');setPane('tools');}],
    ['details','Editable label content','Workspace','edit data text details',()=>{switchPanel('data');setPane('tools');}],
    ['batch','Batch records','Workspace','serial numbers generate import',()=>{switchPanel('batch');setPane('tools');}],
    ['print-preview','Preview print sheet','Export','A4 labels print preview',()=>openSheetPreview()],
    ['print-setup','Print setup and paper size','Export','A4 sheet layout margins rows',()=>{switchPanel('print');setPane('tools');}],
    ['assets','Asset library','Workspace','symbols stickers badges illustrations',()=>panelAction('assets')],
    ['focus','Focus on canvas','Workspace','hide panels fullscreen',()=>setPane('canvas')],
    ['fit-canvas','Fit canvas to view','View','zoom reset',()=>{setZoom(1);scheduleFit();}],
    ['select-tool','Select and move','Edit','pointer cursor',()=>setEditorTool('select')],
    ['hand-tool','Pan canvas','View','hand move',()=>setEditorTool('hand')],
    ['reset-layout','Reset template layout','Edit','restore original position',()=>one('#resetLayoutBtn').click()],
    ['help','Help and keyboard shortcuts','Settings','guide instructions',()=>openDashboardHelp()],
    ['theme-toggle','Switch light / dark mode','Settings','theme appearance',()=>one('#themeToggleBtn').click()],
    ['save-exit','Save and return to dashboard','File','done close exit',()=>one('#doneDesignBtn').click()]
  ];
  extras.forEach(([key,label,group,description,run])=>commands.push({key,label,group,description,run,hint:''}));
  const order=['Workspace','Insert','Edit','Data','Layer','Export','File','View','Settings'];
  const preferred=['add-barcode','add-qr','add-text','open-data-view','show-props','show-layers','assets','print-setup','export-pdf','export-svg','export-png','print','save','settings'];
  function visibleCommands() {
    const q=input.value.trim().toLowerCase();
    const terms=q.split(/\s+/).filter(Boolean);
    return commands.filter(c => (!scope || scope === c.group) && terms.every(t => `${c.label} ${c.description||''} ${c.group} ${c.key}`.toLowerCase().includes(t))).sort((a,b) => {
      if (!q && !scope) { const ai=preferred.indexOf(a.key),bi=preferred.indexOf(b.key); if ((ai>=0)!==(bi>=0)) return ai>=0?-1:1; if(ai>=0&&bi>=0)return ai-bi; }
      return order.indexOf(a.group)-order.indexOf(b.group) || a.label.localeCompare(b.label);
    });
  }
  let rows=[];
  function choose(command) {
    dialog.close();
    command.run();
  }
  function highlight(index, scroll=false) {
    highlighted=Math.max(0,Math.min(rows.length-1,index));
    rows.forEach((r,i)=>r.classList.toggle('is-highlighted',i===highlighted));
    if (scroll && rows[highlighted]) rows[highlighted].scrollIntoView({block:'nearest'});
  }
  function renderCommands() {
    const result=visibleCommands(); rows=[]; list.replaceChildren();
    if (!result.length) { const e=document.createElement('div');e.className='studio-command-empty';e.textContent='No matching tools. Try another word.';list.append(e);return; }
    let previousGroup='';
    result.forEach((c,i)=>{
      // Popular commands remain at the top; category labels make every secondary action discoverable.
      const group=!input.value.trim()&&!scope&&preferred.includes(c.key)?'Frequently used':c.group;
      if(group!==previousGroup){const h=document.createElement('div');h.className='studio-command-group';h.textContent=group;list.append(h);previousGroup=group;}
      const row=document.createElement('button');row.type='button';row.className='studio-command-row';
      row.innerHTML=svgFor(c.group);
      const label=document.createElement('span');label.className='studio-command-label';label.textContent=c.label;row.append(label);
      const hint=document.createElement('small');hint.textContent=c.hint||c.group;row.append(hint);
      row.addEventListener('click',()=>choose(c));row.addEventListener('pointerenter',()=>highlight(i));rows.push(row);list.append(row);
    });
    highlight(0);list.scrollTop=0;
  }
  function openCommands(group='') {
    if (!body.classList.contains('editor-active')) return;
    scope=group;previousFocus=document.activeElement;
    one('#studioCommandTitle').textContent=group==='Export'?'Export & print':'Find anything';
    one('.studio-command-head p').textContent=group==='Export'?'Choose your output format or print setup.':'Search any tool, action or setting.';
    input.value='';input.placeholder=group==='Export'?'Find an export option...':'Search e.g. barcode, print, layers...';
    renderCommands();if(!dialog.open)dialog.showModal();input.focus();
  }
  one('#studioFindBtn').addEventListener('click',()=>openCommands());
  one('#studioMoreBtn').addEventListener('click',()=>openCommands());
  one('#studioExportBtn').addEventListener('click',()=>openCommands('Export'));
  one('#studioCommandClose').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{if(previousFocus && previousFocus.isConnected && document.activeElement===body)previousFocus.focus();});
  input.addEventListener('input',renderCommands);
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();highlight(highlighted+(e.key==='ArrowDown'?1:-1),true);}else if(e.key==='Enter'){e.preventDefault();rows[highlighted]?.click();}});
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&body.classList.contains('editor-active')){e.preventDefault();openCommands();}
    // Keep Escape native for dialog closing; don't accidentally edit or deselect artwork while searching.
  });
  syncDock();
})();
