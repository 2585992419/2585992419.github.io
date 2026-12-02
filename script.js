const products = [
  { collection: 'New Arrival', name: 'Shearling Mule', model: '718', page: 3, editorial: 4, price: 399, original: 439, sizes: [36,37,38,39,40], tone: 'warm' },
  { collection: 'New Arrival', name: 'Soft Lined Mule', model: '801-A', page: 5, editorial: 6, price: 399, original: 449, sizes: [35,36,37,38,39,40], tone: 'light' },
  { collection: 'New Arrival', name: 'Contrast Loafer', model: '801-B', page: 7, editorial: 8, price: 419, original: 469, sizes: [35,36,37,38,39,40], tone: 'dark' },
  { collection: 'New Arrival', name: 'Winter Mary Jane', model: '719-A', page: 9, editorial: 10, price: 349, original: 389, sizes: [35,36,37,38,39,40], tone: 'warm' },
  { collection: 'New Arrival', name: 'Velvet Mary Jane', model: '719-B', page: 11, editorial: 12, price: 349, original: 389, sizes: [35,36,37,38,39,40], tone: 'dark' },
  { collection: 'Classic', name: 'Minimal Sneaker', model: '771', page: 13, editorial: 14, price: 339, original: 389, sizes: [35,36,37,38,39], tone: 'light' },
  { collection: 'Classic', name: 'Court Sneaker', model: '775', page: 15, editorial: 16, price: 339, original: 389, sizes: [35,36,37,38,39,40], tone: 'light' },
  { collection: 'Classic', name: 'Metallic Trainer', model: '902', page: 17, editorial: 18, price: 419, original: 459, sizes: [35,36,37,38,39,40], tone: 'warm' },
  { collection: 'Classic', name: 'Shearling Slip-on', model: '1008-A', page: 19, editorial: 20, price: 299, original: 429, sizes: [36,37,38,39,40], tone: 'warm' },
  { collection: 'Classic', name: 'Suede Ankle Boot', model: '1008-B', page: 21, editorial: 22, price: 389, original: 449, sizes: [36,37,38,39], tone: 'dark' },
  { collection: 'Classic', name: 'Winter Platform Boot', model: '1008-C', page: 23, editorial: 24, price: 369, original: 529, sizes: [36,37,38,39], tone: 'dark' },
  { collection: 'Classic', name: 'Retro Mary Jane', model: '719-C', page: 25, editorial: 26, price: 299, original: 339, sizes: [35,36,37,38,39], tone: 'warm' },
  { collection: 'Classic', name: 'Slim Court Sneaker', model: '745', page: 27, editorial: 28, price: 269, original: 319, sizes: [35,36,37,38,39,40], tone: 'light' },
  { collection: 'Classic', name: 'T-Bar Sneaker', model: '719-D', page: 29, editorial: 30, price: 289, original: 339, sizes: [35,36,37,38,39,40], tone: 'light' },
  { collection: 'Classic', name: 'Soft Ballet Sneaker', model: '719-E', page: 31, editorial: 32, price: 319, original: 369, sizes: [35,36,37,38,39], tone: 'light' },
  { collection: 'Classic', name: 'Modern Ballet Flat', model: '901', page: 33, editorial: 34, price: 419, original: 469, sizes: [35,36,37,38,39], tone: 'dark' }
];

const pagePath = n => `assets/pages/page-${String(n).padStart(2, '0')}.jpg`;
const money = n => `¥${n}`;
const newRail = document.querySelector('#newRail');
const classicGrid = document.querySelector('#classicGrid');
const dialog = document.querySelector('#productDialog');

function cardTemplate(product, index) {
  return `
    <article class="product-card" tabindex="0" role="button" data-model="${product.model}" data-tone="${product.tone}" aria-label="查看 ${product.name} 详情">
      <div class="product-image">
        <img loading="lazy" src="${pagePath(product.editorial)}" alt="${product.name} editorial image" />
        <span class="product-index">${String(index + 1).padStart(2, '0')}</span>
      </div>
      <div class="product-meta">
        <div>
          <h3>${product.name}</h3>
          <p>Model ${product.model} · ${product.sizes[0]}—${product.sizes.at(-1)}</p>
        </div>
        <div class="product-price">${money(product.price)} <del>${money(product.original)}</del></div>
      </div>
    </article>`;
}

