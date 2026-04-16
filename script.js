// Lista inicial de produtos (adicione itens aqui facilmente)
const products = [
  {
    id: 1,
    title: 'Smartwatch Xiaomi Redmi Watch 5 Active Tela Lcd 2.00 Preto',
    description: 'Cor do bisel: Prateado.\nMaterial da pulseira: Silicone.\nVersão do smartwatch: Sport.\nTela LCD de alta resolução de 2,0" com 320 x 385 px para uma visualização clara e nítida.\nBateria com capacidade de 470 mAh proporcionando até 18 dias de autonomia.\nMonitoramento de saúde com frequência cardíaca e sensor SpO2 para controle diário.\nResistência à água até 50 m, ideal para atividades aquáticas.\nChamadas com cancelamento de ruído para comunicação sem interrupções.\nPulseira esportiva intercambiável para maior conforto e personalização.',
    image: 'https://http2.mlstatic.com/D_NQ_NP_2X_949046-MLA99507276886_112025-F.webp',
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_2X_949046-MLA99507276886_112025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_801811-MLA99991328787_112025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_754312-MLA99991309219_112025-F.webp'
    ],
    affiliate: 'https://mercadolivre.com/sec/1iSQJMA'
  },
  {
    id: 2,
    title: 'Air Fryer Philco 5,5l Cesto Quadrado 1500w Paf55a Cor Preto',
    description: 'Cor preto elegante que se adapta a cualquier cocina moderna.\nControle fácil e intuitivo com manípulos.\nCapacidade de 5,5 litros ideal para toda la familia.\nPotência de 1.5 kW para una cocción rápida y eficiente.',
    image: 'https://http2.mlstatic.com/D_NQ_NP_2X_852936-MLA99499880858_112025-F.webp',
    images: [
      'https://http2.mlstatic.com/D_NQ_NP_2X_852936-MLA99499880858_112025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_884320-MLA88337770721_072025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_808531-MLA88337770745_072025-F.webp',
      'https://http2.mlstatic.com/D_NQ_NP_2X_800064-MLA84850608951_052025-F.webp'
    ],
    affiliate: 'https://mercadolivre.com/sec/1qMhWk7'
  }
];

function createCard(product){
  const card = document.createElement('article');
  card.className = 'card';
  const imgWrap = document.createElement('div');
  imgWrap.className = 'product-img';
  const imgs = product.images && product.images.length ? product.images : (product.image ? [product.image] : []);
  if(imgs.length){
    const img = document.createElement('img');
    img.src = imgs[0];
    img.alt = product.title;
    img.dataset.index = '0';
    imgWrap.appendChild(img);

    const counter = document.createElement('div');
    counter.className = 'img-counter';
    counter.textContent = `1/${imgs.length}`;
    imgWrap.appendChild(counter);

    // abrir modal ao clicar na imagem do card
    imgWrap.addEventListener('click', ()=>{
      openProductModal(product);
    });
  } else {
    imgWrap.innerHTML = `<div style="padding:12px;color:rgba(255,255,255,0.85);text-align:center">Imagem em breve</div>`;
  }

  const title = document.createElement('h3');
  title.className = 'product-title';
  title.textContent = product.title;

  const desc = document.createElement('p');
  desc.className = 'product-desc';
  desc.textContent = product.description;

  const btn = document.createElement('a');
  btn.className = 'buy-btn';
  btn.textContent = 'Comprar';
  btn.href = product.affiliate || '#';
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';

  card.appendChild(imgWrap);
  card.appendChild(title);
  card.appendChild(desc);
  card.appendChild(btn);

  return card;
}

function renderProducts(list){
  const container = document.getElementById('products');
  container.innerHTML = '';
  list.forEach(p => container.appendChild(createCard(p)));
}

function addProduct(p){
  products.push(p);
  renderProducts(products);
}

