(() => {
  'use strict';
  const defaults = {
    J3:'Más 5 años',J4:'IB',J5:'X1',J6:'ENERO',J7:'NO',J8:0.5,J9:0,J10:0,J11:0,J12:1,J13:0,J14:0,J15:0,J16:0,
    J18:'NO',J19:'NO',J20:'NO',J21:0,J22:2000,J24:0,J25:0,J26:0,J27:0,J28:0,J30:0,J31:0,J32:0,J33:0
  };
  const fields = [
    {cell:'J3',label:'Tiempo en la empresa',group:'work',type:'select',options:['Menos 1 año','Menos 2 años','Más 2 años','Más 3 años','Más 5 años']},
    {cell:'J4',label:'Departamento',group:'work',type:'select',options:['IB','OB']},
    {cell:'J5',label:'Turno',group:'work',type:'select',options:Array.from({length:10},(_,i)=>`X${i+1}`)},
    {cell:'J6',label:'Mes de nómina',group:'work',type:'select',options:['ENERO','FEBRERO','MARZO','ABRIL','MAYO','JUNIO','JULIO','AGOSTO','SEPTIEMBRE','OCTUBRE','NOVIEMBRE','DICIEMBRE']},
    {cell:'J7',label:'¿Tienes reducción?',group:'work',type:'select',options:['NO','SI']},
    {cell:'J8',label:'Porcentaje de jornada',group:'work',type:'percent',min:0,max:100,step:1,suffix:'%'},
    {cell:'J9',label:'Festivos trabajados (mes anterior)',group:'month',type:'number',min:0,step:1},
    {cell:'J10',label:'Domingos rotativos',group:'month',type:'number',min:0,step:1},
    {cell:'J11',label:'Domingos no rotativos',group:'month',type:'number',min:0,step:1},
    {cell:'J12',label:'Personas incluidas en el seguro de salud',group:'month',type:'select',options:Array.from({length:8},(_,i)=>({value:i+1,label:`${i+1} ${i===0?'persona':'personas'}`}))},
    {cell:'J13',label:'Plan de pensiones',group:'month',type:'select',options:[{value:0,label:'NO'},{value:1,label:'SÍ'}]},
    {cell:'J14',label:'Horas extra',group:'month',type:'number',min:0,step:0.25},
    {cell:'J15',label:'IRPF',group:'month',type:'percent-number',min:0,max:100,step:0.1,suffix:'%'},
    {cell:'J16',label:'Edad',group:'month',type:'number',min:0,max:100,step:1},
    {cell:'J18',label:'¿Primera o segunda baja?',group:'leave',type:'select',options:['NO','SI']},
    {cell:'J19',label:'Maternidad / paternidad',group:'leave',type:'select',options:['NO','SI']},
    {cell:'J20',label:'Accidente laboral',group:'leave',type:'select',options:['NO','SI']},
    {cell:'J21',label:'Días de baja',group:'leave',type:'number',min:0,max:30,step:1},
    {cell:'J22',label:'Base reguladora',group:'leave',type:'number',min:0,step:0.01,suffix:'€'},
    {cell:'J24',label:'No retribuido (horas) mes anterior',group:'other',type:'number',min:0,step:0.25},
    {cell:'J25',label:'Días ECO mes anterior (LATE o NIGHT)',group:'other',type:'number',min:0,step:1},
    {cell:'J26',label:'Días de vacaciones laborales',group:'other',type:'number',min:0,step:1},
    {cell:'J27',label:'Días laborales de baja mes anterior',group:'other',type:'number',min:0,step:1},
    {cell:'J28',label:'Días no retribuidos',group:'other',type:'number',min:0,step:1},
    {cell:'J30',label:'Domingos rotativos (6 meses)',group:'other',type:'number',min:0,step:1},
    {cell:'J31',label:'Domingos no rotativos (6 meses)',group:'other',type:'number',min:0,step:1},
    {cell:'J32',label:'Plus nocturnidad (6 meses)',group:'other',type:'number',min:0,step:0.01,suffix:'€'},
    {cell:'J33',label:'Días laborales de baja (6 meses)',group:'other',type:'number',min:0,step:1}
  ];
  const groupTargets={work:'work-fields',month:'month-fields',leave:'leave-fields',other:'other-fields'};
  const currency=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
  let engine=null, payrollSheet=null, activeTab='earnings', calculationFailed=false;
  const el=id=>document.getElementById(id);
  const safe=(v)=>typeof v==='number'&&Number.isFinite(v);
  function displayValue(v){if(v===null||v===undefined||v==='')return '—';if(typeof v==='number')return currency.format(v);return String(v)}
  function getValue(ref){const m=ref.match(/^([A-Z]+)(\d+)$/);let col=0;for(const ch of m[1])col=col*26+ch.charCodeAt(0)-64;return engine.getCellValue({sheet:payrollSheet,row:Number(m[2])-1,col:col-1});}
  function cellError(v){return v&&typeof v==='object'&&('type'in v||'value'in v);}
  function makeField(f){
    const wrap=document.createElement('div');wrap.className='field';
    const label=document.createElement('label');label.htmlFor=`input-${f.cell}`;label.textContent=f.label;
    if(f.suffix){const s=document.createElement('span');s.className='suffix';s.textContent=f.suffix;label.appendChild(s)}
    const input=document.createElement(f.type==='select'?'select':'input');input.id=`input-${f.cell}`;input.dataset.cell=f.cell;
    if(f.type==='select'){
      f.options.forEach(o=>{const op=document.createElement('option');if(typeof o==='object'){op.value=String(o.value);op.textContent=o.label}else{op.value=o;op.textContent=o}input.appendChild(op)});
    }else{input.type='number';input.min=f.min??0;if(f.max!==undefined)input.max=f.max;input.step=f.step??'any'}
    const val=defaults[f.cell];input.value=f.type==='percent'?String(Math.round(val*100)):String(val);
    input.addEventListener('input',()=>{if(!engine)return;let raw=input.value;let v=raw;if(f.type==='percent')v=raw===''?0:Number(raw)/100;else if(f.type==='number'||f.type==='percent-number')v=raw===''?0:Number(raw);else if(f.type==='select'&&['J12','J13'].includes(f.cell))v=Number(raw);if(typeof v==='number'&&!Number.isFinite(v))return;engine.setCellContents({sheet:payrollSheet,row:Number(f.cell.slice(1))-1,col:9},[[v]]);refresh();});
    input.addEventListener('change',()=>{if(input.type!=='number'||f.type==='select')return;let n=Number(input.value);if(!Number.isFinite(n))n=0;if(f.min!==undefined)n=Math.max(f.min,n);if(f.max!==undefined)n=Math.min(f.max,n);input.value=String(n);if(engine){let v=f.type==='percent'?n/100:n;engine.setCellContents({sheet:payrollSheet,row:Number(f.cell.slice(1))-1,col:9},[[v]]);refresh();}});
    wrap.append(label,input);return wrap;
  }
  function buildFields(){fields.forEach(f=>el(groupTargets[f.group]).appendChild(makeField(f)))}
  function renderRows(){
    const rows=[];const start=activeTab==='earnings'?8:38;const end=activeTab==='earnings'?34:48;
    for(let r=start;r<=end;r++){
      const label=getValue(`C${r}`);const amount=getValue(`F${r}`);const quantity=getValue(`E${r}`);const unit=getValue(`D${r}`);
      if(String(label??'').toUpperCase().includes('SUB TOTAL'))continue;
      if(cellError(amount)||cellError(label))calculationFailed=true;
      // Etiquetas de respaldo tomadas de la hoja Nóminas R del Excel original.
      // Evitan que una referencia rota o vacía haga desaparecer conceptos.
      const fallbackLabels={
        17:'Plus Nocturnidad',
        18:'Plus Nocturnidad vacaci.',
        38:'P- Pensiones Empleado',
        39:'Ded. Especies',
        40:'Amazon Prime',
        41:'Contig. Comunes',
        42:'Cot. Desempleado',
        43:'Cot. MEI C.C',
        44:'Cot. Formaciones',
        45:'Cot. Horas Extras',
        46:'IRPF',
        47:'IRPF (ESP)',
        48:'OTROS'
      };
      const shownLabel=(cellError(label)||label===null||label===undefined||label==='')?(fallbackLabels[r]||'Concepto pendiente de revisar'):String(label);
      rows.push({label:shownLabel,quantity,unit,amount});
    }
    const tbody=el('payroll-rows');tbody.innerHTML='';
    if(!rows.length){tbody.innerHTML='<tr><td colspan="4" class="loading-cell">No hay conceptos en este apartado.</td></tr>';return;}
    rows.forEach(row=>{const tr=document.createElement('tr');const td1=document.createElement('td');td1.textContent=row.label;const td2=document.createElement('td');td2.className='numeric';td2.textContent=row.unit===null||row.unit===undefined?'—':(safe(row.unit)?currency.format(row.unit):String(row.unit));const td3=document.createElement('td');td3.className='numeric';td3.textContent=row.quantity===null||row.quantity===undefined?'—':(safe(row.quantity)?new Intl.NumberFormat('es-ES',{maximumFractionDigits:2}).format(row.quantity):String(row.quantity));const td4=document.createElement('td');td4.className='numeric amount';td4.textContent=safe(row.amount)?currency.format(row.amount):String(row.amount);tr.append(td1,td2,td3,td4);tbody.appendChild(tr)});
  }
  function refresh(){
    if(!engine)return;calculationFailed=false;
    const gross=getValue('F35'),deductions=getValue('F49'),net=getValue('F51');
    [['net-total',net],['net-total-bottom',net],['gross-total',gross],['deductions-total',deductions]].forEach(([id,v])=>el(id).textContent=cellError(v)?'Revisar':displayValue(v));
    const nEarn=Array.from({length:27},(_,i)=>getValue(`F${i+8}`)).filter(v=>safe(v)&&Math.abs(v)>0.000001).length;
    const nDed=Array.from({length:11},(_,i)=>getValue(`F${i+38}`)).filter(v=>safe(v)&&Math.abs(v)>0.000001).length;
    el('earnings-count').textContent=nEarn;el('deductions-count').textContent=nDed;
    el('table-total-label').textContent=activeTab==='earnings'?'Total devengos':'Total deducciones';el('table-total-value').textContent=displayValue(activeTab==='earnings'?gross:deductions);
    renderRows();
    const errors=[];
    for(let r=1;r<=51;r++)for(let c=1;c<=6;c++){const v=engine.getCellValue({sheet:payrollSheet,row:r-1,col:c-1});if(cellError(v))errors.push(v)}
    if(errors.length){el('notice').hidden=false;el('notice-text').textContent=`El motor ha detectado ${errors.length} celda(s) con error en el área de nómina. Revisa las fórmulas o referencias del libro original antes de utilizar el resultado.`;el('calculation-note').textContent='Se han detectado incidencias de cálculo. No tomes el importe como definitivo.'}
    else{el('notice').hidden=true;el('calculation-note').textContent='Cálculo actualizado automáticamente a partir de las fórmulas y datos del libro facilitado.'}
  }
  function initTabs(){document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{activeTab=btn.dataset.tab;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b===btn));refresh()}))}
  function reset(){fields.forEach(f=>{const input=el(`input-${f.cell}`);if(!input)return;input.value=f.type==='percent'?String(Math.round(defaults[f.cell]*100)):String(defaults[f.cell]);let v=defaults[f.cell];engine.setCellContents({sheet:payrollSheet,row:Number(f.cell.slice(1))-1,col:9},[[v]])});refresh()}

  function setControlsEnabled(enabled){
    document.querySelectorAll('.field input,.field select,#reset-btn,#print-btn').forEach(control=>{control.disabled=!enabled;});
  }
  async function loadFormulaEngine(){
    if(window.HyperFormula)return;
    const sources=[
      'https://cdn.jsdelivr.net/npm/hyperformula@3.4.0/dist/hyperformula.full.min.js',
      'https://unpkg.com/hyperformula@3.4.0/dist/hyperformula.full.min.js'
    ];
    for(const src of sources){
      await new Promise(resolve=>{
        const script=document.createElement('script');
        script.src=src;script.async=true;script.onload=resolve;script.onerror=resolve;
        document.head.appendChild(script);
      });
      if(window.HyperFormula)return;
    }
    throw new Error('No se pudo cargar el motor de cálculo. Comprueba tu conexión a Internet y vuelve a intentarlo.');
  }

  async function start(){
    buildFields();initTabs();setControlsEnabled(false);el('print-btn').addEventListener('click',()=>window.print());
    el('reset-btn').addEventListener('click',reset);
    try{
      await loadFormulaEngine();
      const response=await fetch('workbook-data.json');if(!response.ok)throw new Error('No se pudo leer el modelo de cálculo incluido.');
      const sheets=await response.json();
      engine=HyperFormula.buildFromSheets(sheets,{licenseKey:'gpl-v3',precisionRounding:10,smartRounding:false},[{name:'TRUE',expression:'=TRUE()'},{name:'FALSE',expression:'=FALSE()'}]);
      payrollSheet=engine.getSheetId('Nóminas R');if(payrollSheet===undefined)throw new Error('No se encuentra la hoja Nóminas R en el modelo.');
      setControlsEnabled(true);
      el('engine-status').classList.add('ready');el('engine-status').innerHTML='<span class="status-dot"></span><span>Motor de cálculo activo</span>';
      refresh();
    }catch(err){
      console.error(err);el('engine-status').classList.add('error');el('engine-status').innerHTML='<span class="status-dot"></span><span>No se pudo iniciar</span>';
      el('payroll-rows').innerHTML=`<tr><td colspan="4" class="loading-cell">${String(err.message||err)}</td></tr>`;
      el('notice').hidden=false;el('notice-text').textContent=String(err.message||err);
      el('calculation-note').textContent='No se han generado importes. No utilices resultados hasta resolver la incidencia.';
    }
  }
  start();
})();
