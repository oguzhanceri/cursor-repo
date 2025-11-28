# HTML Boilerplate Kullanım Kılavuzu

## Proje Genel Bakış

Bu, Vite, Handlebars ve Tailwind CSS ile oluşturulmuş modern bir HTML şablonudur. Bileşen tabanlı mimari, utility-first CSS yaklaşımı ve modern JavaScript özellikleri ile web projeleri için sağlam bir temel sağlar.

## Proje Yapısı

```
src/
├── components/           # Handlebars bileşenleri
│   ├── blocks/          # Blok seviyesi bileşenler (carousel, hero-section, content-section)
│   ├── inlines/         # Satır içi bileşenler (butonlar, formlar, ikonlar, prose)
│   ├── layouts/         # Düzen bileşenleri (header, footer, document)
│   └── overlays/        # Overlay bileşenleri (modaller, popoverlar)
├── data/                # JSON veri dosyaları
│   ├── content/         # Sayfa içerik verileri
│   ├── navigation.json  # Navigasyon yapısı
│   └── site.json        # Site konfigürasyonu
├── public/              # Statik varlıklar
│   └── assets/          # Resimler, fontlar, videolar, dosyalar
├── script/              # JavaScript dosyaları
│   └── config/          # Konfigürasyon dosyaları
├── style/               # CSS dosyaları
│   └── config/          # CSS konfigürasyonu
└── index.html           # Ana HTML dosyası
```

## Temel Özellikler

### 1. Bileşen Sistemi
- **Handlebars tabanlı**: Tüm bileşenler `.hbs` dosyaları kullanır
- **Modüler yapı**: Bileşenler türe göre organize edilmiştir (blocks, inlines, layouts, overlays)
- **Veri odaklı**: Bileşenler JSON dosyalarından veri alır
- **Props desteği**: Bileşenler `class` ve `props` özelliklerini kabul eder

### 2. CSS Yardımcıları
Proje kapsamlı bir CSS yardımcıları seti içerir:

**Tipografi:**
- `writing-vertical-rl` - Dikey metin yazma
- `text-orientation-mixed` - Metin yönlendirme
- `text-box-trim-none`, `text-box-trim-start`, `text-box-trim-end`, `text-box-trim-both` - Metin kutusu kırpma
- `line-clamp` - Satır sınırlama


**Kaydırma çubukları:**
- `scrollbar-none`, `scrollbar-auto`, `scrollbar-thin`, `scrollbar-color-*` - Kaydırma çubuğu yardımcıları

**Animasyonlar:**
- `animation-ease-*` - Animasyon yumuşaklığı yardımcıları
- `edge-mask-y`, `edge-mask-x` - Kenar maskeleme yardımcıları

**Aralık Yardımcıları:**
- `range1`, `range2`, `range3`, `range4`, `range5` - Responsive aralık yardımcıları

### 3. JavaScript Özellikleri

**Data Animation:**
```html
<div data-animation="on:scroll, threshold:0.3, reset:on-leave"></div>
<div data-animation="on:load"></div>
<div data-animation="reveal"></div>
<div data-animation="on:scroll, media:(width < 1024px)"></div>
```

**Data Carousel:**
```html
{{#> blocks/carousel class="my-carousel" data-carousel-id="c1" data-carousel="autoplay:5000, speed:900, loop:true, fadeEffect:true, pagination:true, navigation:true" data-carousel-breakpoints='{"768": {"slidesPerView": 2}, "1024": {"slidesPerView": 3}}'}}
   <div class="swiper-slide">Slide 1</div>
   <div class="swiper-slide">Slide 2</div>
{{/blocks/carousel}}

<button class="carousel-prev" data-carousel-id="c1">Önceki</button>
<button class="carousel-next" data-carousel-id="c1">Sonraki</button>
<div class="carousel-pagination" data-carousel-id="c1"></div>
```

**Data Scroll:**
```html
<div data-scroll="direction, position, offset:80%, reset:at-top, reset:at-right"></div>
<main data-scroll="sync, syncButtons:[data-tabs], syncActiveClass:is-active"></main>
```

**Data Toggle:**
```html
<div data-toggle="self, target:.menu, scope:.nav, lock-scroll, media:(width < 1024px), delay:100, focus, outside-close"></div>
```

