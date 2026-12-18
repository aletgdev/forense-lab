# Forense Lab

Forense Lab es una plataforma comunitaria de informática forense. El proyecto busca reunir imágenes de práctica con enlaces de descarga y retos guiados para que cualquier persona pueda practicar el análisis forense, registrar su progreso y participar en una clasificación mensual.

**Estado del proyecto** · En desarrollo. El catálogo, los retos, los logros y la clasificación que se describen aquí forman parte de la primera versión prevista.

## Cómo funcionará

### Imágenes forenses

Las personas con cuenta podrán enviar una ficha con un título, una descripción y un enlace de descarga. La ficha incluirá el formato, el tamaño, la procedencia, la licencia o permiso de distribución y, cuando esté disponible, la suma SHA-256 publicada por la fuente. En la primera versión, las imágenes se descargarán desde su fuente original o un alojamiento externo autorizado.

Cada ficha quedará pendiente de revisión antes de aparecer en el catálogo. Comparte únicamente material de práctica cuya distribución esté autorizada. Usa conjuntos de datos sintéticos o debidamente anonimizados y evita incluir credenciales o información de casos reales sin autorización. La comunidad podrá reportar enlaces rotos o fichas problemáticas.

### Retos

Cada reto indicará la imagen que se debe analizar, el objetivo, el nivel de dificultad y qué hay que entregar. Por ejemplo, un reto puede pedir identificar el sistema de archivos de una imagen o reconstruir una línea temporal. La plataforma validará las respuestas y registrará los retos completados en el perfil de cada participante.

### Logros y clasificación

- **Logros.** Se desbloquearán al alcanzar hitos como completar el primer reto, resolver retos de distintas categorías o publicar la primera ficha aprobada.
- **Clasificación mensual.** Se ordenará por los puntos obtenidos durante el mes. Completar un reto por primera vez y conseguir que se apruebe una ficha podrán sumar puntos según las reglas publicadas. Repetir un reto ya puntuado no volverá a sumar.
- **Progreso.** El perfil conservará los logros y los retos completados cuando comience un nuevo mes. La clasificación mostrará el alias de cada participante, su posición y sus puntos.

La validación de respuestas y la asignación de puntos se harán del lado del servidor. Los permisos de Supabase separarán las acciones de participantes y moderadores.

## Tecnología

- **Frontend.** React, TypeScript y Vite.
- **Backend.** Supabase Auth para las cuentas y PostgreSQL para las fichas, los retos, los logros y la puntuación.
- **Gestor de paquetes.** pnpm.

## Desarrollo local

Desde la carpeta del repositorio, con Node.js LTS y pnpm instalados:

```bash
pnpm install
```

Crea un archivo `.env.local` en la raíz y configura los datos de tu proyecto Supabase:

```dotenv
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Usa la clave publicable en el frontend y conserva las claves de servicio en el servidor. Estas variables estarán disponibles para el cliente cuando se integre Supabase.

```bash
pnpm dev
```

Para generar la compilación de producción en `dist/`, ejecuta `pnpm build`.
