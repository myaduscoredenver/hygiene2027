const $ = id => document.getElementById(id);
const add = (parent, tag, value) => {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  parent.append(node);
  return node;
};
const link = (parent, label, href) => {
  const node = add(parent, 'a', label);
  node.href = href;
  return node;
};
const branded = new URLSearchParams(location.search).get('view') !== 'unbranded';
const nav = document.querySelector('nav');
document.title = listing.address;
document.querySelectorAll('.address').forEach(node => node.textContent = listing.address);
for (const key of ['address', 'location', 'headline', 'price', 'status']) {
  $(key).textContent = listing[key];
}
if (branded && listing.openHouseAnnouncement && listing.openHouses.length) {
  add($('description'), 'p', listing.openHouseAnnouncement).className = 'open-house-announcement';
}
for (const paragraph of [listing.description].flat()) {
  add($('description'), 'p', paragraph);
}
$('price').hidden = !listing.price;
$('status').hidden = !listing.status;
if (listing.mapQuery) {
  const map = new URL('https://www.google.com/maps/search/');
  map.searchParams.set('api', '1');
  map.searchParams.set('query', listing.mapQuery);
  $('map').href = map;
  $('map').hidden = false;
}
$('hero').src = listing.photos[0].src;
$('hero').alt = listing.photos[0].alt;
link(nav,'Property','#property');
link(nav,'Photos','#photos');
for (const [value,label] of listing.facts) {
  const fact = add($('facts'),'div');
  add(fact,'dt',value);
  add(fact,'dd',label);
}
$('spaces').hidden = !listing.spaces.length;
for (const space of listing.spaces) {
  const card = add($('space-list'),'article');
  add(card,'h3',space.name);
  add(card,'p',space.description);
}

const dialog = document.querySelector('dialog');
let collection = [];
let current = 0;
let trigger;
const show = index => {
  current = (index + collection.length) % collection.length;
  const photo = collection[current];
  $('large').src = photo.src;
  $('large').alt = photo.alt;
  $('caption').textContent = `${photo.alt} · ${current + 1} of ${collection.length}`;
};
function renderImages(container, images) {
  container.replaceChildren();
  images.forEach((photo,index) => {
    const button = add(container,'button');
    button.type = 'button';
    button.className = 'photo';
    button.setAttribute('aria-label','Enlarge ' + photo.alt);
    const image = add(button,'img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    button.onclick = () => {
      trigger = button;
      dialog.classList.toggle('plan-viewer', container === $('plan-list'));
      collection = images;
      $('prev').hidden = $('next').hidden = collection.length < 2;
      show(index);
      dialog.showModal();
      $('close').focus();
    };
  });
}
const galleryGroups = new Set([...listing.galleryGroups, ...listing.photos.map(photo => photo.group)]);
for (const group of ['All photos', ...galleryGroups]) {
  const choice = add($('filters'),'button',group);
  choice.type = 'button';
  choice.setAttribute('aria-pressed','false');
  choice.onclick = () => {
    for (const button of $('filters').children) button.setAttribute('aria-pressed',String(button === choice));
    const photos = group === 'All photos' ? listing.photos : listing.photos.filter(photo => photo.group === group || photo.alsoIn?.includes(group));
    $('gallery-empty').hidden = photos.length > 0;
    $('photo-count').textContent = photos.length + (photos.length === 1 ? ' photo' : ' photos');
    renderImages($('gallery'),photos);
  };
}
$('filters').firstElementChild.click();
$('close').onclick = () => dialog.close();
$('prev').onclick = () => show(current - 1);
$('next').onclick = () => show(current + 1);
dialog.addEventListener('close', () => trigger?.focus());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});
let touchStart;
dialog.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, {passive:true});
dialog.addEventListener('touchend', event => {
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 50) show(current + (distance < 0 ? 1 : -1));
}, {passive:true});

if (listing.floorPlans.length || listing.floorPlanPdf) {
  $('plans').hidden = false;
  link(nav, 'Floor Plan', '#plans');
  if (listing.floorPlanPdf) {
    const pdf = link($('plan-download'), 'Download floor plan (PDF)', listing.floorPlanPdf);
    pdf.download = '';
  }
  renderImages($('plan-list'), listing.floorPlans);
}

function renderEmbed(container, media, title, linkLabel, allow) {
  if (!media?.embed) return;
  container.replaceChildren();
  const frame = add(container, 'iframe');
  frame.title = title + ' of ' + listing.address;
  frame.loading = 'lazy';
  frame.allowFullscreen = true;
  frame.allow = allow;
  frame.src = media.embed;
  const full = link(container, linkLabel, media.link || media.embed);
  full.target = '_blank';
  full.rel = 'noopener';
}
link(nav, '3D Tour', '#tour');
renderEmbed($('tour-content'), listing.tour, '3D Matterport Virtual Tour', 'Open full-screen tour', 'fullscreen; xr-spatial-tracking');
link(nav, 'Aerial Video', '#aerial-video');
renderEmbed($('aerial-content'), listing.aerialVideo, 'Aerial Video', 'Open aerial video', 'fullscreen; picture-in-picture');

if (listing.documents.length) {
  $('documents').hidden = false;
  link(nav, 'Documents', '#documents');
  for (const file of listing.documents) {
    const documentLink = link(add($('document-list'), 'li'), file.label, file.src);
    documentLink.target = '_blank';
    documentLink.rel = 'noopener';
  }
}
if (branded && listing.openHouses.length) {
  $('open-house').hidden = false;
  link(nav, 'Open House', '#open-house');
  for (const time of listing.openHouses) add($('open-house-list'), 'li', time);
}
if (branded && listing.agent) {
  $('contact').hidden = false;
  link(nav,'Contact','#contact');
  const {name, brokerage, phone, email, showingUrl} = listing.agent;
  $('agent').textContent = [name, brokerage].filter(Boolean).join(' · ');
  $('hero-showing').hidden = !phone && !email && !showingUrl;
  if (showingUrl) {
    link($('contact-links'), 'Request a showing', showingUrl).className = 'button';
  }
  if (phone) {
    link($('contact-links'), 'Call ' + phone, 'tel:' + phone).className = 'button';
    link($('contact-links'), 'Text about this property', 'sms:' + phone).className = 'button';
  }
  if (email) {
    const subject = encodeURIComponent('Showing inquiry: ' + listing.address);
    link($('contact-links'), 'Email about a showing', 'mailto:' + email + '?subject=' + subject).className = 'button';
  }
}