### 4. Bağımlılıklar

**Temel:**
- Vite - Build aracı ve dev sunucusu
- Handlebars - Şablon motoru
- Tailwind CSS - Utility-first CSS framework

**JavaScript Kütüphaneleri:**
- Swiper - Carousel/slider kütüphanesi
- GSAP - Animasyon kütüphanesi (opsiyonel)
- Lenis - Yumuşak kaydırma (opsiyonel)
- Fancybox - Lightbox kütüphanesi (opsiyonel)
- JS Cookie - Çerez yönetimi (opsiyonel)

## Kullanım Örnekleri

### Yeni Sayfa Oluşturma
1. `src/` dizininde yeni bir HTML dosyası oluşturun
2. Düzen bileşenlerini kullanın:
```html
{{> layouts/header title="Sayfa Başlığı"}}

<main id="main" class="relative z-10 block w-full">
   <!-- İçeriğiniz burada -->
</main>

{{> layouts/footer}}
```

### Bileşen Kullanımı
```html
<!-- Buton bileşeni -->
{{> inlines/button/link content="Tıkla" url="https://example.com" class="custom-class"}}

<!-- Form input -->
{{> inlines/form/input type="text" placeholder="Metin girin" class="w-full"}}

<!-- Carousel -->
{{> blocks/carousel class="my-carousel" data-carousel="autoplay:3000"}}
   <!-- Carousel slaytları -->
{{/blocks/carousel}}
```

### Veri Yönetimi
Sayfa verilerini saklamak için `src/data/` içinde JSON dosyaları oluşturun:
```json
{
   "title": "Sayfa Başlığı",
   "content": "Sayfa içeriği",
   "items": [
      {"name": "Öğe 1", "url": "/item1"},
      {"name": "Öğe 2", "url": "/item2"}
   ]
}
```

## Geliştirme Komutları

```bash
# Bağımlılıkları yükle
yarn install

# Geliştirme sunucusunu başlat
yarn watch

# Üretim için build al
yarn build

# Üretim build'ini önizle
yarn preview
```

## Özellik Detayları

### JavaScript Data Attributes

**Data Animation:**
- `data-animation="on:scroll"` - Scroll'da tetikle
- `data-animation="on:load"` - Yüklemede tetikle
- `data-animation="threshold:0.5"` - %50 görünürlükte tetikle
- `data-animation="reset:on-leave"` - Görünümden çıkınca sıfırla
- `data-animation="media:(width < 768px)"` - Sadece mobilde çalış

**Data Carousel:**
- `data-carousel="autoplay:3000"` - 3 saniyede bir otomatik geçiş
- `data-carousel="speed:500"` - 500ms geçiş hızı
- `data-carousel="loop:true"` - Sonsuz döngü
- `data-carousel="fadeEffect:true"` - Fade efekti
- `data-carousel="pagination:true"` - Sayfalama göster
- `data-carousel="navigation:true"` - Navigasyon göster

**Data Scroll:**
- `data-scroll="direction"` - Scroll yönünü algıla
- `data-scroll="position"` - Scroll pozisyonunu algıla
- `data-scroll="offset:100px"` - 100px offset
- `data-scroll="reset:at-top"` - Üstte sıfırla

**Data Toggle:**
- `data-toggle="self"` - Kendi üzerinde toggle
- `data-toggle="target:.menu"` - .menu elementinde toggle
- `data-toggle="scope:.nav"` - .nav içinde tek seferde
- `data-toggle="lock-scroll"` - Scroll'u kilitle
- `data-toggle="delay:100"` - 100ms gecikme
- `data-toggle="focus"` - İlk focusable elemente odaklan
- `data-toggle="outside-close"` - Dışarı tıklayınca kapat

## Gelişmiş Özellikler

### From-To Responsive Sistemi

Proje, responsive tasarım için gelişmiş bir from-to sistemi kullanır:

