export default {
  async fetch(request) {
    // Встроенный HTML с инлайновыми стилями Tailwind и шрифтами
    const html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Технические работы — Артур Атаров</title>
        <meta name="description" content="Сайт временно недоступен из-за технических работ.">
        <style>
            /* Шрифты Inter из вашего файла */
            @font-face {
              font-family: 'Inter'; font-style: normal; font-weight: 400; font-display: swap;
              src: url(https://gstatic.com) format('truetype');
            }
            @font-face {
              font-family: 'Inter'; font-style: normal; font-weight: 500; font-display: swap;
              src: url(https://gstatic.com) format('truetype');
            }
            @font-face {
              font-family: 'Inter'; font-style: normal; font-weight: 600; font-display: swap;
              src: url(https://gstatic.com) format('truetype');
            }
            @font-face {
              font-family: 'Inter'; font-style: normal; font-weight: 700; font-display: swap;
              src: url(https://gstatic.com) format('truetype');
            }
            @font-face {
              font-family: 'Inter'; font-style: normal; font-weight: 800; font-display: swap;
              src: url(https://gstatic.com) format('truetype');
            }

            /* Стили из status-pages.css (Tailwind) */
            *,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }*              ,:after,:before{box-sizing:border-box;border:0 solid #e5e7eb}:after,:before{--tw-content:""}:host,html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:Inter,sans-serif;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{cursor:default}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}
            
            /* Кастомные базовые стили из конца вашего CSS */
            :root{color-scheme:dark}html{scroll-behavior:smooth}body{background-color:#0b0f19;color:#f3f4f6;font-family:Inter,sans-serif;overflow-x:clip}
            .glass-card{background:rgba(17,24,39,.7);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid hsla(0,0%,100%,.08)}
            
            /* Набор утилит разметки для центрирования заглушки */
            .flex{display:flex}.flex-col{flex-direction:column}.items-center{align-items:center}.justify-center{justify-content:center}.text-center{text-align:center}.min-h-screen{min-height:100vh}.w-full{width:100%}.max-w-md{max-width:28rem}.p-6{padding:1.5rem}.p-8{padding:2rem}.rounded-2xl{border-radius:1rem}.shadow-2xl{--tw-shadow:0 25px 50px -12px rgba(0,0,0,.25);box-shadow:var(--tw-shadow)}
            .text-3xl{font-size:1.875rem;line-height:2.25rem}.font-bold{font-weight:700}.mb-4{margin-bottom:1rem}.mb-6{margin-bottom:1.5rem}.text-slate-400{color:#94a3b8}.text-sm{font-size:.875rem}.tracking-wider{letter-spacing:.05em}.uppercase{text-transform:uppercase}.text-cyan-400{color:#06b6d4}
            .status-button{display:inline-flex;align-items:center;justify-content:center;width:100%;padding:.75rem 1rem;font-weight:500;border-radius:.5rem;background-color:#06b6d4;color:#020617;transition:all .2s}
            .status-button:hover{background-color:#22d3ee}
            .status-button.secondary{background-color:rgba(31,41,55,.8);color:#f3f4f6;margin-top:.75rem;border:1px solid rgba(255,255,255,.08)}
            .status-button.secondary:hover{background-color:#2d3748}
            .status-code{font-size:5rem;font-weight:800;line-height:1;color:rgba(6,182,212,.15);margin-bottom:.5rem}
            .status-header{width:100%;padding:1.5rem;display:flex;justify-content:center;position:absolute;top:0}
            .brand{display:flex;align-items:center;gap:.5rem;font-weight:600;font-size:1.125rem}
            .brand-mark{display:inline-flex;align-items:center;justify-content:center;width:2rem;height:2rem;border-radius:.5rem;background:linear-gradient(to top right,#06b6d4,#3b82f6);color:#fff;font-weight:700;font-size:.875rem}
            .status-footer{width:100%;padding:1.5rem;text-align:center;color:#475569;font-size:.875rem;position:absolute;bottom:0}
        </style>
    </head>
    <body class="flex flex-col items-center justify-center min-h-screen">
        <header class="status-header">
            <div class="brand">
                <span class="brand-mark" aria-hidden="true">А</span>
                <span>Артур Атаров</span>
            </div>
        </header>

        <main class="w-full max-w-md p-4">
            <section class="glass-card rounded-2xl p-6 sm:p-8 text-center shadow-2xl relative overflow-hidden" aria-labelledby="status-title">
                <div class="status-code" aria-hidden="true">503</div>
                <h1 id="status-title" class="text-3xl font-bold mb-4">Технические работы</h1>
                <p class="text-slate-400 mb-6">Сайт временно недоступен. Мы обновляем сервис и скоро всё заработает. Попробуйте открыть страницу снова чуть позже.</p>
                <div class="status-actions">
                    <button class="status-button" type="button" onclick="location.reload()">Обновить страницу</button>
                    <a class="status-button secondary" href="tel:+79801482357">Позвонить</a>
                </div>
            </section>
        </main>

        <footer class="status-footer">Артур Атаров · ИТ-услуги</footer>
    </body>
    </html>
    `;

    return new Response(html, {
      status: 503,
      statusText: "Service Unavailable",
      headers: {
        "content-type": "text/html;charset=UTF-8",
        "Retry-After": "3600"
      }
    });
  }
};


