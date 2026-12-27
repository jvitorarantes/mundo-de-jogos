// Procura versão nova sempre que o jogo é aberto ou volta para a tela.
if ('serviceWorker' in navigator) {
  const sw = navigator.serviceWorker;
  let jaTinha = !!sw.controller, pendente = false, abriu = Date.now();
  const procurar = () => sw.getRegistration().then(r => r && r.update()).catch(() => {});
  // Só recarrega quando não interrompe a brincadeira.
  const aplicar = () => {
    if (!pendente) return;
    const inicio = document.querySelector('.tile') && Date.now() - abriu < 15000;
    if (document.hidden || document.querySelector('.welcome-audio') || inicio) { pendente = false; location.reload(); }
  };
  sw.addEventListener('controllerchange', () => { if (jaTinha) { pendente = true; aplicar(); } jaTinha = true; });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { abriu = Date.now(); procurar(); }
    aplicar();
  });
  addEventListener('load', procurar);
  addEventListener('online', procurar);
}
