const fs = require("fs");
const path = require("path");
const {
  portfolioCategories,
  portfolioItems,
  services,
  whatsappUrl,
} = require("../data/site-content");

const rootDir = path.resolve(__dirname, "..");
const templatePath = path.join(rootDir, "src", "templates", "index.template.html");
const outputPath = path.join(rootDir, "index.html");

const portfolioInitialVisible = 9;

function renderServiceItem(service) {
  return `                                <div class="swiper-slide h-auto flex flex-col">
                                    <img class="w-full aspect-[7/4] object-cover${service.id === "carpinteria" ? " object-top" : ""}" src="${service.image}" width="${service.width}" height="${service.height}" alt="${service.alt}" loading="lazy" decoding="async" />
                                    <div class="grow bg-white px-4 py-6">
                                        <a class="inline-block font-montserrat font-bold text-xl decoration-blue-500 decoration-2 underline-offset-2 hover:underline" href="${service.link}" target="_blank" rel="noreferrer">${service.title}</a>
                                        <div class="text-sm text-gray-500 italic">${service.description}</div>
                                    </div>
                                </div>`;
}

function renderCategoryButton(category, isActive) {
  return `                                    <button class="portfolio-filter-btn relative font-medium text-gray-800 text-sm pl-3 pr-3 py-1.5 border rounded-full inline-flex m-1.5 transition duration-150 ease-in-out${isActive ? " bg-blue-100 border-blue-300" : " bg-white border-gray-200"}" type="button" data-category-button="${category.id}" aria-pressed="${isActive ? "true" : "false"}">
                                        <div class="flex items-center justify-center">
                                            <span>${category.label}</span>
                                        </div>
                                    </button>`;
}

function renderMedia(media, index) {
  const commonAttrs = `class="portfolio-card relative group hover:shadow-xl transition duration-150 ease-in-out" data-portfolio-item data-category="${media.category}" data-item-index="${index}"`;
  const aosDelay = (index % 6) * 100;

  if (media.type === "video") {
    return `                                    <article ${commonAttrs} data-aos="fade-down" data-aos-anchor="[data-aos-id-inspiration]" data-aos-delay="${aosDelay}">
                                        <button class="portfolio-video-trigger relative w-full overflow-hidden" type="button" data-deferred-video data-video-src="${media.src}"${media.poster ? ` data-video-poster="${media.poster}"` : ""} aria-label="Reproducir video: ${media.alt}">
                                            <img class="w-full aspect-square object-cover" src="${media.poster}" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="lazy" decoding="async" />
                                            <span class="portfolio-play-button" aria-hidden="true">
                                                <svg class="h-5 w-5 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6 4.5v11l9-5.5-9-5.5Z" />
                                                </svg>
                                            </span>
                                        </button>
                                    </article>`;
  }

  return `                                    <article ${commonAttrs} data-aos="fade-down" data-aos-anchor="[data-aos-id-inspiration]" data-aos-delay="${aosDelay}">
                                        <img class="w-full aspect-square object-cover" src="${media.src}" width="${media.width}" height="${media.height}" alt="${media.alt}" loading="lazy" decoding="async" />
                                    </article>`;
}

const template = fs.readFileSync(templatePath, "utf8");

const output = template
  .replace("{{WHATSAPP_URL}}", whatsappUrl)
  .replace("{{SERVICES_CAROUSEL_ITEMS}}", services.map(renderServiceItem).join("\n"))
  .replace(
    "{{PORTFOLIO_CATEGORY_BUTTONS}}",
    portfolioCategories.map((category, index) => renderCategoryButton(category, index === 0)).join("\n")
  )
  .replace("{{PORTFOLIO_MEDIA_ITEMS}}", portfolioItems.map(renderMedia).join("\n"))
  .replaceAll("{{PORTFOLIO_INITIAL_VISIBLE}}", String(portfolioInitialVisible))
  .replaceAll("{{WHATSAPP_URL}}", whatsappUrl);

fs.writeFileSync(outputPath, output);

