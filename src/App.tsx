/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const PROMPT_TEXT = `Mi MiniApp ya está conectada a GitHub y quiero publicarla correctamente en Vercel.

Revisa y prepara todo el proyecto para que funcione correctamente en Vercel como una aplicación web estática SPA.

Primero, revisa la estructura del proyecto y crea o corrige el archivo vercel.json para que Vercel utilice:

- Build Command: vite build
- Output Directory: dist/public

Configura también correctamente las rutas para que todas las pantallas de la aplicación funcionen en producción.

Segundo, revisa todos los recursos visuales de mi MiniApp, especialmente las imágenes. Quiero asegurarme de que todas las imágenes utilizadas estén realmente incluidas dentro del proyecto y que sus rutas funcionen correctamente después del despliegue.

Si alguna imagen utiliza una ruta local, temporal o una referencia que solamente funciona dentro de Manus, corrígela para que funcione correctamente en Vercel.

Asegúrate de que todas las imágenes y recursos visuales se incluyan correctamente durante el build y estén disponibles en el directorio final de publicación.

NO cambies el diseño, los colores, los textos, las funcionalidades ni la estructura visual de mi MiniApp.

Solo corrige los aspectos técnicos necesarios para que:

1. La MiniApp se publique correctamente en Vercel.
2. Vercel ejecute la aplicación y no muestre archivos de código directamente.
3. Todas las imágenes aparezcan correctamente.
4. Todas las rutas funcionen correctamente en producción.
5. El proyecto quede preparado para futuras actualizaciones.

Cuando termines, realiza una verificación del build de producción y comprueba que no existan errores relacionados con las rutas, imágenes o archivos estáticos.

Finalmente, sincroniza todos los cambios con mi repositorio de GitHub para que pueda realizar nuevamente el despliegue desde Vercel.

No elimines ninguna funcionalidad existente y no modifiques el contenido de mi MiniApp. Solo corrige y prepara técnicamente el proyecto para una publicación correcta en Vercel.`;

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROMPT_TEXT);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = PROMPT_TEXT;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2500);
    } catch {
      // Fallback in case clipboard API fails
      const textarea = document.createElement('textarea');
      textarea.value = PROMPT_TEXT;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2500);
    }
  };

  return (
    <main
      id="prompt-app-container"
      className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col items-center justify-center p-4 sm:p-6 md:p-10 selection:bg-zinc-700 selection:text-white"
    >
      <div className="w-full max-w-3xl flex flex-col items-center">
        {/* Encabezado pequeño */}
        <header className="mb-4 text-center">
          <h1
            id="prompt-title"
            className="text-xs sm:text-sm font-semibold tracking-widest text-zinc-400 uppercase"
          >
            PROMPT DE SOLUCIÓN
          </h1>
        </header>

        {/* Contenedor del Bloque de Prompt */}
        <section
          id="prompt-card"
          className="w-full bg-[#121215] border border-zinc-800/80 rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl flex flex-col gap-5"
        >
          {/* Único botón grande superior */}
          <button
            id="copy-prompt-btn"
            onClick={handleCopy}
            type="button"
            className={`w-full py-4 px-6 rounded-xl font-bold text-base sm:text-lg tracking-wide transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer shadow-md active:scale-[0.99] ${
              copied
                ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/30 ring-2 ring-emerald-400/40'
                : 'bg-white hover:bg-zinc-200 text-zinc-950 shadow-white/10 ring-1 ring-white/20 hover:shadow-lg'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
                <span>✓ COPIADO</span>
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
                <span>COPIAR PROMPT</span>
              </>
            )}
          </button>

          {/* Bloque de texto grande, limpio y fácil de leer */}
          <div
            id="prompt-text-content"
            className="w-full bg-[#0a0a0c] border border-zinc-800/60 rounded-xl p-4 sm:p-6 text-zinc-300 font-mono text-sm sm:text-base leading-relaxed whitespace-pre-wrap select-text break-words overflow-x-auto max-h-[60vh] overflow-y-auto"
          >
            {PROMPT_TEXT}
          </div>
        </section>
      </div>
    </main>
  );
}

