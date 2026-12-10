'use strict';
// PDF 1.4 compact writer: text selectable, paginated A4, tables and raster evidence.
window.SGLocalPDF = (() => {
  const enc = new TextEncoder();
  const ascii = s => enc.encode(s);
  const cp = {'€':128,'‚':130,'ƒ':131,'„':132,'…':133,'†':134,'‡':135,'ˆ':136,'‰':137,'Š':138,'‹':139,'Œ':140,'Ž':142,'‘':145,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,'™':153,'š':154,'›':155,'œ':156,'ž':158,'Ÿ':159,'→':62,'≤':60,'≥':62,'✓':43};
  const clean = v => String(v ?? '').replace(/\s+/g,' ').trim() || 'Pendiente de registro';
  const date = v => v ? new Date(`${v}T00:00:00`).toLocaleDateString('es-CL') : 'Pendiente de registro';
  const hex = s => '<' + Array.from(clean(s), c => (cp[c] ?? (c.charCodeAt(0) <= 255 ? c.charCodeAt(0) : 63)).toString(16).padStart(2,'0')).join('') + '>';

  async function make(_html, state, getFiles) {
    const W = 595, H = 842, L = 42, R = 553;
    const pages = [];
    let page, y, section = 'Portada';
    const ctx = document.createElement('canvas').getContext('2d');

    function text(s, x, yy, size=9.5, bold=false, color='0.12 0.20 0.27') {
      page.ops.push(`${color} rg BT /${bold ? 'F2' : 'F1'} ${size} Tf 1 0 0 1 ${x} ${yy} Tm ${hex(s)} Tj ET`);
    }
    function rect(x, yy, w, h, color) { page.ops.push(`${color} rg ${x} ${yy} ${w} ${h} re f`); }
    function line(x1, yy1, x2, yy2, color='0.82 0.86 0.89') {
      page.ops.push(`${color} RG ${x1} ${yy1} m ${x2} ${yy2} l S`);
    }
    function newPage(nextSection) {
      if (nextSection) section = nextSection;
      page = {ops:[], images:[]};
      pages.push(page);
      y = 766;
      rect(0,812,W,30,'0.06 0.18 0.27');
      text('SGISI-08 / TI3062',L,823,9,true,'1 1 1');
      text(section,L,790,8.5,true,'0.09 0.46 0.52');
      rect(L,781,R-L,1.5,'0.12 0.65 0.70');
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
    function heading(label, size=15) {
      ensure(size + 22);
      text(label,L,y,size,true,'0.07 0.37 0.44');
      y -= size + 8;
      line(L,y,R,y,'0.12 0.65 0.70');
      y -= 10;
    }
    function subheading(label) {
      ensure(28);
      text(label,L,y,10.5,true,'0.09 0.29 0.40');
      y -= 16;
    }
    function paragraph(label, size=9.2) {
      const lines = wrap(label,R-L,size);
      ensure(lines.length*(size+3)+6);
      for (const ln of lines) { text(ln,L,y,size,false,'0.12 0.20 0.27'); y -= size + 3.2; }
      y -= 5;
    }
    function threeBlocks(items) {
      const gap = 8, bw = (R-L-gap*2)/3;
      const content=items.map(item=>[
        ...wrap(item.label,bw-20,8,true).map(value=>({value,bold:true})),
        ...wrap(item.value,bw-20,8.2).map(value=>({value,bold:false}))
      ]);
      const maxLines=Math.max(...content.map(lines=>lines.length));
      let offset=0;
      while(offset<maxLines){
        let lineCapacity=Math.floor((y-58-24)/10);
        if(lineCapacity<1){newPage();lineCapacity=Math.floor((y-58-24)/10);}
        const count=Math.min(maxLines-offset,lineCapacity);
        const height=20+count*10;
        ensure(height+8);
        if(y-height<58){newPage();continue;}
        items.forEach((item,i)=>{
          const x=L+i*(bw+gap);
          rect(x,y-height,bw,height,'0.96 0.98 0.99');
          rect(x,y-height,3,height,i===0?'0.12 0.65 0.70':i===1?'0.39 0.49 0.62':'0.61 0.67 0.75');
          content[i].slice(offset,offset+count).forEach((line,index)=>{
            text(line.value,x+10,y-14-index*10,line.bold?8:8.2,line.bold,line.bold?'0.09 0.29 0.40':'0.12 0.20 0.27');
          });
        });
        y-=height+8;
        offset+=count;
        if(offset<maxLines)newPage();
      }
    }
    function progress(percent) {
      ensure(38);
      text(`Avance registrado: ${percent}%`,L,y,9,true,'0.09 0.29 0.40');
      y-=10;
      rect(L,y,511,8,'0.89 0.92 0.94');
      rect(L,y,511*percent/100,8,'0.12 0.65 0.70');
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
        ensure(24);
        text('Cronograma registrado',L,y,9,true,'0.09 0.29 0.40');
        y-=12;
      }
      scheduleHeading();
      tasks.forEach(x=>{
        const start=parse(x.startDate)||parse(x.endDate), end=parse(x.endDate)||parse(x.startDate);
        if(!start) return;
        const pageBefore=pages.length;
        ensure(16);
        if(pages.length!==pageBefore)scheduleHeading();
        const left=70+((start-min)/span)*420;
        const width=Math.max(8,((end-start)/span)*420+8);
        text(clean(x.id),L,y,7,true,'0.12 0.20 0.27');
        rect(left,y-2,width,6,x.status==='Completada'?'0.12 0.65 0.70':'0.39 0.49 0.62');
        text(`${date(x.startDate)} → ${date(x.endDate)}`,L+475,y-3,6,false,'0.34 0.44 0.51');
        y-=14;
      });
      y-=8;
    }
    function table(headers, rows, widths, options={}) {
      if (!rows.length) rows=[Array(headers.length).fill('Sin registros ingresados.')];
      const available=R-L;
      const requested=widths.reduce((s,w)=>s+(Number(w)||0),0);
      if(requested!==available) widths=widths.map(w=>available*(Number(w)||0)/requested);
      const font = options.font || 7.1;
      const pad = options.pad || 4;
      const headerFont=6.2, headerLeading=7.2;
      const headerLines=headers.map((value,i)=>wrap(value,widths[i]-pad*2,headerFont,true));
      const headerHeight=Math.max(19,...headerLines.map(lines=>lines.length*headerLeading+6));
      let headerShown = false;
      function drawHeader() {
        ensure(headerHeight+4);
        let x=L;
        headers.forEach((h,i)=>{
          rect(x,y-headerHeight,widths[i],headerHeight,'0.07 0.21 0.29');
          let hy=y-(headerHeight-headerLines[i].length*headerLeading)/2-headerFont;
          headerLines[i].forEach(ln=>{text(ln,x+pad,hy,headerFont,true,'1 1 1');hy-=headerLeading});
          x+=widths[i];
        });
        y-=headerHeight;
        headerShown=true;
      }
      drawHeader();
      rows.forEach((row,rowIndex)=>{
        const lines=row.map((v,i)=>wrap(clean(v),widths[i]-pad*2,font));
        const maxLines=Math.max(...lines.map(value=>value.length),1);
        let offset=0;
        while(offset<maxLines){
          if(!headerShown)drawHeader();
          let lineCapacity=Math.floor((y-58-pad*2)/(font+2.4));
          if(lineCapacity<1){newPage();drawHeader();lineCapacity=Math.floor((y-58-pad*2)/(font+2.4));}
          const count=Math.min(maxLines-offset,lineCapacity);
          const height=count*(font+2.4)+pad*2;
          const top=y;
          let x=L;
          widths.forEach((w,i)=>{
            rect(x,y-height,w,height,options.alt && rowIndex%2===1?'0.96 0.98 0.99':'1 1 1');
            line(x,top,x,top-height,'0.80 0.85 0.88');
            let yy=top-pad-font;
            lines[i].slice(offset,offset+count).forEach(ln=>{text(ln,x+pad,yy,font,i===0,'0.12 0.20 0.27');yy-=font+2.4});
            x+=w;
          });
          line(R,top,R,top-height,'0.80 0.85 0.88');
          line(L,top-height,R,top-height,'0.80 0.85 0.88');
          y-=height;
          offset+=count;
          if(offset<maxLines){newPage();drawHeader();}
        }
      });
      y-=8;
    }

    // 0. Portada
    newPage('0. Portada');
    rect(0,0,12,H,'0.12 0.65 0.70');
    y=704;
    text('GESTIÓN DE SEGURIDAD DE LA INFORMACIÓN · TI3062',60,y,9,true,'0.09 0.46 0.52');
    y-=46;
    text('INFORME TÉCNICO',60,y,27,true,'0.07 0.21 0.29');
    y-=34;
    text('DEL PROYECTO INTEGRADOR',60,y,24,true,'0.07 0.21 0.29');
    y-=34;
    text(clean(state.meta.name),60,y,13,true,'0.09 0.46 0.52');
    y-=34;
    rect(60,y,80,3,'0.12 0.65 0.70');
    y-=55;
    [
      ['Estudiante',state.meta.student||'Pendiente de registro'],
      ['Número de lista','08'],
      ['Fecha de generación',new Date().toLocaleDateString('es-CL')],
      ['URL del sistema',state.meta.systemUrl||'Pendiente de registro'],
      ['URL del repositorio',state.meta.repositoryUrl||'Pendiente de registro']
    ].forEach(([k,v])=>{
      text(k,60,y,8.5,true,'0.09 0.29 0.40');
      text(clean(v),170,y,9.5,false,'0.12 0.20 0.27');
      y-=24;
    });
    y=70;
    text('SGISI-08 · Documento generado dinámicamente',60,y,8,false,'0.34 0.44 0.51');

    // 1. Planificación
    newPage('1. Planificación y gestión');
    heading('1. Planificación y gestión');
    const tasks=state.planning?.tasks||[], milestones=state.planning?.milestones||[];
    const done=tasks.filter(x=>x.status==='Completada').length;
    progress(tasks.length ? Math.round(done/tasks.length*100) : 0);
    subheading('Hitos');
    table(['Hito','Entregable','Fecha','Estado'],milestones.map(x=>[x.title,x.deliverable,date(x.dueDate),x.status||'Pendiente']),[112,185,65,79],{font:7.1,alt:true});
    subheading('Plan de trabajo');
    table(['ID','Tarea','Rol','Responsable','Inicio','Término','Dependencia','Estado'],tasks.map(x=>[x.id,x.title,x.role,x.owner||'Pendiente de asignación',date(x.startDate),date(x.endDate),x.dependency||'Pendiente de registro',x.status||'Pendiente']),[36,130,61,71,50,50,55,48],{font:6.25,alt:true});
    subheading('Cronograma registrado');
    schedule(state.planning);

    // 2. Problemática
    newPage('2. Problemática y requerimientos');
    heading('2. Problemática, características clave y requerimientos');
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
    newPage('3. Alternativas cloud');
    heading('3. Alternativas cloud y selección');
    table(['Proveedor','Servicios','Seguridad','Disponibilidad','Costo','Fuente / fecha','Beneficios','Limitaciones','Riesgos'],(state.cloud?.alternatives||[]).map(x=>[
      x.provider,x.services,x.security,x.availability,x.cost?`${x.cost} ${x.currency||''}`:'Pendiente de cotización',
      `${date(x.quoteDate)} · ${x.sourceUrl||'Pendiente de fuente'}`,x.benefits||'Pendiente de registro',x.limitations||'Pendiente de registro',x.risks||'Pendiente de registro'
    ]),[45,75,68,61,54,75,49,42,42],{font:5.55,alt:true});
    subheading('Costos mensuales consolidados');
    const costProviders=new Map((state.cloud?.alternatives||[]).map(x=>[x.id,x]));
    const awsCost=costProviders.get('CLOUD-AWS')||{},azureCost=costProviders.get('CLOUD-AZURE')||{},gcpCost=costProviders.get('CLOUD-GCP')||{};
    const usd=x=>`${Number(x||0).toFixed(2).replace('.',',')} USD`;
    table(['Concepto','AWS','Microsoft Azure','Google Cloud'],[
      ['Cotización base',usd(awsCost.baseCost),usd(azureCost.baseCost),usd(gcpCost.baseCost)],
      ['IPv4 pública adicional',usd(awsCost.publicIpv4Cost),`${usd(azureCost.publicIpv4Cost)} provisional`,`${usd(gcpCost.publicIpv4Cost)} estimado`],
      ['Snapshots adicionales',usd(awsCost.snapshotCost),'Incluidos en cotización base',`${usd(gcpCost.snapshotCost)} estimado`],
      ['Total mensual',`${usd(awsCost.monthlyCost||awsCost.cost)}`,`${usd(azureCost.monthlyCost||azureCost.cost)} provisional`,`${usd(gcpCost.monthlyCost||gcpCost.cost)} estimado`],
      ['Total anual',usd(awsCost.annualCost||(Number(awsCost.monthlyCost||awsCost.cost||0)*12)),usd(azureCost.annualCost||(Number(azureCost.monthlyCost||azureCost.cost||0)*12)),usd(gcpCost.annualCost||(Number(gcpCost.monthlyCost||gcpCost.cost||0)*12))]
    ],[105,137,137,137],{font:6.5,alt:true});
    subheading('Configuración de infraestructura');
    table(['Característica','AWS','Microsoft Azure','Google Cloud'],[
      ['Instancias','2 t3.micro','2 B1ms','2 e2-micro'],
      ['RAM por instancia','1 GiB','2 GiB','1 GiB'],
      ['Almacenamiento por instancia','25 GiB','32 GiB','25 GiB'],
      ['Almacenamiento total','50 GiB','64 GiB','50 GiB'],
      ['Sistema operativo','Ubuntu/Linux','Ubuntu/Linux','Ubuntu/Linux'],
      ['Horas mensuales','730','730','730'],
      ['Región','us-east-1','East US','us-east4']
    ],[105,137,137,137],{font:6.5,alt:true});
    paragraph('Las cifras son estimaciones realizadas el 10-12-2026 y no constituyen facturas reales ni precios consultados automáticamente. No incluyen impuestos ni cargos adicionales por tráfico.');
    subheading('Selección');
    paragraph(`Proveedor seleccionado: ${state.cloud.selectedProvider||'Pendiente de registro'}.`);
    paragraph(`Justificación: ${state.cloud.justification||'Pendiente de justificación técnica y verificable.'}`);

    // 4. NIST, merge visual and editable catalog
    newPage('4. Controles NIST');
    heading('4. Controles NIST SP 800-53 Rev. 5');
    const mapping = window.SGNistMapping || [];
    const mapped = new Map(mapping.map(x=>[x.code,x]));
    const nistRows = (state.controls||[]).map(x=>{
      const detail=mapped.get(x.code);
      const app=x.application || detail?.implementacion || 'Pendiente de detalle técnico.';
      const evidence=x.evidence || detail?.evidence || 'Pendiente de evidencia';
      const technical=x.justification || detail?.implementacion || `En SGISI-08 se aplica a ${app}.`;
      return [x.code,x.title,x.risk||'Pendiente de registro',app,x.requirement||'Pendiente de registro',x.layer||'Pendiente de clasificación',technical,x.status||'Por validar',evidence];
    });
    [...new Set(nistRows.map(row=>row[5]))].forEach(name=>{
      const rows=nistRows.filter(row=>row[5]===name);
      if (!rows.length) return;
      subheading(name);
      table(['Código','Nombre','Riesgo','Aplicación real','RF/RNF','Justificación','Estado','Evidencia'],rows.map(r=>[r[0],r[1],r[2],r[3],r[4],r[6],r[7],r[8]]),[40,66,67,101,55,85,55,42],{font:5.55,alt:true});
    });

    // 5. Implementación
    newPage('5. Implementación');
    heading('5. Implementación');
    subheading('Topología AWS');
    const a=state.implementation?.architecture||{};
    threeBlocks([
      {label:'Internet / acceso',value:`Internet → Elastic IP → IGW${a.internetGateway?' · '+a.internetGateway:''}`},
      {label:'Capa pública',value:`${a.publicSubnet||'10.8.1.0/24'} · ${a.webHostname||'web-08'} · ${a.webIp||'10.8.1.10'} · Apache/PHP`},
      {label:'Capa privada',value:`${a.privateSubnet||'10.8.2.0/24'} · ${a.dbHostname||'bd-08'} · ${a.dbIp||'10.8.2.10'} · MariaDB 3306`}
    ]);
    paragraph(`VPC ${a.vpc||'VPC-08'} · ${a.vpcCidr||'10.8.0.0/16'} · Región ${a.region||'Pendiente de registro'} · AZ ${a.az||'Pendiente de registro'}.`);
    paragraph(`Justificación de disponibilidad: ${a.azJustification||'No registrada. Se requiere justificar en el registro de arquitectura.'}`);
    paragraph(`Tabla pública ${a.publicRouteTable||'rt-publica-08'}: ruta por defecto hacia IGW-08. Tabla privada ${a.privateRouteTable||'rt-privada-08'}: únicamente ruta local. DNS de VPC: ${a.dnsVpcEnabled?'habilitado':'pendiente de verificar'}.`);
    paragraph(`BD-08 sin IP pública. Elastic IP conocida: ${a.elasticIpKnown||'No registrada'} (${a.elasticIpStatus||'pendiente de confirmar'}). ${a.privateNoInternet?'La subred privada se registra sin salida permanente a Internet.':'El aislamiento de salida de la subred privada permanece por verificar.'}`);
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
    newPage('6. Validación');
    heading('6. Validación técnica');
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
    newPage('7. Evaluación final');
    heading('7. Evaluación final: CIA, riesgos y Gobierno TI');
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
    subheading('Gobierno TI');
    table(['Dominio','Política / control','Responsable','Frecuencia','Estado','Evidencia'],(state.evaluation?.governance||[]).map(x=>[
      x.domain,x.control,x.owner||'Pendiente de asignación',x.frequency||'Pendiente de registro',x.status,x.evidence||'Pendiente de evidencia'
    ]),[70,205,75,65,55,41],{font:6.35,alt:true});

    // Evidence appendix, only if attached
    if (getFiles) {
      const stored=await getFiles();
      for (const meta of (state.evidence||[])) {
        const item=stored.find(x=>x.id===meta.id);
        const imageData=item&&/^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/]*={0,2})$/i.exec(item.data||'');
        if (!imageData||item.fileName!==meta.fileName||item.mime!==meta.mime||imageData[1].toLowerCase()!==String(meta.mime).toLowerCase()||!Number.isSafeInteger(meta.size)) continue;
        newPage('Anexo de evidencias');
        heading(`${meta.id} · ${meta.title}`,14);
        paragraph(meta.description||'Pendiente de descripción');
        paragraph(`Componente: ${meta.component||'Pendiente de registro'} · NIST: ${meta.control||'Pendiente de registro'} · Tarea: ${meta.taskId||'Pendiente de registro'}`);
        try {
          if(atob(imageData[2]).length!==meta.size)throw new Error('El tamaño del archivo no coincide con los metadatos.');
          const im=new Image();
          im.src=item.data;
          await im.decode();
          const canvas=document.createElement('canvas');
          const ratio=Math.min(1,1800/Math.max(im.width,im.height));
          canvas.width=Math.max(1,Math.round(im.width*ratio));
          canvas.height=Math.max(1,Math.round(im.height*ratio));
          const c=canvas.getContext('2d');
          c.fillStyle='white';
          c.fillRect(0,0,canvas.width,canvas.height);
          c.drawImage(im,0,0,canvas.width,canvas.height);
          const raw=atob(canvas.toDataURL('image/jpeg',.88).split(',')[1]);
          const bytes=Uint8Array.from(raw,x=>x.charCodeAt(0));
          const scale=Math.min((R-L)/canvas.width,(y-75)/canvas.height);
          if (scale>0) {
            const w=Math.round(canvas.width*scale), h=Math.round(canvas.height*scale);
            page.images.push({bytes,width:canvas.width,height:canvas.height});
            page.ops.push(`q ${w} 0 0 ${h} ${L} ${y-h} cm /Im1 Do Q`);
          }
        } catch {
          paragraph('La evidencia adjunta no pudo incrustarse. Conservar el adjunto original como referencia.');
        }
      }
    }

    const objs=[null];
    const reserve=()=>objs.push(null)-1;
    const put=(id,x)=>objs[id]=typeof x==='string'?ascii(x):x;
    const stream=(dict,b)=>[ascii(`<< ${dict} /Length ${b.length} >>\nstream\n`),b,ascii('\nendstream')];
    const root=reserve(),tree=reserve(),f1=reserve(),f2=reserve();
    put(f1,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    put(f2,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const ids=[];
    pages.forEach((p,i)=>{
      p.ops.push(`0.34 0.44 0.51 rg BT /F1 8 Tf 1 0 0 1 ${L} 28 Tm ${hex(`Página ${i+1} de ${pages.length}`)} Tj ET`);
      const id=reserve(), contents=reserve();
      ids.push(id);
      let xr='';
      p.images.forEach((im,k)=>{
        const n=reserve();
        put(n,stream(`/Type /XObject /Subtype /Image /Width ${im.width} /Height ${im.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,im.bytes));
        xr+=`/Im${k+1} ${n} 0 R `;
      });
      put(contents,stream('',ascii(p.ops.join('\n'))));
      put(id,`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >> /XObject << ${xr} >> >> /Contents ${contents} 0 R >>`);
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
  async function download(html,state,getFiles){
    const blob=await make(html,state,getFiles);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='SGISI-08-informe-tecnico-integral.pdf';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  }
  return {make,download};
})();
