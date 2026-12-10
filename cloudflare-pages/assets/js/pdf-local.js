'use strict';
// PDF 1.4 compact writer: text selectable, paginated US Letter, tables and raster evidence.
window.SGLocalPDF = (() => {
  const enc = new TextEncoder();
  const ascii = s => enc.encode(s);
  const cp = {'€':128,'‚':130,'ƒ':131,'„':132,'…':133,'†':134,'‡':135,'ˆ':136,'‰':137,'Š':138,'‹':139,'Œ':140,'Ž':142,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,'™':153,'š':154,'›':155,'œ':156,'ž':158,'Ÿ':159,'→':62,'≤':60,'≥':62,'✓':43};
  const clean = v => String(v ?? '').replace(/\s+/g,' ').trim() || 'Pendiente de registro';
  const date = v => v ? new Date(`${v}T00:00:00`).toLocaleDateString('es-CL') : 'Pendiente de registro';
  const amount = provider => {
    const raw=provider?.cost!==undefined&&provider.cost!==null&&String(provider.cost).trim()!==''?provider.cost:provider?.monthlyCost;
    const value=Number.parseFloat(String(raw??'').replace(',','.'));
    return Number.isFinite(value)?value:null;
  };
  const money = value => {
    if(value===undefined||value===null||value==='')return 'Pendiente de registro';
    const amount=Number.parseFloat(String(value).replace(',','.'));
    return Number.isFinite(amount)?`${amount.toFixed(2).replace('.',',')} USD`:'Pendiente de registro';
  };
  const annualAmount = provider => amount(provider)===null?null:amount(provider)*12;
  const hex = s => '<' + Array.from(clean(s), c => (cp[c] ?? (c.charCodeAt(0) <= 255 ? c.charCodeAt(0) : 63)).toString(16).padStart(2,'0')).join('') + '>';

  async function make(state, getFiles) {
    const W = 612, H = 792, L = 42.55, R = W-L;
    const pages = [], contentsIndex = [];
    let page, y, section = 'Portada';
    const ctx = document.createElement('canvas').getContext('2d');

    const red='0.933 0 0', ink='0 0 0';
    async function raster(src, type='image/jpeg'){
      const image=new Image();
      image.src=src;
      await image.decode();
      const canvas=document.createElement('canvas');
      canvas.width=image.naturalWidth;
      canvas.height=image.naturalHeight;
      const context=canvas.getContext('2d',{alpha:false});
      context.fillStyle='#fff';
      context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,type,.97));
      if(!blob)throw new Error('No se pudo preparar una imagen del informe.');
      return {bytes:new Uint8Array(await blob.arrayBuffer()),width:canvas.width,height:canvas.height};
    }
    const branding=await Promise.all(['encabezado.png','franja.jpg','contraportada.png'].map(name=>raster('assets/img/inacap/'+name)));
    function placeImage(name, x, bottom, width, height){
      page.ops.push(`q ${width} 0 0 ${height} ${x} ${bottom} cm /${name} Do Q`);
    }
    function text(s, x, yy, size=9.5, bold=false, color='0 0 0') {
      page.ops.push(`${color} rg BT /${bold ? 'F2' : 'F1'} ${size} Tf 1 0 0 1 ${x} ${yy} Tm ${hex(s)} Tj ET`);
    }
    function rect(x, yy, w, h, color) { page.ops.push(`${color} rg ${x} ${yy} ${w} ${h} re f`); }
    function line(x1, yy1, x2, yy2, color='0.82 0.86 0.89') {
      page.ops.push(`${color} RG ${x1} ${yy1} m ${x2} ${yy2} l S`);
    }
    function newPage(nextSection) {
      if (nextSection) section = nextSection;
      page = {ops:[], images:[], links:[]};
      pages.push(page);
      const headerHeight=W*branding[0].height/branding[0].width;
      placeImage('Brand1',0,H-headerHeight,W,headerHeight);
      placeImage('Brand2',0,0,W,W*branding[1].height/branding[1].width);
      y=H-headerHeight-35;
      if(section!=='0. Portada'&&section!=='Contraportada')text(section,L,y+18,8,true,red);
    }
    function startSection(label,title,reserve=150){
      if(y-reserve<58)newPage(label);
      else section=label;
      contentsIndex.push({title,number:pages.length});
      heading(title);
    }
    function webLink(value){
      try{const url=new URL(value);return ['https:','http:'].includes(url.protocol)?url.href:'';}
      catch{return '';}
    }
    function linkLine(value,x,baseline,size,url){
      text(value,x,baseline,size,false,url?'0.06 0.29 0.58':ink);
      if(!url)return;
      ctx.font=`${size}px Arial`;
      const end=Math.min(R,x+ctx.measureText(value).width);
      page.links.push({rect:[x,baseline-3,end,baseline+size],url});
    }
    function wrap(s, width, size=9, bold=false) {
      ctx.font = `${bold ? 'bold ' : ''}${size}px Arial`;
      const words = clean(s).split(/\s+/);
      const lines = [];
      let line = '';
      for (const word of words) {
        if (ctx.measureText(word).width <= width) {
          const next = line ? line + ' ' + word : word;
          if (ctx.measureText(next).width <= width) line = next;
          else { if (line) lines.push(line); line = word; }
        } else {
          let rest = word;
          if (line) { lines.push(line); line = ''; }
          while (ctx.measureText(rest).width > width) {
            let cut = 1;
            while (cut < rest.length && ctx.measureText(rest.slice(0,cut+1)).width <= width) cut++;
            lines.push(rest.slice(0,cut));
            rest = rest.slice(cut);
          }
          if (rest) line = rest;
        }
      }
      if (line) lines.push(line);
      return lines.length ? lines : ['—'];
    }
    function ensure(height) { if (y - height < 58) newPage(); }
    function heading(label, size=18) {
      const lines=wrap(label,R-L,size,true);
      ensure(lines.length*(size+4)+40);
      for(const lineText of lines){text(lineText,L,y,size,true,red);y-=size+4;}
      line(L,y+4,R,y+4,red);
      y-=16;
    }
    function subheading(label) {
      ensure(62);
      text(label,L,y,14,true,red);
      y-=21;
    }
    function paragraph(label, size=11, url=null) {
      for (const ln of wrap(label,R-L,size)) {
        ensure(size+5);
        linkLine(ln,L,y,size,url);
        y-=size+3.2;
      }
      y-=6;
    }
    function threeBlocks(items) {
      for(const item of items){
        subheading(item.label);
        paragraph(item.value);
      }
    }
    function progress(percent) {
      ensure(38);
      text(`Avance registrado: ${percent}%`,L,y,9,true,'0.09 0.29 0.40');
      y-=10;
      rect(L,y,R-L,8,'0.89 0.92 0.94');
      rect(L,y,(R-L)*percent/100,8,'0.933 0 0');
      y-=20;
    }
    function schedule(planning) {
      const tasks=(planning?.tasks||[]).filter(x=>x.startDate||x.endDate);
      if(!tasks.length) { paragraph('No se registraron fechas de inicio o término; el cronograma permanece pendiente.'); return; }
      const parse=v=>v?new Date(`${v}T00:00:00`).getTime():null;
      const dated=tasks.flatMap(x=>[parse(x.startDate),parse(x.endDate)].filter(Boolean));
      if(!dated.length) return;
      const min=Math.min(...dated), max=Math.max(...dated);
      const span=Math.max(max-min,86400000);
      function scheduleHeading(){
        ensure(64);
        text('Cronograma registrado',L,y,12,true,red);
        y-=16;
        text('Rojo: completada  ·  Azul: otros estados',L,y,10);
        y-=15;
        const startLabel=date(new Date(min).toISOString().slice(0,10));
        const endLabel=date(new Date(max).toISOString().slice(0,10));
        text(`${startLabel} a ${endLabel}`,L+46,y,9,true);
        text('Inicio / término',R-127,y,9,true);
        y-=16;
      }
      scheduleHeading();
      tasks.forEach(x=>{
        const start=parse(x.startDate)||parse(x.endDate), end=parse(x.endDate)||parse(x.startDate);
        if(!start) return;
        const pageBefore=pages.length;
        ensure(24);
        if(pages.length!==pageBefore)scheduleHeading();
        const left=L+46+((start-min)/span)*(R-L-192);
        const width=Math.max(8,((end-start)/span)*(R-L-192)+6);
        text(clean(x.id),L,y,7,true,'0 0 0');
        rect(left,y-2,width,6,x.status==='Completada'?'0.933 0 0':'0.39 0.49 0.62');
        text(`${date(x.startDate)} → ${date(x.endDate)}`,R-127,y-3,9,false,'0.34 0.44 0.51');
        y-=20;
      });
      y-=8;
    }
    function table(headers, rows, widths, options={}) {
      if(headers.length>=6&&rows.length){
        for(const row of rows){
          const titleLines=wrap([row[0],row[1]].filter(Boolean).join(' · '),R-L,11,true);
          const fields=headers.slice(2).flatMap((label,index)=>{
            const value=clean(row[index+2]);
            const url=webLink(value.match(/https?:\/\/[^\s]+/)?.[0]);
            return wrap(`${label}: ${value}`,R-L,11).map(line=>({line,url}));
          });
          const height=titleLines.length*15+fields.length*14+24;
          const sectionLabel=row===rows[0]?options.heading:null;
          ensure((height<=470?height:78)+(sectionLabel?30:0));
          if(sectionLabel)subheading(sectionLabel);
          line(L,y+11,R,y+11,'0.82 0.82 0.82');
          for(const titleLine of titleLines){
            ensure(18);
            text(titleLine,L,y,11,true,red);
            y-=15;
          }
          for(const field of fields){
            ensure(17);
            linkLine(field.line,L,y,11,field.url);
            y-=14;
          }
          y-=8;
        }
        return;
      }
      if (!rows.length) rows=[Array(headers.length).fill('Sin registros ingresados.')];
      const available=R-L;
      const requested=widths.reduce((s,w)=>s+(Number(w)||0),0);
      if(requested!==available) widths=widths.map(w=>available*(Number(w)||0)/requested);
      const font = 10;
      const pad = options.pad || 4;
      const headerFont=10, headerLeading=12;
      const headerLines=headers.map((value,i)=>wrap(value,widths[i]-pad*2,headerFont,true));
      const headerHeight=Math.max(19,...headerLines.map(lines=>lines.length*headerLeading+6));
      let headerShown = false;
      ensure(headerHeight+font*3+pad*2);
      function drawHeader() {
        ensure(headerHeight+4);
        let x=L;
        headers.forEach((h,i)=>{
          rect(x,y-headerHeight,widths[i],headerHeight,'0.68 0.02 0.04');
          let hy=y-(headerHeight-headerLines[i].length*headerLeading)/2-headerFont;
          headerLines[i].forEach(ln=>{text(ln,x+pad,hy,headerFont,true,'1 1 1');hy-=headerLeading});
          x+=widths[i];
        });
        y-=headerHeight;
        headerShown=true;
      }
      drawHeader();
      rows.forEach((row,rowIndex)=>{
        const lines=row.map((v,i)=>wrap(clean(v),widths[i]-pad*2,font,i===0));
        const maxLines=Math.max(...lines.map(value=>value.length),1);
        let offset=0;
        while(offset<maxLines){
          if(!headerShown)drawHeader();
          let lineCapacity=Math.floor((y-58-pad*2)/(font+2.4));
          if(lineCapacity<1){newPage();drawHeader();lineCapacity=Math.floor((y-58-pad*2)/(font+2.4));}
          if(offset===0&&maxLines>lineCapacity&&maxLines<=36){newPage();drawHeader();lineCapacity=Math.floor((y-58-pad*2)/(font+2.4));}
          const count=Math.min(maxLines-offset,lineCapacity);
          const height=count*(font+2.4)+pad*2;
          const top=y;
          let x=L;
          widths.forEach((w,i)=>{
            rect(x,y-height,w,height,options.alt && rowIndex%2===1?'0.96 0.98 0.99':'1 1 1');
            line(x,top,x,top-height,'0.80 0.85 0.88');
            let yy=top-pad-font;
            lines[i].slice(offset,offset+count).forEach(ln=>{text(ln,x+pad,yy,font,i===0,'0 0 0');yy-=font+2.4});
            x+=w;
          });
          line(R,top,R,top-height,'0.80 0.85 0.88');
          line(L,top-height,R,top-height,'0.80 0.85 0.88');
          y-=height;
          offset+=count;
          if(offset<maxLines){newPage();drawHeader();}
        }
      });
      y-=16;
    }

    // 0. Portada
    newPage('0. Portada');
    contentsIndex.push({title:'0. Portada',number:1});
    const meta=state.meta;
    y=H-222;
    for(const [label,size] of [[meta.reportTitle,18],[meta.reportSubtitle,14]]){
      for(const ln of wrap(label,R-L,size,true)){
        ctx.font=`bold ${size}px Arial`;
        text(ln,(W-ctx.measureText(ln).width)/2,y,size,true,red);
        y-=size+7;
      }
    }
    y-=9;
    line(L,y,R,y,red);
    y-=30;
    [
      ['Nombre',meta.student],['Carrera',meta.career],['Asignatura',meta.course],
      ['Profesor',meta.instructor],['Fecha',new Date().toLocaleDateString('es-CL')],
      ['Número de lista',meta.listNumber],['Evaluación',meta.assessment],
      ['Institución y sede',[meta.institution,meta.campus].filter(Boolean).join(' · ')],
      ['Modalidad',meta.modality],['Entrega registrada',date(meta.dueDate)],
      ['URL del sistema',meta.systemUrl],['URL del repositorio',meta.repositoryUrl]
    ].forEach(([label,value])=>paragraph(`${label.toUpperCase()}: ${clean(value)}`,11,label.startsWith('URL')?webLink(value):null));
    if(meta.summary)paragraph(meta.summary);

    newPage('Índice');
    heading('Índice');
    const indexPage=page, indexTop=y;

    // 1. Planificación
    newPage('1. Planificación y gestión');
    startSection('1. Planificación y gestión','1. Planificación y gestión');
    const tasks=state.planning?.tasks||[], milestones=state.planning?.milestones||[];
    const done=tasks.filter(x=>x.status==='Completada').length;
    progress(tasks.length ? Math.round(done/tasks.length*100) : 0);
    subheading('Hitos');
    table(['Hito','Entregable','Fecha','Estado'],milestones.map(x=>[x.title,x.deliverable,date(x.dueDate),`${x.status||'Pendiente'} · ${tasks.filter(t=>t.milestone===x.id&&t.status==='Completada').length}/${tasks.filter(t=>t.milestone===x.id).length} tareas`]),[112,185,65,105],{font:7.1,alt:true});
    subheading('Plan de trabajo');
    table(['ID','Tarea','Rol','Responsable','Inicio','Término','Dependencia','Estado'],tasks.map(x=>[x.id,[x.title,x.description].filter(Boolean).join(' — '),x.role,x.owner||'Pendiente de asignación',date(x.startDate),date(x.endDate),x.dependency||'Pendiente de registro',x.status||'Pendiente']),[36,130,61,71,50,50,55,48],{font:6.25,alt:true});
    schedule(state.planning);

    // 2. Problemática
    startSection('2. Problemática y requerimientos','2. Problemática, características clave y requerimientos');
    subheading('Contexto operativo');
    paragraph(state.problem.context||'Pendiente de registro');
    paragraph('Procesos afectados: '+(state.problem.processes||'Pendiente de registro'));
    paragraph('Necesidades críticas: '+(state.problem.criticalNeeds||'Pendiente de registro'));
    subheading('Actores');
    table(['Actor','Rol','Interés / responsabilidad'],(state.problem.actors||[]).map(x=>[x.name,x.role,x.interest]),[150,100,261],{font:7.2,alt:true});
    subheading('Características clave');
    table(['Característica','Descripción','Implicancia'],(state.problem.characteristics||[]).map(x=>[x.name,x.description,x.designImpact]),[115,205,191],{font:7,alt:true});
    subheading('Requerimientos RF/RNF');
    table(['ID','Tipo','Descripción','Prioridad','Aceptación','NIST','Estado'],(state.problem.requirements||[]).map(x=>[x.id,x.type,x.description,x.priority,x.acceptance,x.control,x.status]),[43,65,174,50,92,47,40],{font:6.15,alt:true});
    subheading('Dependencias y limitaciones');
    table(['Tipo','Nombre','Impacto / mitigación'],[
      ...(state.problem.dependencies||[]).map(x=>['Dependencia',x.name,x.impact||x.owner||'Pendiente de registro']),
      ...(state.problem.limitations||[]).map(x=>['Limitación',x.name,`${x.impact||'Pendiente de registro'}${x.mitigation?' · Mitigación: '+x.mitigation:''}`])
    ],[70,145,296],{font:6.8,alt:true});

    // 3. Cloud
    startSection('3. Alternativas cloud','3. Alternativas cloud y selección');
    table(['Proveedor','Servicios','Seguridad','Disponibilidad','Costo','Fuente / fecha','Beneficios','Limitaciones','Riesgos'],(state.cloud?.alternatives||[]).map(x=>[
      x.provider,x.services,x.security,x.availability,x.cost?`${x.cost} ${x.currency||''}`:'Pendiente de cotización',
      `${date(x.quoteDate)} · ${x.sourceUrl||'Pendiente de fuente'}`,x.benefits||'Pendiente de registro',x.limitations||'Pendiente de registro',x.risks||'Pendiente de registro'
    ]),[45,75,68,61,54,75,49,42,42],{font:5.55,alt:true});
    subheading('Costos mensuales consolidados');
    const alternatives=state.cloud?.alternatives||[];
    const provider=(id,name)=>alternatives.find(item=>item.id===id)||alternatives.find(item=>item.provider===name)||{};
    const awsCost=provider('CLOUD-AWS','AWS'),azureCost=provider('CLOUD-AZURE','Microsoft Azure'),gcpCost=provider('CLOUD-GCP','Google Cloud Platform');
    table(['Concepto','AWS','Microsoft Azure','Google Cloud'],[
      ['Cotización base',money(awsCost.baseCost),money(azureCost.baseCost),money(gcpCost.baseCost)],
      ['IPv4 pública adicional',money(awsCost.publicIpv4Cost),money(azureCost.publicIpv4Cost),money(gcpCost.publicIpv4Cost)],
      ['Snapshots adicionales',money(awsCost.snapshotCost),'Incluidos en la base',money(gcpCost.snapshotCost)],
      ['Total mensual',money(amount(awsCost)),money(amount(azureCost)),money(amount(gcpCost))],
      ['Total anual',money(annualAmount(awsCost)),money(annualAmount(azureCost)),money(annualAmount(gcpCost))]
    ],[105,137,137,137],{font:6.5,alt:true});
    subheading('Desglose de la base de Azure');
    const azureParts=azureCost.components||{};
    table(['Máquinas virtuales','Discos','Snapshots incluidos','Cotización base'],[
      [money(azureParts.virtualMachines),money(azureParts.disks),money(azureParts.snapshots),money(azureCost.baseCost)]
    ],[130,109,140,132]);
    paragraph('Azure: IPv4 adicional provisional. La base ya incluye snapshots.');
    subheading('Configuración de infraestructura');
    const config=(item,key,suffix='')=>item?.[key]===undefined||item?.[key]===null||item?.[key]===''?'Pendiente de registro':`${item[key]}${suffix}`;
    table(['Característica','AWS','Microsoft Azure','Google Cloud'],[
      ['Tipo de instancia',config(awsCost,'instanceType'),config(azureCost,'instanceType'),config(gcpCost,'instanceType')],
      ['RAM por instancia',config(awsCost,'memoryGiB',' GiB'),config(azureCost,'memoryGiB',' GiB'),config(gcpCost,'memoryGiB',' GiB')],
      ['Sistema operativo',config(awsCost,'os'),config(azureCost,'os'),config(gcpCost,'os')],
      ['Almacenamiento por instancia',config(awsCost,'diskGiBPerInstance',' GiB'),config(azureCost,'diskGiBPerInstance',' GiB'),config(gcpCost,'diskGiBPerInstance',' GiB')],
      ['Almacenamiento total',config(awsCost,'diskTotalGiB',' GiB'),config(azureCost,'diskTotalGiB',' GiB'),config(gcpCost,'diskTotalGiB',' GiB')],
      ['Horas mensuales por instancia',config(awsCost,'hoursPerMonth'),config(azureCost,'hoursPerMonth'),config(gcpCost,'hoursPerMonth')],
      ['Región',config(awsCost,'region'),config(azureCost,'region'),config(gcpCost,'region')],
      ['Disco / detalle',config(awsCost,'diskType'),config(azureCost,'diskType'),config(gcpCost,'diskType')]
    ],[105,137,137,137],{font:6.5,alt:true});
    paragraph('La comparación refleja las cotizaciones y configuraciones actualmente registradas para cada alternativa.');
    subheading('Comparación mensual');
    const comparable=alternatives.filter(item=>amount(item)!==null);
    const maximum=Math.max(1,...comparable.map(amount));
    for(const item of comparable){
      ensure(35);
      text(`${item.provider} · ${money(amount(item))}`,L,y,10,true,ink);
      y-=12;
      rect(L,y,(R-L)*amount(item)/maximum,6,red);
      y-=15;
    }
    subheading('Selección');
    paragraph(`Proveedor seleccionado: ${state.cloud.selectedProvider||'Pendiente de registro'}.`);
    paragraph(`Justificación: ${state.cloud.justification||'Pendiente de justificación técnica y verificable.'}`);

    // 4. NIST
    startSection('4. Controles NIST','4. Controles NIST SP 800-53 Rev. 5');
    paragraph(`${state.controls.length} controles · ${state.controls.filter(x=>x.status==='Implementado').length} implementados · ${state.controls.filter(x=>x.status==='Parcial').length} parciales`);
    const layers=[...new Set(state.controls.map(item=>item.layer||'Pendiente de clasificación'))];
    const statuses=[...new Set(state.controls.map(item=>item.status||'Sin estado'))];
    subheading('Resumen por capa y estado');
    for(const layer of layers){
      const controls=state.controls.filter(item=>(item.layer||'Pendiente de clasificación')===layer);
      const counts=statuses.map(status=>[status,controls.filter(item=>(item.status||'Sin estado')===status).length]).filter(([,count])=>count);
      const summary=`${layer} · ${counts.map(([status,count])=>`${status}: ${count}`).join(' · ')}`;
      ensure(wrap(summary,R-L,10).length*14+18);
      paragraph(summary,10);
      let left=L;
      for(const [status,count] of counts){
        const width=(R-L)*count/Math.max(1,...layers.map(name=>state.controls.filter(item=>(item.layer||'Pendiente de clasificación')===name).length));
        rect(left,y,width,6,status==='Implementado'?'0.09 0.42 0.38':status==='Parcial'?'0.80 0.43 0.07':'0.36 0.39 0.52');
        left+=width;
      }
      y-=17;
    }
    const nistRows = (state.controls||[]).map(x=>[
      x.code,x.title,x.risk,x.application,x.requirement,x.layer||'Pendiente de clasificación',
      x.justification,x.status,x.evidence
    ]);
    [...new Set(nistRows.map(row=>row[5]))].forEach(name=>{
      const rows=nistRows.filter(row=>row[5]===name);
      if (!rows.length) return;
      table(['Código','Nombre','Riesgo','Aplicación real','RF/RNF','Justificación','Estado','Evidencia'],rows.map(r=>[r[0],r[1],r[2],r[3],r[4],r[6],r[7],r[8]]),[40,66,67,101,55,85,55,42],{alt:true,heading:name});
    });

    // 5. Implementación
    startSection('5. Implementación','5. Implementación',580);
    subheading('Topología AWS');
    const a=state.implementation?.architecture||{};
    const diagram=await raster('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(window.SGTopology.svg(state)));
    const diagramWidth=470;
    const diagramHeight=diagramWidth*diagram.height/diagram.width;
    ensure(diagramHeight+20);
    page.images.push(diagram);
    placeImage('Im1',(W-diagramWidth)/2,y-diagramHeight,diagramWidth,diagramHeight);
    y-=diagramHeight+18;
    paragraph(`VPC ${a.vpc||'Pendiente de registro'} · ${a.vpcCidr||'Pendiente de registro'} · Región ${a.region||'Pendiente de registro'} · AZ ${a.az||'Pendiente de registro'}.`);
    paragraph(`Justificación de disponibilidad: ${a.azJustification||'No registrada. Se requiere justificar en el registro de arquitectura.'}`);
    paragraph(`Tabla pública ${a.publicRouteTable||'Pendiente de registro'}: ruta por defecto hacia Internet Gateway. Tabla privada ${a.privateRouteTable||'Pendiente de registro'}: ${a.privateNoInternet?'sin salida a Internet':'pendiente de verificar'}. DNS de VPC: ${a.dnsVpcEnabled?'habilitado':'pendiente de verificar'}.`);
    paragraph(`Elastic IP conocida: ${a.elasticIpKnown||'Pendiente de registro'} (${a.elasticIpStatus||'pendiente de confirmar'}). ${a.privateNoInternet?'La subred privada se registra sin salida permanente a Internet.':'El aislamiento de salida de la subred privada permanece por verificar.'}`);
    subheading('Componentes y control de acceso');
    table(['Componente','Tipo','Capa','Rol protector','Control de acceso','RF/RNF','NIST','Estado','Evidencia'],(state.implementation?.components||[]).map(x=>[
      x.name,x.type,x.layer,x.role,x.access,x.requirement,x.control,x.status,x.evidence||'Pendiente de evidencia'
    ]),[58,50,38,86,96,48,45,42,48],{font:5.9,alt:true});
    subheading('Security Groups');
    table(['Grupo','Puerto','Origen','Propósito','Estado','Evidencia'],(state.implementation?.securityGroups||[]).map(x=>[x.group,`${x.protocol||''} ${x.port||''}`,x.source,x.purpose,x.status,x.evidence||'Pendiente de evidencia']),[75,72,125,122,58,59],{font:6.3,alt:true});
    subheading('Hardening comparativo');
    const web=(state.hardening?.web||[]), db=(state.hardening?.db||[]);
    const normalizeHardeningTitle=title=>{
      if(/^MaxAuthTries/.test(title)) return 'MaxAuthTries 3';
      if(/^ClientAliveInterval/.test(title)) return 'ClientAliveInterval 300';
      if(/^ClientAliveCountMax/.test(title)) return 'ClientAliveCountMax 2';
      if(/^MaxSessions/.test(title)) return 'MaxSessions 2';
      if(/^AllowGroups/.test(title)) return 'AllowGroups';
      if(/MFA|TOTP/.test(title)) return 'MFA administrativo';
      return title;
    };
    const webByTitle=new Map(web.map(x=>[normalizeHardeningTitle(x.title),x]));
    const dbByTitle=new Map(db.map(x=>[normalizeHardeningTitle(x.title),x]));
    const hardeningNames=[...new Set([...webByTitle.keys(),...dbByTitle.keys()])];
    table(['Configuración','WEB-08','BD-08'],hardeningNames.map(title=>{
      const w=webByTitle.get(title), d=dbByTitle.get(title);
      return [title,
        w?(w.done?'Verificado':'Pendiente'): 'No aplica',
        d?(d.done?'Verificado':'Pendiente'): 'No aplica'];
    }),[250,130,130],{font:6.8,alt:true});
    subheading('Bitácora de configuración');
    table(['Fecha','Servidor','Configuración / responsable','Comando / archivo','Justificación','Estado','Evidencia'],(state.implementation?.configurations||[]).map(x=>[
      date(x.date),x.server||'Pendiente de registro',`${x.component||'Pendiente de registro'} · ${x.role||''} / ${x.owner||'Pendiente de asignación'}`,`${x.command||''}${x.filePath?' · '+x.filePath:''}`,x.description,x.status,x.evidence||'Pendiente de evidencia'
    ]),[49,52,115,112,95,45,43],{font:5.8,alt:true});
    subheading('Disponibilidad y respaldo');
    table(['Tipo','Configuración','Frecuencia','Almacenamiento','Restauración','Estado','Evidencia'],(state.implementation?.availability||[]).map(x=>[x.type,x.description,x.frequency,x.storage,x.restoreTest,x.status,x.evidence||'Pendiente de evidencia']),[70,140,58,82,74,45,42],{font:6.2,alt:true});
    subheading('Índice de evidencias');
    table(['ID','Título','Descripción','Componente','Control / tarea','Archivo'],(state.evidence||[]).map(x=>[
      x.id,x.title||'Pendiente de título',x.description||'Pendiente de descripción',x.component||'Pendiente de registro',`${x.control||'Control pendiente'} · ${x.taskId||'Tarea pendiente'}`,x.fileName||'Pendiente de archivo'
    ]),[55,90,125,70,101,70],{font:6.1,alt:true});

    // 6. Validación
    startSection('6. Validación','6. Validación técnica');
    const tests=state.validation?.tests||[];
    const approved=tests.filter(x=>/^P[1-8]$/.test(x.id)&&x.status==='Aprobada').length;
    const failed=tests.filter(x=>/^P[1-8]$/.test(x.id)&&(x.status==='Fallida'||x.status==='Hallazgo documentado')).length;
    const pending=Math.max(0,8-approved-failed);
    threeBlocks([
      {label:'Aprobadas',value:`${approved} prueba(s)`},
      {label:'Fallidas',value:`${failed} prueba(s)`},
      {label:'Pendientes',value:`${pending} prueba(s)`}
    ]);
    subheading('Pruebas P1-P8 y adicionales');
    table(['ID','Prueba','Objetivo','Comando','Esperado','Obtenido','Estado','NIST','RF/RNF','Evidencia'],tests.map(x=>[
      x.id,x.name,x.objective,x.command||'Pendiente de registro',x.expected,x.observed||'Pendiente de resultado',x.status,x.control||'Pendiente de registro',x.requirement||'Pendiente de registro',x.evidence||'Pendiente de evidencia'
    ]),[28,60,66,65,62,64,42,40,42,42],{font:5.35,alt:true});
    subheading('Hallazgos');
    table(['Hallazgo','Clasificación','Severidad','CIA','Análisis','Recomendación','Referencia','Estado'],(state.validation?.findings||[]).map(x=>[
      x.title,x.classification,x.severity,x.impact,x.analysis,x.recommendation,x.reference||x.control||'Pendiente de referencia',x.status
    ]),[85,58,48,68,80,77,55,40],{font:6,alt:true});

    // 7. Evaluación final
    startSection('7. Evaluación final','7. Evaluación final: CIA, riesgos y Gobierno TI');
    subheading('Análisis CIA');
    const cia=state.evaluation?.cia||{};
    threeBlocks([
      {label:'Confidencialidad',value:cia.confidentiality||'Pendiente de registro'},
      {label:'Integridad',value:cia.integrity||'Pendiente de registro'},
      {label:'Disponibilidad',value:cia.availability||'Pendiente de registro'}
    ]);
    subheading('Riesgos residuales y acciones de mejora');
    const improvements=state.evaluation?.improvements||[];
    table(['Riesgo','Prob./Impacto','Nivel/CIA','Responsable','Tratamiento y acción','NIST','Estado'],(state.evaluation?.risks||[]).map(r=>{
      const action=improvements.find(i=>i.risk===r.id||i.risk===r.title);
      const treatment=r.treatment||'Pendiente de registro';
      const improvement=action?.action?`Acción: ${action.action}`:'Sin acción registrada';
      return [r.title,`${r.probability||'—'} / ${r.impact||'—'}`,`${r.level||'—'} · ${r.cia||'—'}`,r.owner||action?.owner||'Pendiente de asignación',`${treatment}${action?.action?' · ':''}${improvement}`,r.control||action?.control||'Pendiente de registro',r.status||'Abierto'];
    }),[95,62,70,61,140,43,40],{font:5.75,alt:true});
    subheading('Acciones de mejora');
    table(['Riesgo / hallazgo','Acción','Responsable','Fecha objetivo','NIST','Estado','Evidencia'],improvements.map(x=>[
      x.risk,x.action,x.owner,date(x.dueDate),x.control,x.status,x.evidence
    ]),[60,170,67,62,46,55,51],{font:6.35,alt:true});
    subheading('Gobierno TI');
    table(['Dominio','Política / control','Responsable','Frecuencia','Estado','Evidencia'],(state.evaluation?.governance||[]).map(x=>[
      x.domain,x.control,x.owner||'Pendiente de asignación',x.frequency||'Pendiente de registro',x.status,x.evidence||'Pendiente de evidencia'
    ]),[70,205,75,65,55,41],{font:6.35,alt:true});

    // Place short captures together only when both fit at their intended width.
    if (getFiles) {
      const stored=new Map((await getFiles()).map(item=>[item.id,item]));
      for (const meta of (state.evidence||[])) {
        if(!/^image\/(png|jpeg|webp|gif)$/i.test(meta.mime||''))continue;
        const item=stored.get(meta.id);
        const data=item&&/^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/]*={0,2})$/i.exec(item.data);
        if(!data||item.fileName!==meta.fileName||data[1]!==meta.mime||atob(data[2]).length!==meta.size){
          throw new Error(`El adjunto ${meta.id} falta o no coincide con sus metadatos.`);
        }
        const image=await raster(item.data);
        const details=[
          `${meta.id} · ${meta.title}`,
          meta.description,
          `Fecha: ${date(meta.date)} · Componente: ${clean(meta.component)}`,
          `NIST: ${clean(meta.control)} · Tarea: ${clean(meta.taskId)}`
        ];
        const captionHeight=details.reduce((total,value,i)=>total+wrap(value,R-L,i===0?14:11,i===0).length*(i===0?18:14.2)+6,22);
        const naturalHeight=image.height*(R-L)/image.width;
        if(section!=='Anexo de evidencias'||y-captionHeight-Math.max(naturalHeight,157)<75)newPage('Anexo de evidencias');
        heading(details[0],14);
        details.slice(1).forEach(value=>paragraph(value));
        if(y<225){
          newPage();
          subheading(details[0]);
        }
        const scale=Math.min((R-L)/image.width,(y-68)/image.height);
        page.images.push(image);
        placeImage(`Im${page.images.length}`,L,y-image.height*scale,image.width*scale,image.height*scale);
        y-=image.height*scale+21;
      }
    }

    newPage('Contraportada');
    const back=branding[2], backWidth=282;
    const backHeight=backWidth*back.height/back.width;
    placeImage('Brand3',(W-backWidth)/2,(H-backHeight)/2-35,backWidth,backHeight);

    page=indexPage;
    y=indexTop-8;
    for(const item of contentsIndex){
      text(item.title,L,y,11,true);
      const number=String(item.number);
      ctx.font='11px Arial';
      text(number,R-ctx.measureText(number).width,y,11);
      line(L,y-7,R,y-7);
      y-=31;
    }

    const objs=[null];
    const reserve=()=>objs.push(null)-1;
    const put=(id,x)=>objs[id]=typeof x==='string'?ascii(x):x;
    const stream=(dict,b)=>[ascii(`<< ${dict} /Length ${b.length} >>\nstream\n`),b,ascii('\nendstream')];
    const root=reserve(),tree=reserve(),f1=reserve(),f2=reserve();
    put(f1,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    put(f2,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const writeImage=im=>{
      const id=reserve();
      put(id,stream(`/Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,im.bytes));
      return id;
    };
    const brandRefs=branding.map((image,i)=>`/Brand${i+1} ${writeImage(image)} 0 R`).join(' ');
    const ids=[];
    pages.forEach((p,i)=>{
      p.ops.push(`0.34 0.44 0.51 rg BT /F1 8 Tf 1 0 0 1 ${L} 28 Tm ${hex(`Página ${i+1} de ${pages.length}`)} Tj ET`);
      const id=reserve(), contents=reserve();
      ids.push(id);
      const xr=brandRefs+' '+p.images.map((image,i)=>`/Im${i+1} ${writeImage(image)} 0 R`).join(' ');
      const annotations=p.links.map(link=>{
        const id=reserve();
        const urlHex=Array.from(ascii(link.url),byte=>byte.toString(16).padStart(2,'0')).join('');
        put(id,`<< /Type /Annot /Subtype /Link /Rect [${link.rect.join(' ')}] /Border [0 0 0] /A << /S /URI /URI <${urlHex}> >> >>`);
        return `${id} 0 R`;
      });
      put(contents,stream('',ascii(p.ops.join('\n'))));
      put(id,`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /XObject << ${xr} >> >> /Contents ${contents} 0 R /Annots [${annotations.join(' ')}] >>`);
    });
    put(tree,`<< /Type /Pages /Count ${ids.length} /Kids [${ids.map(n=>n+' 0 R').join(' ')}] >>`);
    put(root,`<< /Type /Catalog /Pages ${tree} 0 R >>`);
    let offset=0;
    const parts=[],offsets=[0];
    function push(x){if(typeof x==='string')x=ascii(x);parts.push(x);offset+=x.length;}
    push('%PDF-1.4\n');
    for(let i=1;i<objs.length;i++){
      offsets[i]=offset;
      push(`${i} 0 obj\n`);
      for(const part of (Array.isArray(objs[i])?objs[i]:[objs[i]])) push(part);
      push('\nendobj\n');
    }
    const xref=offset;
    push(`xref\n0 ${objs.length}\n0000000000 65535 f \n`);
    for(let i=1;i<objs.length;i++) push(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);
    push(`trailer\n<< /Size ${objs.length} /Root ${root} 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
    return new Blob(parts,{type:'application/pdf'});
  }
  return {make};
})();
