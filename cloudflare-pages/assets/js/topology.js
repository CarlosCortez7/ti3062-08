'use strict';
window.SGTopology = (() => {
  const ports = value => String(value??'').split(',').map(port=>port.trim()).filter(port=>/^\d{1,5}(?:\s*-\s*\d{1,5})?$/.test(port));
  function ingress(rules) {
    const permissions = [...new Map(rules.flatMap(rule=>ports(rule.port).map(port=>{
      const entry={group:rule.group,protocol:rule.protocol,port:Number(port)||port,source:String(rule.source??'').trim()};
      return [JSON.stringify(entry),entry];
    }))).values()];
    const webGroup=permissions.find(rule=>rule.protocol==='TCP'&&(rule.port===80||rule.port===443))?.group;
    const bastionId=rules.find(rule=>rule.group===webGroup)?.actualId;
    const databases=permissions.filter(rule=>rule.protocol==='TCP'&&rule.port===3306&&rule.group!==webGroup);
    const dbGroup=(databases.find(rule=>rule.source===webGroup||rule.source===bastionId)||databases[0])?.group;
    return {permissions,webGroup,dbGroup};
  }
  const xml = value => String(value||'Sin registro').replace(/[<>&"']/g,char=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[char]));
  function svg(state,dark=false) {
    const {implementation,validation}=state;
    const a=implementation.architecture;
    const {permissions,webGroup,dbGroup}=ingress(implementation.securityGroups);
    const has=(group,port)=>permissions.some(entry=>entry.group===group&&entry.protocol==='TCP'&&entry.port===port);
    const test=validation.tests.find(item=>item.id==='P1');
    const http=has(webGroup,80)&&test?.status==='Aprobada'&&/\bHTTP\b/i.test(test.observed);
    const https=has(webGroup,443);
    const backup=implementation.availability.find(item=>/diari/i.test(item.frequency||'')&&/respaldo|backup/i.test(item.type));
    const luks=implementation.configurations.some(item=>/\bLUKS2\b/i.test([item.component,item.description,item.command].join(' ')));
    const palette=dark
      ? {page:'#0f2134', box:'#142e45', edge:'#6389a8', text:'#f1f9ff', data:'#94acff', admin:'#f5ce83', public:'#73e3e6'}
      : {page:'#fff', box:'#f1f5f8', edge:'#8396a8', text:'#172c40', data:'#2c4ba2', admin:'#795309', public:'#096d70'};
    const text=(x,y,value,color=palette.text,weight=400)=>`<text x="${x}" y="${y}" fill="${color}" font-weight="${weight}">${xml(value)}</text>`;
    const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${palette.box}" stroke="${palette.edge}"/>`;
    const arrow=(x,y,depth,color)=>`<path d="M${x} ${y}v${depth}m-4 -5 4 5 4 -5" fill="none" stroke="${color}" stroke-width="2"/>`;
    const value=(data)=>data||'Sin registro';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="431" viewBox="0 0 420 431" role="img" aria-labelledby="topology-title topology-desc" font-family="Arial,sans-serif" font-size="13">
      <title id="topology-title">Topología AWS documentada</title><desc id="topology-desc">Entrada pública vía Internet Gateway, subred web y subred privada de base de datos. Las flechas identifican HTTP, SSH administrativo y MariaDB.</desc>
      <rect width="420" height="431" fill="${palette.page}"/>
      ${box(10,8,400,52)}
      ${text(22,29,'Internet → Internet Gateway · '+value(a.internetGateway),palette.public,700)}
      ${text(22,48,'Elastic IP · '+value(a.elasticIpKnown))}
      ${arrow(26,60,48,palette.public)}
      ${text(40,80,http?'TCP 80 · HTTP operativo (P1)':'HTTP · verificar estado',palette.public,700)}
      ${text(40,97,https?'TCP 443 · HTTPS pendiente':'HTTPS · permiso no registrado',palette.public)}
      <rect x="10" y="110" width="400" height="311" rx="8" fill="none" stroke="${palette.edge}" stroke-dasharray="5 3"/>
      ${text(22,132,value(a.vpc)+' · '+value(a.vpcCidr),palette.text,700)}
      ${text(22,149,[a.region,a.az].filter(Boolean).join(' · '))}
      ${box(22,161,376,84)}
      ${text(32,182,'Subred pública · '+value(a.publicSubnet),palette.text,700)}
      ${text(32,202,value(a.webHostname).toUpperCase()+' · '+value(a.webIp)+' · Apache / PHP')}
      ${text(32,221,'Security Group · '+value(webGroup))}
      ${text(32,237,has(webGroup,22)?'Admin → TCP 22 SSH restringido (bastión)': 'SSH administrativo · permiso no registrado',palette.admin)}
      ${arrow(38,246,53,palette.data)}
      ${text(53,266,has(dbGroup,3306)?'TCP 3306 → MariaDB privada':'MariaDB · permiso no registrado',palette.data,700)}
      ${text(53,286,has(dbGroup,22)?'TCP 22 SSH → acceso vía bastión':'SSH al servidor privado · permiso no registrado',palette.admin)}
      ${box(22,300,376,108)}
      ${text(32,322,'Subred privada · '+value(a.privateSubnet),palette.text,700)}
      ${text(32,342,value(a.dbHostname).toUpperCase()+' · '+value(a.dbIp)+' · MariaDB')}
      ${text(32,362,'Security Group · '+value(dbGroup))}
      ${text(32,381,(luks?'Volumen cifrado LUKS2':'Cifrado por verificar')+' · '+(backup?'respaldo diario':'respaldo diario por verificar'))}
      ${text(32,399,a.privateNoInternet?'BD sin salida a Internet':'Salida a Internet de BD por verificar')}
    </svg>`;
  }
  return {ports,ingress,svg};
})();