const newProducts = products.filter(p => p.collection === 'New Arrival');
const classicProducts = products.filter(p => p.collection === 'Classic');
newRail.innerHTML = newProducts.map(cardTemplate).join('');
classicGrid.innerHTML = classicProducts.map(cardTemplate).join('');

function openProduct(model) {
  const product = products.find(p => p.model === model);
  if (!product) return;
  document.querySelector('#dialogImage').src = pagePath(product.page);
  document.querySelector('#dialogImage').alt = `${product.name} 产品详情`;
  document.querySelector('#dialogCollection').textContent = product.collection;
  document.querySelector('#dialogName').textContent = product.name;
  document.querySelector('#dialogModel').textContent = `Model ${product.model}`;
  document.querySelector('#dialogPrice').textContent = money(product.price);
  document.querySelector('#dialogOriginal').textContent = money(product.original);
  document.querySelector('#dialogSizes').innerHTML = product.sizes.map(size => `<button type="button" aria-label="选择 ${size} 码">${size}</button>`).join('');
  const wish = document.querySelector('#wishButton');
  wish.textContent = 'Add to wishlist';
  wish.classList.remove('saved');
  dialog.showModal();
  document.body.classList.add('dialog-open');
}

document.addEventListener('click', event => {
  const card = event.target.closest('.product-card');
  if (card) openProduct(card.dataset.model);

  const size = event.target.closest('.size-list button');
  if (size) {
    size.parentElement.querySelectorAll('button').forEach(btn => btn.classList.remove('active'));
    size.classList.add('active');
  }
});

document.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('product-card')) {
    event.preventDefault();
    openProduct(event.target.dataset.model);
  }
});

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const rect = dialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) dialog.close();
});
dialog.addEventListener('close', () => document.body.classList.remove('dialog-open'));

document.querySelector('#wishButton').addEventListener('click', event => {
  event.currentTarget.classList.toggle('saved');
  event.currentTarget.textContent = event.currentTarget.classList.contains('saved') ? 'Saved to wishlist ✓' : 'Add to wishlist';
});

document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const value = button.dataset.filter;
    classicGrid.querySelectorAll('.product-card').forEach(card => {
      card.classList.toggle('is-hidden', value !== 'all' && card.dataset.tone !== value);
    });
  });
});

const menuButton = document.querySelector('.menu-button');
menuButton.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuButton.setAttribute('aria-expanded', String(open));
  document.querySelector('.mobile-menu').setAttribute('aria-hidden', String(!open));
});
document.querySelectorAll('.mobile-menu a').forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  menuButton.setAttribute('aria-expanded', 'false');
  document.querySelector('.mobile-menu').setAttribute('aria-hidden', 'true');
}));

let isDown = false;
let startX = 0;
let scrollLeft = 0;
newRail.addEventListener('pointerdown', event => {
  isDown = true;
  startX = event.pageX;
  scrollLeft = newRail.scrollLeft;
  newRail.classList.add('dragging');
});
newRail.addEventListener('pointermove', event => {
  if (!isDown) return;
  const distance = (event.pageX - startX) * 1.15;
  newRail.scrollLeft = scrollLeft - distance;
});
['pointerup', 'pointercancel', 'pointerleave'].forEach(type => newRail.addEventListener(type, () => {
  isDown = false;
  newRail.classList.remove('dragging');
}));

const railProgress = document.querySelector('.rail-line i');
newRail.addEventListener('scroll', () => {
  const max = newRail.scrollWidth - newRail.clientWidth;
  const progress = max > 0 ? newRail.scrollLeft / max : 0;
  railProgress.style.transform = `scaleX(${0.3 + progress * 0.7})`;
});

window.addEventListener('load', () => document.body.classList.add('loaded'));
setTimeout(() => document.body.classList.add('loaded'), 1800);
