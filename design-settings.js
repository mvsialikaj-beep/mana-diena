(function initPlannerDesign() {
  'use strict';
  const storageKey = 'mana-ikdiena-design-v1';
  const root = document.documentElement;
  const panel = document.querySelector('.settings-panel');
  if (!panel) return;

  const sections = [
    ['page', 'Lapas fons', '#f5f6f4', '#142129'],
    ['header', 'Augšējā josla', '#fcfdfc', '#1d2a31'],
    ['motivation', 'Dienas impulss', '#f7f2e9', '#2d2c2a'],
    ['main', 'Uzdevumu saraksta panelis', '#ffffff', '#1d2a31'],
    ['categories', 'Kategoriju panelis', '#ffffff', '#1d2a31'],
    ['sidebar', 'Kalendāra un progresa panelis', '#ffffff', '#1d2a31'],
    ['priority', 'Prioritāšu sadaļa', '#fff9f5', '#352f2c'],
    ['regular', 'Pārējo darbu sadaļa', '#f7fafb', '#253840'],
    ['tasks', 'Uzdevumu kartītes', '#fcfdfd', '#23323a'],
    ['form', 'Uzdevuma pievienošanas logs', '#f7faf9', '#1d2a31'],
    ['notes', 'Piezīmes', '#fffdf5', '#283940'],
    ['namedays', 'Vārdadienas', '#fff8ec', '#342e29'],
    ['buttons', 'Pogas', '#f5f8f9', '#30424b'],
    ['accent', 'Aktīvās pogas un progress', '#2f6675', '#5d93a2'],
    ['text', 'Pamatteksts', '#23313d', '#eef3f5']
  ];
  const sectionKeys = new Set(sections.map(([key]) => key));
  const fineGroups = [
    ['Ieplānotie darbi', [
      ['scheduledSurface','Fona krāsa un gradients','#f5f8f9','#253840'],
      ['scheduledInk','Bloka virsraksts','#34424d','#edf3f5'],
      ['scheduledOutline','Ārējais bloka rāmis','#cbd9de','#526570'],
      ['scheduledHeaderOutline','Virsraksta iekšējais rāmis','#cbd9de','#526570'],
      ['scheduledTaskOutline','Uzdevumu kartīšu rāmis','#dce5e8','#4b606a']
    ]],
    ["Kalendārs un progress",[["calendarWidgetSurface","Kalendāra kartīte","#233849","#142330"],["clockSurface","Pulksteņa un laikapstākļu josla","#315a64","#182c43"],["calendarDaySurface","Kalendāra dienas","#233849","#142330"],["progressTrackSurface","Progresa joslas fons","#dce8ed","#314a55"],["progressFillSurface","Progresa joslas aizpildījums","#2f6675","#5d93a2"]]],["Lauki, kategoriju bloki un paneļi",[["fieldsSurface","Ievades lauki un izvēlnes","#ffffff","#23323a"],["filtersSurface","Uzdevumu filtru josla","#f5f8f9","#253840"],["categoryBlockSurface","Kategoriju bloki ar uzdevumiem","#f5f8f9","#253840"],["categoryBadgeSurface","Kategoriju atzīmes uzdevumos","#eef4f6","#2e424b"],["settingsSurface","Iestatījumu paneļi","#ffffff","#202b38"],["dialogSurface","Piezīmes logs","#ffffff","#23323a"],["calendarPopupSurface","Datuma izvēles logs","#ffffff","#23323a"]]],
    ['Uzdevumu kartītes', [
      ['taskSurface','Kartītes fons','#fcfdfd','#23323a'],
      ['taskInk','Nosaukums un apraksts','#263740','#e8f0f3'],
      ['taskOutline','Kartītes rāmis','#dce5e8','#4b606a'],
      ['taskTimeSurface','Laika atzīmes fons','#eaf4f7','#314a55'],
      ['taskTimeInk','Laika atzīmes teksts','#275365','#e4f3f7'],
      ['taskDone','Paveikta darba teksts','#82909a','#9caeb7'],
      ['taskCheck','Atzīmēta izvēles rūtiņa','#4f8190','#75a8b7']
    ]],
    ['Kategorijas', [
      ['categorySurface','Kategorijas fons','#eef4f6','#2e424b'],
      ['categoryInk','Kategorijas teksts','#34424d','#edf3f5'],
      ['categoryOutline','Kategorijas bloka rāmis','#cbd9de','#526570'],
      ['categoryDot','Kategorijas punkts','#8d99a2','#a9c1cb']
    ]],
    ['Kalendāra dienas', [
      ['holidaySurface','Svētku brīvdienu fons','#fceeee','#623b43'],
      ['holidayInk','Svētku brīvdienu datums','#b34c55','#ffdee1'],
      ['holidayOutline','Svētku brīvdienu rāmis','#c85b65','#d58c94'],
      ['observanceSurface','Atzīmējamo dienu fons','#e5effa','#29475f'],
      ['observanceInk','Atzīmējamo dienu datums','#275884','#e4f1ff'],
      ['observanceOutline','Atzīmējamo dienu rāmis','#8bb4d9','#7aa8ce'],
      ['weekendInk','Brīvdienas datums','#9daab0','#81949d'],
      ['todayOutline','Šodienas rāmis','#97bcc5','#9ac7d4'],
      ['selectedSurface','Izvēlētās dienas fons','#dceef2','#3b5661'],
      ['selectedInk','Izvēlētās dienas datums','#204f5d','#ffffff']
    ]],
    ['Citi rāmji', [
      ['cardOutline','Lielo paneļu rāmis','#e1e7e9','#40535b'],
      ['sectionOutline','Prioritāšu un darbu sadaļu rāmis','#d8e5eb','#4b6671']
    ]]
  ];
  const fineColors = fineGroups.flatMap(([,items])=>items);
  const frameDefaults = {scheduledHeaderBorder:1,scheduledHeaderRadius:9,scheduledHeaderBorderStyle:'solid',scheduledTaskBorder:1,scheduledTaskRadius:12,scheduledTaskBorderStyle:'solid',scheduledBorderStyle:'solid',scheduledBorder:1,scheduledRadius:12,taskBorder:1,categoryBorder:0,holidayBorder:0,cardBorder:1,sectionBorder:1,
    calendarShape:'default',taskRadius:12,categoryRadius:9,holidayRadius:10,taskShadow:'default',taskBorderStyle:'solid',categoryBorderStyle:'solid'};
  const fonts = {
    default: '',
    system: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    segoe: '"Segoe UI", system-ui, sans-serif',
    calibri: 'Calibri, "Segoe UI", sans-serif',
    aptos: 'Aptos, Calibri, sans-serif',
    helvetica: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    trebuchet: '"Trebuchet MS", sans-serif',
    cambria: 'Cambria, Georgia, serif',
    palatino: '"Palatino Linotype", Palatino, Georgia, serif',
    monospace: 'Consolas, Menlo, monospace',
    arial: 'Arial, Helvetica, sans-serif',
    verdana: 'Verdana, Geneva, sans-serif',
    tahoma: 'Tahoma, Geneva, sans-serif',
    georgia: 'Georgia, "Times New Roman", serif'
  };
  const weightFields = [
    ['headingWeight', 'headings', '700'],
    ['taskWeight', 'tasks', '700'],
    ['categoryWeight', 'categories', '700'],
    ['controlWeight', 'controls', '600'],
    ['bodyWeight', 'body', '400']
  ];
  const weightOptions = [
    ['300', 'Viegls'], ['400', 'Parasts'], ['500', 'Vidējs'], ['600', 'Pustrekns'],
    ['700', 'Trekns'], ['800', 'Ļoti trekns']
  ];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch {}
  if(saved.colors?.scheduled && !saved.fineColors?.scheduledSurface) {
    saved.fineColors={...saved.fineColors,scheduledSurface:saved.colors.scheduled};
  }
  if(saved.gradients?.scheduled && !saved.gradients?.scheduledSurface) {
    saved.gradients={...saved.gradients,scheduledSurface:saved.gradients.scheduled};
  }
  const settings = {
    season: ['off','auto','spring','summer','autumn','winter'].includes(saved.season)?saved.season:'off',
    seasonStrength: saved.seasonStrength==='expressive'?'expressive':'soft',
    font: Object.hasOwn(fonts, saved.font) ? saved.font : 'default',
    size: Number.isInteger(saved.size) && saved.size >= 14 && saved.size <= 22 ? saved.size : 16,
    density: ['normal', 'compact', 'roomy'].includes(saved.density) ? saved.density : 'normal',
    corners: Number.isInteger(saved.corners) && saved.corners >= 8 && saved.corners <= 24 ? saved.corners : 16,
    tracking: ['normal','roomy','wide'].includes(saved.tracking)?saved.tracking:'normal',
    lineHeight: ['normal','relaxed','wide'].includes(saved.lineHeight)?saved.lineHeight:'normal',
    colors: {}, fineColors: {}, frames: {...frameDefaults}
  };
  for (const [key, , initial] of weightFields) {
    settings[key] = weightOptions.some(([value]) => value === String(saved[key])) ? String(saved[key]) : initial;
  }
  for (const [key] of sections) {
    const value = saved.colors?.[key];
    if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) settings.colors[key] = value;
  }
  for (const [key] of fineColors) {
    const value = saved.fineColors?.[key];
    if (typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)) settings.fineColors[key] = value;
  }
  for (const [key, initial] of Object.entries(frameDefaults)) {
    const value=saved.frames?.[key];
    const max=key==='holidayBorder'?4:key.endsWith('Border')?5:key==='holidayRadius'?18:24;
    if (typeof initial==='number' && Number.isInteger(value) && value>=0 && value<=max) settings.frames[key]=value;
    if (typeof initial==='string' && (key==='calendarShape'?['default','round','soft','square','custom']:key==='taskShadow'?['default','none','soft','strong']:['solid','dashed','dotted']).includes(value)) settings.frames[key]=value;
  }

  const details = document.createElement('details');
  details.className = 'sideblock design-settings';
  details.id = 'designSettings';
  const summary = document.createElement('summary');
  summary.textContent = 'Dizaina pielāgošana';
  details.append(summary);
  const content = document.createElement('div');
  content.className = 'design-settings-content';
  details.append(content);
  panel.querySelector('summary').insertAdjacentElement('afterend', details);

  const typography = document.createElement('details');
  typography.className = 'design-typography';
  const typographyTitle = document.createElement('summary');
  typographyTitle.textContent = 'Fonts un izkārtojums';
  typography.append(typographyTitle);
  if(typeof window!=='undefined')window.PLANNER_HISTORY?.mount(content);
  content.append(typography);
  let controls = typography;
  const addHeading = title => {
    const heading = document.createElement('h4');
    heading.textContent = title;
    controls.append(heading);
  };
  const addSelect = (label, key, options) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'design-control';
    wrapper.textContent = label;
    const select = document.createElement('select');
    select.id = 'design-' + key;
    for (const [value, text] of options) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = text;
      select.append(option);
    }
    select.value = settings[key];
    select.addEventListener('change', () => {
      settings[key] = select.value;
      apply(); persist();
    });
    wrapper.append(select);
    controls.append(wrapper);
  };
  const addRange = (label, key, min, max, suffix) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'design-control';
    const title = document.createElement('span');
    const output = document.createElement('output');
    output.textContent = settings[key] + suffix;
    title.textContent = label + ' ';
    title.append(output);
    const input = document.createElement('input');
    input.id = 'design-' + key;
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.step = '1';
    input.value = settings[key];
    input.addEventListener('input', () => {
      settings[key] = Number(input.value);
      output.textContent = input.value + suffix;
      apply(); persist();
    });
    wrapper.append(title, input);
    controls.append(wrapper);
  };

  const seasonGroup=document.createElement('details');seasonGroup.className='design-subgroup season-settings';const seasonTitle=document.createElement('summary');seasonTitle.textContent='Gadalaika tematika';seasonGroup.append(seasonTitle);content.append(seasonGroup);controls=seasonGroup;
  addSelect('Tematika','season',[['off','Bez tematikas'],['auto','Automātiski pēc gadalaika'],['spring','Pavasaris'],['summer','Vasara'],['autumn','Rudens'],['winter','Ziema']]);
  addSelect('Akcentu izteiksmīgums','seasonStrength',[['soft','Maigi akcenti'],['expressive','Izteiktāki akcenti']]);
  const seasonDescription=document.createElement('p');seasonDescription.className='season-description';seasonDescription.textContent='Sezonāli akcenti fonā, pulksteņa blokā un pie dienas impulsa. Priekšskatījums redzams uzreiz.';seasonGroup.append(seasonDescription);controls=typography;
  addHeading('Teksts un izkārtojums');
  addSelect('Fonts', 'font', [
    ['default', 'Noklusētais'], ['system', 'Sistēmas fonts'], ['arial', 'Arial'],
    ['verdana', 'Verdana'], ['tahoma', 'Tahoma'], ['georgia', 'Georgia'], ['segoe','Segoe UI'], ['calibri','Calibri'], ['aptos','Aptos'], ['helvetica','Helvetica'], ['trebuchet','Trebuchet MS'], ['cambria','Cambria'], ['palatino','Palatino'], ['monospace','Consolas / Menlo']
  ]);
  addRange('Teksta lielums', 'size', 14, 22, ' px');
  const fontSample = document.createElement('p');
  fontSample.textContent = 'Ātrais brūnais lapsēns. Ģ, ķ, ļ, ņ, š, ž.';
  fontSample.className = 'font-sample';
  typography.append(fontSample);
  const fontShortcut = document.querySelector('#fontOpen');
  if (fontShortcut) {
    const close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'Aizvērt';
    fontShortcut.setAttribute('aria-controls',details.id);
    fontShortcut.setAttribute('aria-expanded','false');
    function hidePanel() {
      details.open = false;
      details.classList.remove('design-floating');
      summary.classList.remove('design-panel-heading');
      close.remove();
      panel.querySelector('summary').insertAdjacentElement('afterend',details);
      fontShortcut.setAttribute('aria-expanded','false');
      fontShortcut.focus({preventScroll:true});
    }
    close.addEventListener('click', event => {event.preventDefault();hidePanel()});
    summary.addEventListener('click', event => {
      if(details.classList.contains('design-floating')) event.preventDefault();
    });
    details.addEventListener('keydown', event => {
      if(event.key==='Escape' && details.classList.contains('design-floating')) hidePanel();
    });
    fontShortcut.onclick = () => {
      if(details.classList.contains('design-floating')) return hidePanel();
      document.body.append(details);
      details.classList.add('design-floating');
      summary.classList.add('design-panel-heading');
      summary.append(close);
      details.open = true;
      details.scrollTop = 0;
      fontShortcut.setAttribute('aria-expanded','true');
      close.focus({preventScroll:true});
    };
  }
  addSelect('Burtu atstarpes','tracking',[['normal','Parastas'],['roomy','Brīvākas'],['wide','Plašas']]);
  addSelect('Rindstarpa','lineHeight',[['normal','Parasta'],['relaxed','Brīvāka'],['wide','Plaša']]);
  addHeading('Teksta biezums');
  addSelect('Virsraksti', 'headingWeight', weightOptions);
  addSelect('Uzdevumu nosaukumi', 'taskWeight', weightOptions);
  addSelect('Kategoriju nosaukumi', 'categoryWeight', weightOptions);
  addSelect('Pogas un lauku nosaukumi', 'controlWeight', weightOptions);
  addSelect('Apraksti un pārējais teksts', 'bodyWeight', weightOptions);
  addSelect('Atstarpes', 'density', [
    ['normal', 'Parastās'], ['compact', 'Mazākas'], ['roomy', 'Plašākas']
  ]);
  addRange('Stūru noapaļojums', 'corners', 8, 24, ' px');
  controls = content;
  addHeading('Sadaļu krāsas');
  const grid = document.createElement('div');
  grid.className = 'design-color-grid';
  content.append(grid);
  const colorInputs = new Map();

  const gradientControls = new Map();
  const refreshGradientPreviews = [];
  const gradients = Object.create(null);
  function gradientBackground(first, gradient) {
    const clamp=(value,max)=>Math.min(max,Math.max(0,Number(value)||0));
    const start=clamp(gradient.start ?? 0,100);
    const finish=Math.max(start,clamp(gradient.finish ?? 100,100));
    return 'linear-gradient('+clamp(gradient.angle,360)+'deg,'+first+' '+start+'%,'+gradient.end+' '+finish+'%)';
  }
  function addEyedropper(input,container) {
    if(typeof window==='undefined'||typeof window.EyeDropper!=='function')return;
    const button=document.createElement('button');
    button.type='button';
    button.textContent='Pipete';
    button.style.gridColumn='1 / -1';
    button.style.width='auto';
    button.addEventListener('click',()=>{
      document.getElementById('screenColorPicker')?.remove();
      const bar=document.createElement('div');
      bar.id='screenColorPicker';
      bar.setAttribute('role','group');
      bar.setAttribute('aria-label','Ekrāna krāsas izvēle');
      bar.style.cssText='position:fixed;inset:12px auto auto 12px;max-width:calc(100vw - 24px);z-index:10000;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:12px;border-radius:12px;background:#18283a;color:white;box-shadow:0 4px 20px #0005';
      const hint=document.createElement('span');
      hint.textContent='Aizritini līdz vajadzīgajai krāsai.';
      const pick=document.createElement('button');
      pick.type='button';
      pick.textContent='Paņemt krāsu';
      const cancel=document.createElement('button');
      cancel.type='button';
      cancel.textContent='Atcelt';
      cancel.onclick=()=>bar.remove();
      pick.onclick=async()=>{
        try {
          bar.style.visibility='hidden';
          const {sRGBHex}=await new window.EyeDropper().open();
          input.value=sRGBHex;
          input.dispatchEvent(new Event('input',{bubbles:true}));
          bar.remove();
        } catch(error) {
          bar.style.visibility='';
          if(error.name!=='AbortError') hint.textContent='Pipeti neizdevās atvērt. Mēģini vēlreiz.';
        }
      };
      const calendar=document.createElement('button');
      calendar.type='button';
      calendar.textContent='Uz kalendāru';
      calendar.onclick=()=>{
        document.getElementById('calendarGlance')?.scrollIntoView({block:'center'});
        pick.focus({preventScroll:true});
      };
      bar.append(hint,calendar,pick,cancel);
      document.body.append(bar);
      pick.focus({preventScroll:true});
    });
    container.append(button);
  }
  function addGradient(key, input, reset, row) {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Krāsa un gradients';
    const end = document.createElement('input');
    end.type = 'color';
    end.setAttribute('aria-label','Gradienta otrā krāsa');
    function number(label,min,max,value) {
      const field=document.createElement('label');
      field.textContent=label;
      const control=document.createElement('input');
      control.type='number'; control.min=min; control.max=max; control.value=value;
      field.append(control);
      return {field,control};
    }
    const angle=number('Leņķis °',0,360,135);
    const start=number('Pirmā krāsa %',0,100,0);
    const finish=number('Otrā krāsa %',0,100,100);
    const preview=document.createElement('div');
    preview.style.minHeight='28px';
    preview.style.borderRadius='6px';
    preview.style.flexBasis='100%';
    const clear = document.createElement('button');
    clear.type='button'; clear.textContent='Vienkrāsains';
    const savedGradient = saved.gradients?.[key];
    if (/^#[0-9a-f]{6}$/i.test(savedGradient?.end || '') && /^\d{1,3}$/.test(savedGradient?.angle) && Number(savedGradient.angle)<=360) gradients[key]=savedGradient;
    end.value=gradients[key]?.end || input.value;
    angle.control.value=gradients[key]?.angle ?? 135;
    start.control.value=gradients[key]?.start ?? 0;
    finish.control.value=gradients[key]?.finish ?? 100;
    refreshGradientPreviews.push(() => {
      preview.style.background=gradientBackground(input.value, gradients[key] || {end:end.value,angle:angle.control.value,start:start.control.value,finish:finish.control.value});
    });
    details.open=!!gradients[key];
    if (gradients[key]) reset.disabled=false;
    function change() {
      gradients[key]={end:end.value,angle:angle.control.value,start:start.control.value,finish:finish.control.value};
      reset.disabled=false;
      apply(); persist();
    }
    function remove() { delete gradients[key]; reset.disabled=!(settings.colors[key] || settings.fineColors[key]); apply(); persist(); }
    end.addEventListener('input',change);
    for(const {control} of [angle,start,finish]) control.addEventListener('input',change);
    clear.addEventListener('click',remove);
    reset.addEventListener('click',remove);
    const gradientLabel=document.createElement('strong');
    gradientLabel.className='rgb-gradient-label';
    gradientLabel.textContent='Gradients';
    details.append(summary,gradientLabel,preview,end,angle.field,start.field,finish.field,clear,reset);
    if(typeof attachRgbPicker==='function') attachRgbPicker(input,details,summary);
    addEyedropper(input,details);
    addEyedropper(end,details);
    row.append(details);
    gradientControls.set(key,input);
  }
  for (const [key, label, light, dark] of sections) {
    const row = document.createElement('div');
    row.className = 'design-color-row';
    const name = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'color';
    input.id = 'design-color-' + key;
    input.value = settings.colors[key] || (root.dataset.theme === 'dark' ? dark : light);
    name.htmlFor = input.id;
    name.textContent = label;
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.textContent = 'Atjaunot sākotnējo krāsu';
    reset.title = 'Atjaunot sākotnējo krāsu: ' + label;
    reset.setAttribute('aria-label', reset.title);
    reset.disabled = !settings.colors[key];
    input.addEventListener('input', () => {
      settings.colors[key] = input.value;
      reset.disabled = false;
      apply(); persist();
    });
    reset.addEventListener('click', () => {
      delete settings.colors[key];
      input.value = root.dataset.theme === 'dark' ? dark : light;
      reset.disabled = true;
      apply(); persist();
    });
    row.append(name, input, reset);
    grid.append(row);
    colorInputs.set(key, { input, light, dark, reset });
    if(key!=='text') addGradient(key,input,reset,row);
    else addEyedropper(input,row);
  }
  const fineInputs = new Map();
  let scheduledDesignGroup;
  addHeading('Detalizētas krāsas un rāmji');
  for (const [title, items] of fineGroups) {
    const group=document.createElement('details');group.className='design-subgroup';
    const heading=document.createElement('summary');heading.textContent=title;group.append(heading);
    if(title==='Ieplānotie darbi') scheduledDesignGroup=group;
    const rows=document.createElement('div');rows.className='design-color-grid';group.append(rows);content.append(group);
    for (const [key,label,light,dark] of items) {
      const row=document.createElement('div');row.className='design-color-row';
      const name=document.createElement('label');name.textContent=label;
      const input=document.createElement('input');input.type='color';input.id='design-fine-'+key;
      input.value=settings.fineColors[key]||(root.dataset.theme==='dark'?dark:light);name.htmlFor=input.id;
      const reset=document.createElement('button');reset.type='button';reset.textContent='Atjaunot sākotnējo krāsu';
      reset.title='Atjaunot sākotnējo krāsu: '+label;reset.setAttribute('aria-label',reset.title);
      reset.disabled=!settings.fineColors[key];
      input.addEventListener('input',()=>{settings.fineColors[key]=input.value;reset.disabled=false;apply();persist()});
      reset.addEventListener('click',()=>{delete settings.fineColors[key];input.value=root.dataset.theme==='dark'?dark:light;reset.disabled=true;apply();persist()});
      row.append(name,input,reset);rows.append(row);fineInputs.set(key,{input,light,dark,reset});
      if(key.endsWith('Surface')) addGradient(key,input,reset,row);
      else addEyedropper(input,row);
    }
  }
  const frameGroup=document.createElement('details');frameGroup.className='design-subgroup';
  const frameHeading=document.createElement('summary');frameHeading.textContent='Rāmji un stūri';frameGroup.append(frameHeading);
  const frameBody=document.createElement('div');frameBody.className='design-frame-grid';frameGroup.append(frameBody);content.append(frameGroup);
  const frameControls=new Map();
  const frameFields=[
    ['taskBorder','Uzdevuma rāmja biezums',0,5],['categoryBorder','Kategorijas bloka rāmja biezums',0,5],
    ['holidayBorder','Svētku dienas rāmja biezums',0,4],['cardBorder','Paneļa rāmja biezums',0,5],
    ['scheduledHeaderBorder','Virsraksta iekšējā rāmja biezums',0,5],['scheduledHeaderRadius','Virsraksta iekšējā rāmja stūri',0,24],
    ['scheduledTaskBorder','Uzdevumu kartīšu rāmja biezums',0,5],['scheduledTaskRadius','Uzdevumu kartīšu stūri',0,24],
    ['scheduledBorder','Ārējā bloka rāmja biezums',0,5],['scheduledRadius','Ieplānoto darbu stūri',0,24],
    ['sectionBorder','Sadaļas rāmja biezums',0,5],['taskRadius','Uzdevuma stūri',0,24],
    ['categoryRadius','Kategorijas stūri',0,24],['holidayRadius','Kalendāra dienas stūri',0,18]
  ];
  for(const [key,label,min,max] of frameFields){
    const wrap=document.createElement('label');wrap.className='design-control';
    const title=document.createElement('span');title.textContent=label+' ';
    const output=document.createElement('output');output.textContent=settings.frames[key]+' px';title.append(output);
    const input=document.createElement('input');input.id='design-frame-'+key;input.type='range';
    input.min=min;input.max=max;input.step='1';input.value=settings.frames[key];
    input.addEventListener('input',()=>{settings.frames[key]=Number(input.value);output.textContent=input.value+' px';apply();persist()});
    wrap.append(title,input);(key.startsWith('scheduled')?scheduledDesignGroup:frameBody).append(wrap);frameControls.set(key,{input,output});
  }
  for(const [key,label,options] of [
    ['calendarShape','Kalendāra datumu forma',[['default','Noklusētā'],['round','Apļi / ovāli'],['soft','Noapaļoti taisnstūri'],['square','Taisni stūri'],['custom','Pielāgoti stūri (slīdnis)']]],
    ['scheduledHeaderBorderStyle','Virsraksta iekšējā rāmja līnija',[['solid','Vienlaidu'],['dashed','Pārtraukta'],['dotted','Punktota']]],
    ['scheduledTaskBorderStyle','Uzdevumu kartīšu rāmja līnija',[['solid','Vienlaidu'],['dashed','Pārtraukta'],['dotted','Punktota']]],
    ['scheduledBorderStyle','Ārējā bloka rāmja līnija',[['solid','Vienlaidu'],['dashed','Pārtraukta'],['dotted','Punktota']]],
    ['taskBorderStyle','Uzdevuma rāmja līnija',[['solid','Vienlaidu'],['dashed','Pārtraukta'],['dotted','Punktota']]],
    ['categoryBorderStyle','Kategorijas rāmja līnija',[['solid','Vienlaidu'],['dashed','Pārtraukta'],['dotted','Punktota']]],
    ['taskShadow','Uzdevuma ēna',[['default','Noklusētā'],['none','Bez ēnas'],['soft','Viegla'],['strong','Izteikta']]]
  ]){
    const wrap=document.createElement('label');wrap.className='design-control';wrap.textContent=label;
    const select=document.createElement('select');select.id='design-frame-'+key;
    for(const [value,text] of options){const option=document.createElement('option');option.value=value;option.textContent=text;select.append(option)}
    select.value=settings.frames[key];select.addEventListener('change',()=>{settings.frames[key]=select.value;apply();persist()});
    wrap.append(select);(key.startsWith('scheduled')?scheduledDesignGroup:frameBody).append(wrap);frameControls.set(key,{input:select});
  }
  const resetAll = document.createElement('button');
  resetAll.type = 'button';
  resetAll.id = 'designReset';
  resetAll.textContent = 'Atjaunot sākotnējo dizainu';
  resetAll.addEventListener('click', () => {
    settings.season='off';settings.seasonStrength='soft';content.querySelector('#design-season').value='off';content.querySelector('#design-seasonStrength').value='soft';
    settings.font = 'default'; settings.size = 16;
    settings.tracking='normal';content.querySelector('#design-tracking').value='normal';
    settings.lineHeight='normal';content.querySelector('#design-lineHeight').value='normal';
    settings.density = 'normal'; settings.corners = 16;
    for (const [key, , initial] of weightFields) {
      settings[key] = initial;
      content.querySelector('#design-' + key).value = initial;
    }
    for(const key of Object.keys(gradients)) delete gradients[key];
    settings.colors = {};settings.fineColors={};settings.frames={...frameDefaults};
    content.querySelector('#design-font').value = 'default';
    content.querySelector('#design-density').value = 'normal';
    for (const key of ['size', 'corners']) {
      const input = content.querySelector('#design-' + key);
      input.value = settings[key];
      input.closest('label').querySelector('output').textContent = settings[key] + (key === 'size' ? ' px' : ' px');
    }
    for (const [key, {input, light, dark, reset}] of colorInputs) {
      input.value = root.dataset.theme === 'dark' ? dark : light;
      reset.disabled = true;
    }
    for (const {input,light,dark,reset} of fineInputs.values()) {input.value=root.dataset.theme==='dark'?dark:light;reset.disabled=true}
    for(const [key,{input,output}] of frameControls){input.value=frameDefaults[key];if(output)output.textContent=frameDefaults[key]+' px'}
    apply(); persist();
  });
  content.append(resetAll);

  function inkFor(hex) {
    const values = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
    const luminance = .2126 * values[0] + .7152 * values[1] + .0722 * values[2];
    return luminance > .179 ? '#17242b' : '#ffffff';
  }
  function apply() {
    if(typeof window!=='undefined')window.PLANNER_SEASONS?.apply(settings.season,settings.seasonStrength);
    root.toggleAttribute('data-design-font', settings.font !== 'default');
    root.style.setProperty('--design-font', fonts[settings.font] || 'Arial, Helvetica, sans-serif');
    root.toggleAttribute('data-design-size', settings.size !== 16);
    root.style.setProperty('--design-size', settings.size + 'px');
    for (const [key, attribute, initial] of weightFields) {
      root.toggleAttribute('data-design-weight-' + attribute, settings[key] !== initial);
      root.style.setProperty('--design-weight-' + attribute, settings[key]);
    }
    root.dataset.designTracking=settings.tracking;
    root.dataset.designLineHeight=settings.lineHeight;
    root.dataset.designDensity = settings.density;
    root.toggleAttribute('data-design-corners', settings.corners !== 16);
    root.style.setProperty('--design-corners', settings.corners + 'px');
    for (const [key] of sections) {
      if (!sectionKeys.has(key)) continue;
      const color = settings.colors[key];
      const attribute = 'data-design-' + key;
      root.toggleAttribute(attribute, !!color);
      if (color) {
        root.style.setProperty('--design-' + key, color);
        root.style.setProperty('--design-' + key + '-ink', inkFor(color));
      } else {
        root.style.removeProperty('--design-' + key);
        root.style.removeProperty('--design-' + key + '-ink');
      }
    }
    for(const [key] of fineColors){
      const color=settings.fineColors[key],attr='data-fine-'+key.toLowerCase();
      root.toggleAttribute(attr,!!color);
      if(color)root.style.setProperty('--fine-'+key,color);
      else root.style.removeProperty('--fine-'+key);
      if(color && key.endsWith('Surface')) root.style.setProperty('--fine-'+key+'-ink',inkFor(color));
      else root.style.removeProperty('--fine-'+key+'-ink');
    }
    for(const [kind,surface,ink] of [['task','taskSurface','taskInk'],['category','categorySurface','categoryInk'],['holiday','holidaySurface','holidayInk'],['observance','observanceSurface','observanceInk']]){
      const value=settings.fineColors[ink]||(settings.fineColors[surface]?inkFor(settings.fineColors[surface]):'');
      root.toggleAttribute('data-fine-'+kind+'-readable',!!value);
      if(value)root.style.setProperty('--fine-'+kind+'-readable',value);
      else root.style.removeProperty('--fine-'+kind+'-readable');
    }
    for(const [key,initial] of Object.entries(frameDefaults)){
      const value=settings.frames[key];root.toggleAttribute('data-frame-'+key.toLowerCase(),value!==initial);
      root.style.setProperty('--frame-'+key,typeof value==='number'?value+'px':value);
    }
    root.dataset.calendarShape=settings.frames.calendarShape;
    root.dataset.frameTaskshadow=settings.frames.taskShadow;
    for(const [key,input] of gradientControls){
      const gradient=gradients[key];
      root.toggleAttribute('data-gradient-'+key.toLowerCase(),!!gradient);
      if(gradient) root.style.setProperty('--gradient-'+key,gradientBackground(input.value,gradient));
      else root.style.removeProperty('--gradient-'+key);
    }
    refreshGradientPreviews.forEach(refresh=>refresh());
  }
  function persist() {
    try { const before=localStorage.getItem(storageKey),after=JSON.stringify({...settings, gradients});localStorage.setItem(storageKey,after);if(typeof window!=='undefined')window.PLANNER_HISTORY?.record(storageKey,before,after,'Dizains'); } catch {}
    if(typeof window!=='undefined') window.dispatchEvent(new Event('planner-appearance-change'));
  }
  const themeObserver = new MutationObserver(() => {
    for (const [key, {input, light, dark, reset}] of colorInputs) {
      if (!settings.colors[key]) input.value = root.dataset.theme === 'dark' ? dark : light;
    }
    for(const [key,{input,light,dark}] of fineInputs){if(!settings.fineColors[key])input.value=root.dataset.theme==='dark'?dark:light}
    apply();
  });
  themeObserver.observe(root, {attributes:true, attributeFilter:['data-theme']});
  if(typeof window!=='undefined') window.reloadPlannerDesign=()=>{
    themeObserver.disconnect();
    details.remove();
    initPlannerDesign();
  };
  if(typeof window!=='undefined')window.PLANNER_HISTORY?.register(storageKey,()=>{const floating=details.classList.contains('design-floating'),wasOpen=details.open,scroll=details.scrollTop;window.reloadPlannerDesign();const restored=document.getElementById('designSettings');if(floating)document.getElementById('fontOpen').click();else if(restored)restored.open=wasOpen;if(restored)restored.scrollTop=scroll;window.dispatchEvent(new Event('planner-appearance-change'))});
  apply();
})();
