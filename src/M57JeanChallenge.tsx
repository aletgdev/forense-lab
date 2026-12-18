import { BookOpen, ChevronDown } from 'lucide-react'

const disclosureClass =
  'cursor-pointer rounded-md px-2 py-1.5 font-semibold text-teal-900 hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 in-[.catalog-dark]:text-teal-200 in-[.catalog-dark]:hover:bg-teal-400/10 in-[.catalog-dark]:focus-visible:outline-teal-300'

export default function M57JeanChallenge() {
  return (
    <details className="group/challenge mt-3 rounded-lg border border-teal-200 bg-teal-50/60 in-[.catalog-dark]:border-teal-400/30 in-[.catalog-dark]:bg-teal-400/5">
      <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-semibold text-teal-900 hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 [&::-webkit-details-marker]:hidden in-[.catalog-dark]:text-teal-200 in-[.catalog-dark]:hover:bg-teal-400/10 in-[.catalog-dark]:focus-visible:outline-teal-300">
        <BookOpen aria-hidden="true" className="size-4 shrink-0" />
        Reto guiado: la hoja de cálculo de Jean
        <ChevronDown aria-hidden="true" className="ml-auto size-4 shrink-0 group-open/challenge:rotate-180" />
      </summary>

      <div className="space-y-4 border-t border-teal-200 px-3.5 py-4 text-sm leading-6 text-slate-700 in-[.catalog-dark]:border-teal-400/20 in-[.catalog-dark]:text-slate-200">
        <p>
          Una hoja de cálculo confidencial apareció en el foro de una empresa competidora.
          Examina la imagen del portátil de Jean y documenta qué pruebas encuentras en el
          disco sobre el recorrido del archivo.
        </p>

        <div>
          <h3 className="font-semibold text-slate-950 in-[.catalog-dark]:text-slate-100">Preguntas</h3>
          <ol className="mt-1 list-decimal space-y-2 pl-5">
            <li>¿Qué segmentos necesitas descargar y cuál seleccionas al importar la imagen?</li>
            <li>¿Cómo se llama la hoja de cálculo buscada? Si la encuentras, anota su ruta y una fecha relevante.</li>
            <li>¿Qué evidencia vincularía la hoja de cálculo con un correo? Ordena los eventos que puedas respaldar e indica qué queda por demostrar.</li>
          </ol>
        </div>

        <div className="space-y-1">
          <details>
            <summary className={disclosureClass}>Pista 1 · Abrir la imagen</summary>
            <p className="mt-1 px-2">
              Los archivos de la descarga comparten el mismo nombre base. Colócalos en la
              misma carpeta antes de crear un caso en tu herramienta forense.
            </p>
          </details>

          <details>
            <summary className={disclosureClass}>Pista 2 · Relacionar el archivo y el correo</summary>
            <p className="mt-1 px-2">
              Empieza con una búsqueda por extensión. Después, busca el nombre del archivo
              entre los mensajes y adjuntos que tu herramienta haya podido extraer.
            </p>
          </details>
        </div>

        <details className="border-t border-teal-200 pt-2 in-[.catalog-dark]:border-teal-400/20">
          <summary className={disclosureClass}>Ver solución y criterios de revisión</summary>
          <ol className="mt-2 list-decimal space-y-2 pl-5">
            <li>
              Descarga <code>nps-2008-jean.E01</code> y <code>nps-2008-jean.E02</code>.
              Guárdalos juntos y selecciona <code>.E01</code> como primer segmento.
            </li>
            <li>
              El archivo buscado es <code>m57plan.xlsx</code>. En tu informe, indica la ruta
              observada, el tipo de fecha que anotaste y su zona horaria. Distingue las
              marcas del sistema de archivos de los metadatos internos del documento.
            </li>
            <li>
              Una copia en un correo de salida se puede vincular al documento si comparas
              el adjunto con el archivo del disco. Si puedes extraer ambos, un hash igual
              respalda que son la misma copia. Registra el mensaje, sus destinatarios y su
              fecha si los encuentras. La publicación posterior en el foro requiere su
              propia evidencia. Indica los eventos que queden por corroborar.
            </li>
          </ol>
          <p className="mt-3 px-2 text-xs leading-5 text-slate-600 in-[.catalog-dark]:text-slate-300">
            Guía de revisión de Forense Lab basada en el material público del caso.
          </p>
        </details>
      </div>
    </details>
  )
}
