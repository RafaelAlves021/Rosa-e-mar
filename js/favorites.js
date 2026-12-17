// A seleção continua funcionando em memória se o navegador bloquear o armazenamento.
const favorites = (() => {
  const key = "rosaemar.favoritos.v1";
  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(saved)) return new Set(saved.filter(id => products.some(p => p.id === id)));
    } catch { /* Armazenamento indisponível ou inválido. */ }
    return new Set();
  }

  let ids = read();
  const notify = () => window.dispatchEvent(new Event("favoriteschange"));
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      ids = read();
      notify();
    }
  });
  return {
    has: id => ids.has(id),
    items: () => [...ids].map(id => products.find(p => p.id === id)),
    toggle(id) {
      if (ids.has(id)) ids.delete(id);
      else ids.add(id);
      try { localStorage.setItem(key, JSON.stringify([...ids])); } catch { /* Modo privado. */ }
      notify();
      return ids.has(id);
    }
  };
})();