```html
<!-- Text sizing with from-to -->
<h1 class="text-from-20 text-to-40">Responsive Title</h1>

<!-- Padding with from-to -->
<div class="p-from-16 p-to-32">Responsive Padding</div>

<!-- Gap with from-to -->
<div class="gap-from-15 gap-to-65 flex">Responsive Gap</div>

<!-- Range utilities -->
<div class="range1-from-116 range1-to-224 w-(--range1)">Custom Range</div>
```

**From-To Sistemi Özellikleri:**
- `text-from-20 text-to-40`: 40px'den 20px'e responsive text
- `p-from-16 p-to-32`: 32px'den 16px'e responsive padding
- `gap-from-15 gap-to-65`: 15px'den 65px'e responsive gap
- `range1-range5`: Özel aralık değişkenleri

### Tema Değişkenleri

**theme.css** dosyasında CSS değişkenleri tanımlanır:

```css
@theme {
   /* Color Variables */
   --color-primary: #007bff;
   --color-secondary: #6c757d;
   --color-black: #000000;
   --color-white: #ffffff;

   /* Font Family */
   --font-sans: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
   --font-secondary: 'Custom Font', sans-serif;

   /* Spacing */
   --spacing: 0.0625rem;
}
```

**Yeni Değişken Ekleme:**
```css
@theme {
   /* Yeni renk değişkeni */
   --color-accent: #ff6b6b;
   
   /* Yeni font değişkeni */
   --font-display: 'Display Font', serif;
   
   /* Yeni spacing değişkeni */
   --section-padding: 4rem;
}
```

### Prose Sistemi

`prose.css` tipografi yardımcıları içerir. Uzun örnek markup'lar yerine, proje içinde `inlines/prose` partial'ını kullanarak metin bloklarını sarmalamanız yeterlidir. Örnek (kısa):

```html
<article class="prose relative z-5 block w-full">
</article>
```

Prose için kullanılabilecek sınıflar: `prose`, `prose body-xl`, `prose body-lg`, `prose body-md`, `prose body-sm`, `prose body-xs`, `prose muted`.

### VS Code snippets (.vscode)

Bu proje ile birlikte gelen `.vscode` snippets dosyaları, Handlebars ve proje bileşenleri için hızlı şablonlar sunar. Dosyalar:

- `.vscode/blocks.code-snippets` — blok düzeyinde bileşenleri (section, container, carousel) hızlı oluşturmak için. Örnek: `section` prefix ile <section> iskeleti eklenir.
- `.vscode/handlebars.code-snippets` — Handlebars döngüler ve koşullar için snippet'ler (ör. `hbs:each`, `hbs:ifelse`).
- `.vscode/inlines.code-snippets` — satır içi bileşenler ve HTML küçük parçalar (ör. `prose`, `icon`, `icon-rng`). `icon` snippet'leri DOM içinde sınıf bazlı yer tutucu oluşturur.
- `.vscode/partials.code-snippets` — buton, form input ve diğer partial çağrıları (`button:push`, `button:link`, `input`, `textarea`, `select`, `file`, `acceptance`).

Kullanım ipuçları:
- VS Code içinde snippet'leri kullanmak için, dosya tipiniz `.hbs`, `.html` veya Handlebars ortamında çalışırken snippet prefix'ini yazıp Tab ile genişletebilirsiniz.
- Snippet body'larında $1, $2 gibi yer tutucularla hızlı düzenleme yapılır; snippet'leri proje ihtiyaçlarınıza göre `.vscode` dosyalarında düzenleyebilirsiniz.

### Animasyon Sistemi

**animation.css** dosyası, gelişmiş animasyon sistemi sağlar:

```html
<!-- Reveal animation with custom properties -->
<div data-animation="reveal, on:scroll" 
     style="--duration: 1s; --delay: 0.2s; --translate-y: 30px;">
   Content with reveal animation
</div>

<!-- Staggered text animation -->
<h1>
   {{#each (split "Animated Text" " ") as |item index|}}
   <span class="inline-block" 
         data-animation="reveal, on:scroll" 
         style="--duration: 1s; --delay: calc({{index}} * 0.1s)">
      {{item}}
   </span>
   {{/each}}
</h1>
```

**Animation Özellikleri:**
- `--duration`: Animasyon süresi
- `--delay`: Animasyon gecikmesi
- `--translate-x`: X ekseni hareketi
- `--translate-y`: Y ekseni hareketi
- `--scale`: Ölçeklendirme

