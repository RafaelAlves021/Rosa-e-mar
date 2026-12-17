"use strict";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const store = JSON.parse($("#store-data").textContent);
const district = "Magalhães Bastos";
const address = store.address;
const addressLines = [
  address.streetAddress,
  `${district}, ${address.addressLocality} – ${address.addressRegion}`,
  `CEP ${address.postalCode}`
];
// O Maps lê o ponto de milhar do número da porta como fim do endereço.
const street = address.streetAddress.replace(/(\d)\.(?=\d{3}\b)/g, "$1");
const destination = encodeURIComponent([store.name, street, district, address.addressLocality, address.addressRegion, address.postalCode, "Brasil"].join(", "));
const number = store.telephone.replace(/\D/g, "");
const phone = number.slice(2).replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
const whatsapp = message => `https://wa.me/${number}${message ? "?text=" + encodeURIComponent(message) : ""}`;
const links = {
  phone: "tel:+" + number,
  instagram: store.sameAs[0],
  whatsapp: whatsapp(),
  hours: whatsapp("Olá, Rosa & Mar! Poderiam me informar os horários de funcionamento da loja?"),
  route: "https://www.google.com/maps/dir/?api=1&destination=" + destination,
  google: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(store.name + ", " + district + ", Rio de Janeiro")
};
const askProduct = product => whatsapp(`Olá! Conheci a Rosa & Mar pelo site e me interessei pelo modelo ${product.name}. Poderia me informar o valor, as cores e os tamanhos disponíveis?`);
const waIcon = '<svg class="wa" aria-hidden="true"><use href="#whatsapp"/></svg>';
const productPath = "./assets/images/products/";
const favoritePanel = $("#favoritos");
const quick = $("#produto");
const menu = $("#menu");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function icons() {
  lucide.createIcons({ attrs: { "aria-hidden": "true", "stroke-width": 1.75 } });
  $$("svg[data-lucide]").forEach(icon => icon.removeAttribute("data-lucide"));
}

function populateContacts() {
  $$("[data-link]").forEach(link => {
    link.href = links[link.dataset.link];
    if (link.dataset.link !== "phone") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  const fill = (selector, text) => $$(selector).forEach(el => el.textContent = text);
  fill("#year", new Date().getFullYear());
  fill("[data-phone]", phone);
  fill("[data-handle]", "@" + new URL(links.instagram).pathname.split("/")[1]);
  fill("[data-address]", addressLines.join("\n"));
  const {ratingValue, reviewCount} = store.aggregateRating;
  fill("[data-rating]", ratingValue.toLocaleString("pt-BR"));
  fill("[data-count]", reviewCount);
  fill("[data-total]", `${reviewCount} avaliações`);
  document.documentElement.style.setProperty("--score", (ratingValue / 5 * 100) + "%");
  // Sem conexão, mantenha a rota e o endereço disponíveis em lugar do erro do navegador.
  const map = $(".map iframe");
  const loadMap = () => {
    map.hidden = !navigator.onLine;
    if (navigator.onLine && !map.hasAttribute("src")) {
      map.src = "https://www.google.com/maps?q=" + destination + "&hl=pt-BR&z=17&output=embed";
    }
  };
  window.addEventListener("online", loadMap);
  window.addEventListener("offline", loadMap);
  loadMap();
}

const grid = $(".products");
const filterBar = $(".filters");
const categories = ["Todos", ...new Set(products.map(p => p.category))];
const findProduct = id => products.find(product => product.id === id);
const picture = (p, index = 0) => `<img src="${productPath}${p.photos[index]}" alt="${index ? "Detalhe" : "Imagem"} de ${p.name} (ilustração)" loading="lazy" width="556" height="695">`;

function favoriteButton(p, showLabel = false) {
  return `<button class="favorite ${showLabel ? "label-btn" : "icon-button"}" data-favorite="${p.id}" aria-pressed="${favorites.has(p.id)}" aria-label="Favoritar ${p.name}">
    <i data-lucide="heart"></i>${showLabel ? "<span>Favoritar</span>" : ""}
  </button>`;
}

function card(p) {
  return `<article class="product">
    <div class="product-photo">
      <button data-piece="${p.id}" aria-label="Visualização rápida de ${p.name}" aria-haspopup="dialog">
        ${picture(p)}${p.photos.length > 1 ? picture(p, 1) : ""}
        <span class="peek"><i data-lucide="eye"></i><span>Visualização rápida</span></span>
      </button>
      ${favoriteButton(p)}
    </div>
    <p>${p.category}</p>
    <h3><button data-piece="${p.id}" aria-haspopup="dialog">${p.name}</button></h3>
    <a class="consult" href="${askProduct(p)}" target="_blank" rel="noopener noreferrer">${waIcon} Consultar pelo WhatsApp</a>
  </article>`;
}

function filter(category, animate = true) {
  const pieces = products.filter(p => category === "Todos" || p.category === category);
  $$("button", filterBar).forEach(button => button.setAttribute("aria-pressed", button.textContent === category));
  grid.innerHTML = pieces.map(card).join("");
  if (category === "Todos" && pieces.length % 4 === 3) {
    grid.insertAdjacentHTML("beforeend", `
      <a class="style-help" href="${whatsapp("Olá, Rosa & Mar! Gostaria de ajuda para escolher uma peça da coleção.")}" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true"><use href="#sun-sea"/></svg>
        <strong>Em dúvida sobre <em>qual escolher?</em></strong>
        <span>Fale com a gente <i data-lucide="arrow-up-right"></i></span>
      </a>`);
  }
  $("#results").textContent = `${pieces.length} ${pieces.length === 1 ? "peça" : "peças"} na seleção ${category}`;
  icons();
  if (animate && !reducedMotion.matches) {
    gsap.from(grid.children, {opacity: 0, y: 12, stagger: .045, duration: .35, clearProps: "opacity,transform"});
  }
  if (animate) ScrollTrigger.refresh();
}

filterBar.innerHTML = categories.map(value => `<button>${value}</button>`).join("");
filterBar.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button && button.getAttribute("aria-pressed") !== "true") filter(button.textContent);
});