// Inicialização
document.addEventListener('DOMContentLoaded', ()=>{
  document.getElementById('year').textContent = new Date().getFullYear();
  renderProducts(products);

  // Hide header when scrolling down, show when scrolling up
  const header = document.querySelector('.site-header');
  if(!header) return;
  let lastY = window.scrollY || 0;

  function onScroll(){
    const currentY = window.scrollY || 0;
    // Se o usuário rolou além de 120px, esconder o header permanentemente
    if(currentY > 120){
      header.classList.add('hidden');
    }
    // Só reaparece quando o usuário voltar ao topo absoluto
    if(currentY === 0){
      header.classList.remove('hidden');
    }
    lastY = currentY <= 0 ? 0 : currentY;
  }

  window.addEventListener('scroll', onScroll, {passive:true});
  window.addEventListener('resize', onScroll);
  onScroll();
});

// Medir altura real do header e atualizar a variável CSS para ajustar espaçamento
function updateHeaderHeightVar(){
  const header = document.querySelector('.site-header');
  if(!header) return;
  // medir sem transformar (temporariamente remover transform if hidden)
  const prevTransform = header.style.transform;
  header.style.transform = 'none';
  const h = Math.ceil(header.getBoundingClientRect().height);
  header.style.transform = prevTransform;
  // atualizar CSS variable no :root
  document.documentElement.style.setProperty('--header-height', h + 'px');
  // também ajustar padding-top da container diretamente para garantia
  const container = document.querySelector('.container');
  if(container) container.style.paddingTop = `calc(${h}px + 90px)`;
}

// executar ao carregar e ao redimensionar
window.addEventListener('load', updateHeaderHeightVar);
window.addEventListener('resize', updateHeaderHeightVar);
// chamada inicial
updateHeaderHeightVar();

// Exportar para console para facilitar testes rápidos
window.RZ = { products, addProduct, renderProducts };

/* Modal de produto: inicialização e funções */
let _modalInit = false;
let modalOverlay, modalMainImg, modalTitleEl, modalDescEl, modalBuyEl, modalThumbsEl, modalCounterEl, modalCloseBtn;

function initProductModal(){
  if(_modalInit) return;
  modalOverlay = document.getElementById('product-modal');
  if(!modalOverlay) return;
  modalMainImg = modalOverlay.querySelector('.modal-main-img');
  modalTitleEl = modalOverlay.querySelector('#modal-title');
  modalDescEl = modalOverlay.querySelector('.modal-desc');
  modalBuyEl = modalOverlay.querySelector('.modal-buy');
  modalThumbsEl = modalOverlay.querySelector('.modal-thumbs');
  modalCounterEl = modalOverlay.querySelector('.modal-counter');
  modalCloseBtn = modalOverlay.querySelector('.modal-close');

  modalCloseBtn.addEventListener('click', closeProductModal);
  modalOverlay.addEventListener('click', (e)=>{ if(e.target === modalOverlay) closeProductModal(); });
  document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeProductModal(); });
  _modalInit = true;
}

function openProductModal(product){
  initProductModal();
  if(!modalOverlay) return;
  const imgs = product.images && product.images.length ? product.images : (product.image ? [product.image] : []);
  // preencher dados
  modalTitleEl.textContent = product.title || '';
  modalDescEl.textContent = product.description || '';
  modalBuyEl.href = product.affiliate || '#';

  // main image
  const first = imgs[0] || '';
  modalMainImg.src = first;
  modalMainImg.alt = product.title || '';
  if(modalCounterEl) modalCounterEl.textContent = imgs.length ? `1/${imgs.length}` : '';

  // thumbs
  modalThumbsEl.innerHTML = '';
  imgs.forEach((src, i)=>{
    const t = document.createElement('div');
    t.className = 'thumb' + (i===0 ? ' active' : '');
    const im = document.createElement('img');
    im.src = src;
    im.alt = product.title || '';
    t.appendChild(im);
    t.addEventListener('click', ()=>{
      modalMainImg.src = src;
      // atualizar active
      modalThumbsEl.querySelectorAll('.thumb').forEach(node=>node.classList.remove('active'));
      t.classList.add('active');
      if(modalCounterEl) modalCounterEl.textContent = `${i+1}/${imgs.length}`;
    });
    modalThumbsEl.appendChild(t);
  });

  modalOverlay.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(){
  if(!modalOverlay) return;
  modalOverlay.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
