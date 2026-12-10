'use strict';
window.SGPdf = {
  async generate(state, getFiles, preview) {
    const blob = await window.SGLocalPDF.make(state, getFiles);
    const url = URL.createObjectURL(blob);
    if (preview) {
      preview.location.replace(url);
      return;
    }
    const link = document.createElement('a');
    link.href = url;
    link.download = 'SGISI-08-informe-tecnico-integral.pdf';
    document.body.append(link);
    link.click();
    link.remove();
    window.addEventListener('pagehide', () => URL.revokeObjectURL(url), {once:true});
  }
};