## Bileşen Sistemi Derinlemesine

### 1. Layout Bileşenleri
```html
<!-- Header with custom class -->
{{> layouts/header title="Page Title" class="custom-header"}}

<!-- Footer with props -->
{{> layouts/footer class="custom-footer" data-custom="value"}}
```

### 2. Satır İçi Bileşenleri
```html
<!-- Prose Component -->
{{#> inlines/prose class="prose body-lg text-center relative z-5 block w-full" data-animation="reveal, on:scroll" style="--duration: 1s; --delay: 0.3s"}}
<p>Proje kapsamında Türkiye halkının antropometrik ölçümleri yapılarak, sırt ve boynu doğru noktalarda destekleyecek koltuk iskeletinin boyutları belirleniyor.</p>
<p>Bu çalışmalar sonucu üretilecek prototip koltuklar gerçek ofis ortamlarında test edilecek.</p>
{{/inlines/prose}}

<!-- Button Components -->
{{> inlines/button/link content="Tıkla" url="https://example.com" class="bg-blue-500 hover:bg-blue-600"}}
{{> inlines/button/push content="Push Button" class="bg-green-500 hover:bg-green-600"}}

<!-- Form Components -->
{{> inlines/form/input type="email" placeholder="E-posta girin" class="w-full"}}
{{> inlines/form/textarea placeholder="Mesaj girin" class="w-full"}}
{{> inlines/form/select placeholder="Seçenek seçin" class="w-full"}}
{{> inlines/form/file class="w-full"}}
{{> inlines/form/acceptance}}
```

### 3. Blok Bileşenleri
```html
<!-- Hero Section -->
{{> blocks/hero-section}}

<!-- Content Section with Data -->
{{> blocks/content-section 
    title="Hizmetlerimiz" 
    miniTitle="Hizmetler" 
    subtitle="Size en iyi hizmeti sunmak için buradayız" 
    columns=3
    items=(array 
        (object title="Web Tasarım" content="Modern ve responsive web tasarımları" image="assets/image/photo/sample.webp" button=(object text="Detaylar" url="#"))
        (object title="Mobil Uygulama" content="iOS ve Android uygulamaları" image="assets/image/photo/sample.webp" button=(object text="Detaylar" url="#"))
    )
}}

<!-- Carousel with custom configuration -->
{{#> blocks/carousel class="my-carousel" data-carousel="autoplay:3000, speed:500, loop:true"}}
   <div class="swiper-slide">Slide 1</div>
   <div class="swiper-slide">Slide 2</div>
{{/blocks/carousel}}
```

### 4. Handlebars Yardımcıları
```html
<!-- #each Helper -->
{{#each (array "Item 1" "Item 2" "Item 3") as |item index|}}
<div class="item-{{index}}">{{item}}</div>
{{/each}}

<!-- #if Helper -->
{{#if condition}}
<div>This content is shown when condition is true</div>
{{/if}}

{{#unless condition}}
<div>This content is shown when condition is false</div>
{{/unless}}

<!-- Object Helper -->
{{#each (array (object title="Title 1" description="Description 1") (object title="Title 2" description="Description 2")) as |item|}}
<div>
   <h3>{{item.title}}</h3>
   <p>{{item.description}}</p>
</div>
{{/each}}

<!-- Split Helper -->
{{#each (split "Split Text Animation" " ") as |item index|}}
<span data-animation="reveal, on:scroll" style="--delay: calc({{index}} * 0.1s)">{{item}}</span>
{{/each}}
```

### 5. Bileşen Özellikleri ve Sınıfları
```html
<!-- Custom Classes -->
{{> inlines/button/link content="Button" url="#" class="bg-blue-500 hover:bg-blue-600"}}

<!-- Custom Props -->
{{> inlines/button/link content="Button" url="#" class="bg-green-500" data-custom="value" data-animation="reveal, on:scroll" }}

<!-- Conditional Rendering -->
{{#if showTitle}}
{{> inlines/title item="Conditional Title" }}
{{/if}}

<!-- Partial Blocks -->
{{#> blocks/carousel}}
   <!-- Custom carousel content -->
   <div class="swiper-slide">Custom Slide 1</div>
   <div class="swiper-slide">Custom Slide 2</div>
{{/blocks/carousel}}
```