function announce(message) {
  const toast = quick.open ? $(".toast", quick) : $("body > .toast");
  toast.textContent = message;
  toast.classList.add("active");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => toast.classList.remove("active"), 2100);
}

function updateButtons() {
  $$("[data-favorite]").forEach(button => {
    const selected = favorites.has(button.dataset.favorite);
    button.setAttribute("aria-pressed", selected);
    const span = $("span", button);
    if (span) span.textContent = selected ? "Nos favoritos" : "Favoritar";
  });
}

function refreshSaved() {
  const pieces = favorites.items();
  const count = pieces.length;
  $("#count").textContent = count;
  $(".favorites-button").setAttribute("aria-label", `Meus favoritos (${count})`);
  $(".selection-count").textContent = count === 1 ? "1 peça selecionada" : count + " peças selecionadas";
  const askAll = $("#ask-all");
  askAll.hidden = count === 0;
  if (count) {
    askAll.href = whatsapp(`Olá, Rosa & Mar! Conheci a loja pelo site e gostei destas peças:\n\n${pieces.map(p => "• " + p.name).join("\n")}\n\nGostaria de saber os valores e as opções de cores e tamanhos disponíveis.`);
  } else {
    askAll.removeAttribute("href");
  }
  $(".saved").innerHTML = count ? pieces.map(p => `
    <div class="saved-item">
      <button data-piece="${p.id}" aria-haspopup="dialog">${picture(p)}<span>${p.name}</span></button>
      <button class="icon-button" data-remove="${p.id}" aria-label="Remover ${p.name} dos favoritos"><i data-lucide="trash-2"></i></button>
    </div>`).join("") : `
    <div class="empty">
      <i data-lucide="heart"></i>
      <p>Seu próximo favorito está na coleção.</p>
      <span>Toque no coração das peças para guardá-las aqui e consultar todas de uma vez.</span>
    </div>`;
  updateButtons();
  icons();
}

window.addEventListener("favoriteschange", refreshSaved);

function toggleFavorite(button) {
  const position = $$("[data-remove]").indexOf(button);
  const saved = favorites.toggle(button.dataset.favorite || button.dataset.remove);
  if (position !== -1) {
    const remaining = $$("[data-remove]");
    (remaining[Math.min(position, remaining.length - 1)] || $(".drawer-bottom .text-link")).focus();
    return;
  }
  if (!reducedMotion.matches) {
    gsap.fromTo([$("svg", button), $("#count")], {scale: 1.36}, {scale: 1, duration: .42, ease: "back.out(2)"});
  }
  announce(saved ? "Peça salva nos favoritos" : "Peça removida dos favoritos");
}

// Para a prévia local, compartilhe o contato e a consulta da peça sem expor caminhos do computador.
function shareData(product) {
  const url = new URL(location.href);
  url.hash = "vitrine";
  url.search = "";
  url.searchParams.set("peca", product.id);
  return {
    title: product.name + " | Rosa & Mar",
    text: `Olha esta peça da Rosa & Mar: ${product.name}`,
    url: location.protocol === "file:" ? askProduct(product) : url.href
  };
}

