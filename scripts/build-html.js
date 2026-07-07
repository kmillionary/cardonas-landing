const fs = require("fs");
const path = require("path");
const {
  callLabel,
  callUrl,
  portfolioItems,
  services,
  whatsappUrl,
} = require("../data/site-content");

const rootDir = path.resolve(__dirname, "..");
const templatePath = path.join(rootDir, "src", "templates", "index.template.html");
const outputPath = path.join(rootDir, "index.html");

const portfolioInitialVisible = 18;

function renderServiceItem(service) {
  return `                                <div class="swiper-slide h-auto flex flex-col">
                                    <img class="w-full aspect-[7/4] object-cover${service.id === "carpinteria" ? " object-top" : ""}" src="${service.image}" width="${service.width}" height="${service.height}" alt="${service.alt}" loading="lazy" decoding="async" />
                                    <div class="grow bg-white px-4 py-6">
                                        <a class="inline-block font-montserrat font-bold text-xl decoration-blue-500 decoration-2 underline-offset-2 hover:underline" href="${service.link}" target="_blank" rel="noreferrer">${service.title}</a>
                                        <div class="text-sm text-gray-500 italic">${service.description}</div>
                                    </div>
                                </div>`;
}

function renderMedia(media, index) {
  const commonAttrs = `class="portfolio-card group" data-portfolio-item data-item-index="${index}"`;
  const aosDelay = (index % 6) * 100;
  const eager = index < 4;
  const loading = eager ? 'eager' : 'lazy';
  const fetchPriority = eager ? 'high' : 'low';
  const lightboxAttrs = `data-lightbox-trigger data-media-type="${media.type}" data-media-src="${media.src}"${media.poster ? ` data-media-poster="${media.poster}"` : ""} data-media-alt="${media.alt}"`;
  const mediaMarkup = media.type === "video"
    ? `                                        <button class="portfolio-card-media-button" type="button" ${lightboxAttrs} aria-label="Abrir video: ${media.alt}">
                                            <div class="portfolio-card-media-shell">
                                                <video class="portfolio-card-media" muted playsinline loop preload="metadata" poster="${media.poster}" data-portfolio-video aria-label="${media.alt}">
                                                    <source src="${media.src}" type="video/mp4" />
                                                </video>
                                                <span class="portfolio-video-badge">Video</span>
                                            </div>
                                        </button>`
    : `                                        <button class="portfolio-card-media-button" type="button" ${lightboxAttrs} aria-label="Abrir imagen: ${media.alt}">
                                            <div class="portfolio-card-media-shell">
                                                <img class="portfolio-card-media" src="${media.src}" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="${loading}" fetchpriority="${fetchPriority}" decoding="async" />
                                            </div>
                                        </button>`;

  return `                                    <article ${commonAttrs} data-aos="fade-up" data-aos-anchor="[data-aos-id-inspiration]" data-aos-delay="${aosDelay}">
                                        <div class="portfolio-card-surface">
${mediaMarkup}
                                            <div class="portfolio-card-body portfolio-card-body-minimal">
                                                <div class="portfolio-card-bottom-row">
                                                    <div class="portfolio-card-bottom-copy">
                                                        <h3 class="portfolio-card-title">${media.title}</h3>
                                                        <p class="portfolio-card-caption">${media.serviceLabel}</p>
                                                    </div>
                                                    <button class="portfolio-card-more" type="button" aria-label="Más opciones">
                                                        <svg viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M4 10a1.5 1.5 0 1 1 0 .001V10Zm6 0a1.5 1.5 0 1 1 0 .001V10Zm6 0a1.5 1.5 0 1 1 0 .001V10Z" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </article>`;
}

const template = fs.readFileSync(templatePath, "utf8");

const output = template
  .replace("{{WHATSAPP_URL}}", whatsappUrl)
  .replaceAll("{{CALL_URL}}", callUrl)
  .replaceAll("{{CALL_LABEL}}", callLabel)
  .replace("{{SERVICES_CAROUSEL_ITEMS}}", services.map(renderServiceItem).join("\n"))
  .replace("{{PORTFOLIO_MEDIA_ITEMS}}", portfolioItems.map(renderMedia).join("\n"))
  .replaceAll("{{PORTFOLIO_INITIAL_VISIBLE}}", String(portfolioInitialVisible))
  .replaceAll("{{WHATSAPP_URL}}", whatsappUrl);

fs.writeFileSync(outputPath, output);