## JavaScript Konfigürasyonu

**dependencies.js** - Ana bağımlılıklar:
```javascript
// Global variables
window.mobileBreakpoint = 1024
window.isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent)

// Swiper configuration
window.Swiper = Swiper
window.N = Navigation
window.P = Pagination

// Custom scripts
import { dataToggle, dataScroll, dataCarousel, dataAnimation } from '@webtaya/script-config'
dataToggle()
dataScroll()
dataCarousel()
dataAnimation()
```

**interaction.js** - Etkileşim yönetimi:
```javascript
// Mobile breakpoint detection
const mediaQuery = window.matchMedia(`(max-width: ${mobileBreakpoint - 1}px)`)
mediaQuery.addEventListener('change', () => {
   location.reload()
})
```

**animation.js** - Animasyon yönetimi:
```javascript
// Custom animation logic
// Bu dosya projeye özel animasyon mantığı için kullanılır
```

## Modül Örnek Analizi

```html
<section class="text-image-counter py-from-24 py-to-60 relative overflow-hidden w-full">
   <!-- Container with responsive max-width -->
   <div class="max-w-from-1024/1280 max-w-to-1920 container mx-auto w-full px-(--side-space)">
      
      <!-- Grid layout with responsive columns -->
      <div class="gap-from-15 gap-to-65 flex flex-col xl:bg-white">
         
         <!-- Two column grid -->
         <div class="gap-from-15/1280 gap-to-300 grid xl:grid-cols-[7.75fr_5.75fr]">
            
            <!-- Left column with animated text -->
            <div class="gap-from-10 gap-to-25 flex flex-col">
               <h6 class="text-from-16 text-to-20 font-secondary text-[#B96955] italic">
                  {{#each (split "Who We Are" " ") as |item index|}}
                  <span class="inline-block" 
                        data-animation="reveal, on:scroll"  
                        style="--duration: 1s; --delay: calc({{index}} * 0.07s)">
                     {{item}}
                  </span>
                  {{/each}}
               </h6>
            </div>
            
            <!-- Right column with animated paragraphs -->
            <div class="gap-from-15 gap-to-30 flex flex-col">
               <p class="text-from-16 text-to-20 leading-tight font-medium text-black/65">
                  {{#each (split "Paragraph text..." " ") as |item index|}}
                  <span class="inline-block" 
                        data-animation="reveal, on:scroll"  
                        style="--duration: 0.6s; --delay: calc({{index}} * 0.05s)">
                     {{item}}
                  </span>
                  {{/each}}
               </p>
            </div>
         </div>
         
         <!-- Video section with animation -->
         <div class="rounded-from-16 rounded-to-20 aspect-[82/35] size-full overflow-hidden">
            <div data-animation="reveal, on:scroll" 
                 style="--translate-y: 30px; --duration: 1s; --delay: 0.2s">
               <video src="assets/video/1.mp4" 
                      class="size-full object-cover object-center" 
                      muted loop playsinline></video>
            </div>
         </div>
         
         <!-- Counter section with loop -->
         <div class="mx-auto flex w-full flex-wrap items-center justify-between gap-32 xl:max-w-1115">
            {{#each (array (object title="+1M" image="4" text="Günlük Üretim") ...) }}
            <div data-animation="reveal, on:scroll" 
                 style="--translate-y: 30px; --duration: 1s; --delay: calc({{@index}} * 0.1s)" 
                 class="group flex shrink-0 max-xl:flex-1/3">
               <!-- Counter content -->
            </div>
            {{/each}}
         </div>
      </div>
   </div>
</section>
```

## En İyi Uygulamalar

1. **Component Organization**: Bileşenleri türlerine göre organize edin
2. **Data Management**: Verileri JSON dosyalarında tutun
3. **Responsive Design**: From To utility'lerini kullanın
4. **Animation**: Staggered animasyonlar için index kullanın
5. **Variables**: CSS değişkenlerini tema dosyasında tanımlayın
6. **Prose**: Uzun metinler için prose sınıfını kullanın