async function share(product) {
  const data = shareData(product);
  if (navigator.share) {
    try { await navigator.share(data); return; }
    catch (error) { if (error.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(data.url);
    announce(location.protocol === "file:" ? "Link de consulta copiado" : "Link da peça copiado");
  } catch {
    const field = $(".copy-url", quick);
    field.hidden = false;
    field.value = data.url;
    field.select();
  }
}

const slidesA11y = {
  prevSlideMessage: "Anterior", nextSlideMessage: "Próximo",
  slideLabelMessage: "{{index}} de {{slidesLength}}",
  paginationBulletMessage: "Ir para {{index}}"
};

function carousel(element) {
  return new Swiper(element, {
    a11y: slidesA11y, speed: reducedMotion.matches ? 0 : 450, rewind: true, spaceBetween: 20,
    navigation: {prevEl: $(".prev", element), nextEl: $(".next", element)},
    pagination: {el: $(".pagination", element), clickable: true}
  });
}

let gallery;
let currentProduct;
function showPiece(product) {
  currentProduct = product;
  $(".quick-body").innerHTML = `
    <div class="swiper gallery" aria-label="Fotos da peça">
      <div class="swiper-wrapper">
        ${product.photos.map((_, i) => `<div class="swiper-slide">${picture(product, i)}</div>`).join("")}
      </div>
      <button class="icon-button prev" aria-label="Foto anterior"><i data-lucide="chevron-left"></i></button>
      <button class="icon-button next" aria-label="Próxima foto"><i data-lucide="chevron-right"></i></button>
      <div class="pagination"></div>
    </div>
    <div class="info">
      <p class="eyebrow">${product.category}</p>
      <h2 id="piece-name">${product.name}</h2>
      <p>${product.description}</p>
      <p class="fineprint">Imagens ilustrativas. Peça fotos reais à equipe.</p>
      <a class="text-link" href="${whatsapp("Olá, Rosa & Mar! Quais cores e tamanhos estão disponíveis para o modelo " + product.name + "?")}" target="_blank" rel="noopener noreferrer"><i data-lucide="ruler"></i> Consultar cores e tamanhos</a>
      <a class="btn" href="${askProduct(product)}" target="_blank" rel="noopener noreferrer">${waIcon} Falar pelo WhatsApp</a>
      <div class="quick-actions">
        ${favoriteButton(product, true)}
        <button class="label-btn share"><i data-lucide="share-2"></i>Compartilhar</button>
      </div>
      <input class="copy-url" aria-label="Copie o link da peça" readonly hidden>
    </div>`;
  icons();
  updateButtons();
  quick.showModal();
  quick.scrollTop = 0;
  gallery = carousel($(".gallery"));
}
quick.addEventListener("close", () => {
  gallery?.destroy();
  $(".toast", quick).classList.remove("active");
  if (favoritePanel.open) {
    ($(`[data-piece="${currentProduct.id}"]`, favoritePanel) || $(".close", favoritePanel)).focus();
  }
  const url = new URL(location.href);
  if (url.searchParams.has("peca") && location.protocol !== "file:") {
    url.searchParams.delete("peca");
    history.replaceState(null, "", url);
  }
});

// Dialog mantém o foco dentro da janela e oferece Esc e restauração do foco nativos.
$$("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});

document.addEventListener("click", event => {
  const control = event.target.closest("button, a");
  if (!control) return;
  const data = control.dataset;
  if (data.open) {
    const panel = document.getElementById(data.open);
    panel.showModal();
    panel.scrollTop = 0;
  } else if (control.matches(".close")) {
    control.closest("dialog").close();
  } else if (control.matches("[data-favorite], [data-remove]")) {
    toggleFavorite(control);
  } else if (data.piece) {
    showPiece(findProduct(data.piece));
  } else if (control.matches(".share")) {
    share(currentProduct);
  } else if (control.matches('a[href^="#"]')) {
    control.closest("dialog")?.close();
    if (data.category) filter(data.category);
  }
});

populateContacts();
$("nav", menu).innerHTML = $(".main-nav").innerHTML;
filter("Todos", false);
refreshSaved();
carousel($(".testimonials"));
const linkedProduct = findProduct(new URLSearchParams(location.search).get("peca"));
if (linkedProduct) showPiece(linkedProduct);

const zones = ["inicio", "colecao", "historia", "avaliacoes", "localizacao"].map(id => document.getElementById(id));
const topNav = $(".masthead");
const backTop = $(".back-top");
const shortcuts = $(".floating");
const touchZones = $$(".category-grid, .showcase, .mosaic, .contact, .closing");
const compact = matchMedia("(max-width: 959px)");
const progress = $(".progress");
let activeZone;
let queued = false;
function updateScroll() {
  queued = false;
  const extent = document.documentElement.scrollHeight - innerHeight;
  const covered = compact.matches && touchZones.some(zone => {
    const { top, bottom } = zone.getBoundingClientRect();
    return top <= innerHeight && bottom >= innerHeight - 116;
  });
  const current = scrollY < 10 ? "inicio" :
    zones.filter(el => el.getBoundingClientRect().top < innerHeight * .34).pop()?.id;
  progress.style.transform = `scaleX(${scrollY / Math.max(1, extent)})`;
  topNav.classList.toggle("pinned", scrollY > 34);
  backTop.classList.toggle("visible", scrollY > innerHeight);
  shortcuts.classList.toggle("after-hero", scrollY > 260);
  shortcuts.classList.toggle("covered", covered);
  if (current === activeZone) return;
  activeZone = current;
  $$(".main-nav a, #menu nav a").forEach(a => {
    if (a.hash === "#" + activeZone) a.setAttribute("aria-current", "location");
    else a.removeAttribute("aria-current");
  });
}
function queueScroll() {
  if (!queued) requestAnimationFrame(updateScroll);
  queued = true;
}
window.addEventListener("scroll", queueScroll, {passive: true});
window.addEventListener("resize", queueScroll);
new ResizeObserver(queueScroll).observe(document.body);
updateScroll();
