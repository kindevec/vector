# VECTOR · Consultoría estratégica B2B

Aplicación web de Vector para consultar sus servicios, leer artículos y preparar solicitudes de contacto y diagnóstico.

## Ejecutar en Windows

Desde la carpeta de la aplicación, usa Bun para instalar las versiones fijadas en `bun.lock`, compilar y abrir la vista previa.

```powershell
bun install --frozen-lockfile
bun run build
bun run preview --host 127.0.0.1 --port 4173 --strictPort
```

Abre [http://127.0.0.1:4173/](http://127.0.0.1:4173/). La vista previa está disponible mientras sigue activo el comando. Si ya están instaladas las dependencias y existe `dist`, basta con ejecutar el último comando.

## Desarrollo y verificaciones

```powershell
bun run dev --host 127.0.0.1
bun run lint
bun test
```

## Publicación

Firebase Hosting publica el sitio en [vectordemoec.web.app](https://vectordemoec.web.app/). Desde esta carpeta, con Firebase CLI autenticada, ejecuta:

```powershell
firebase deploy --only hosting --project vectordemoec
```

El despliegue compila el sitio en `dist` y sirve `index.html` para rutas de la aplicación como `/consultoria` y `/articulos/...`.

Los formularios validan los datos en el navegador y preparan un enlace a WhatsApp. Para recibir solicitudes, actualiza `CORPORATE_CONTACT.whatsappPhone` y `phoneDisplay` en `src/data/vectorData.ts` con el número oficial de Vector. El sitio funciona sin credenciales de Gemini. Algunas imágenes y fuentes se cargan desde internet.
