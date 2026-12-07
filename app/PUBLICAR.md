# Publicar Our Place en Google Play — pasos para Oliver

La parte técnica ya está hecha: la app compila sola en GitHub (Actions → «App Android») y deja el APK y el AAB en Releases. Estos pasos son los que solo puedes hacer tú porque piden tu cuenta, tu DNI o tu dinero. Ve en orden.

## 1. Correo de soporte (5 min)
Crea en Gmail la cuenta **ourplace.soporte@gmail.com**. Es la que sale en la política de privacidad y en la ficha. Si ese nombre está cogido, dímelo y cambio el correo en los textos.

## 2. Supabase: base de datos y cuentas con correo y Google (15 min)
1. **SQL Editor:** pega todo `supabase/app.sql` y dale a Run. Hace estas cosas:
   - activa las cuentas con correo y Google, unidas a la tabla de cuentas de siempre;
   - activa las 3 partidas por cuenta;
   - crea la función de borrar cuenta.

   Se puede ejecutar más de una vez sin problema.
2. **Authentication → Sign In / Providers → Email:** déjalo activado. De momento **desactiva «Confirm email»** hasta tener el correo de envío del punto 4. Si no, nadie recibirá el correo de confirmación.
3. **Authentication → URL Configuration:**
   - Site URL: `https://oliver8998.github.io/nuestro-hogar/`
   - En Redirect URLs, añade `https://oliver8998.github.io/nuestro-hogar/nueva-clave.html`
4. **Correo de envío** (para «¿Has olvidado la contraseña?»): el correo de serie de Supabase solo envía a los miembros del proyecto, así que hace falta uno propio.
   1. En la cuenta ourplace.soporte@gmail.com, activa la verificación en dos pasos.
   2. Crea una «contraseña de aplicación» en https://myaccount.google.com/apppasswords.
   3. En Supabase → Authentication → Emails → SMTP Settings, activa Custom SMTP con estos datos:
      - Host `smtp.gmail.com`
      - Puerto `465`
      - Usuario `ourplace.soporte@gmail.com`
      - Contraseña: la de aplicación
      - Remitente «Our Place»
   4. Cuando esté, puedes volver a activar «Confirm email».
5. **Google:**
   1. En https://console.cloud.google.com usa el mismo proyecto que el de Firebase (paso 9).
   2. Configura la pantalla de consentimiento OAuth:
      - tipo externo;
      - nombre «Our Place»;
      - correo de soporte;
      - política de privacidad: `https://oliver8998.github.io/nuestro-hogar/privacidad.html`.
   3. En Credenciales, crea un **ID de cliente OAuth de tipo «Aplicación web»**:
      - Orígenes de JavaScript: `https://oliver8998.github.io`
      - URI de redirección: `https://lekqmspkizhxsceyswzu.supabase.co/auth/v1/callback`
   4. Crea también un **ID de cliente de tipo «Android»**:
      - paquete `com.ourplacegame.app`;
      - SHA-1 de tu llave de subida: `9B:03:24:ED:6C:C7:74:4C:EE:98:C4:AC:C7:04:03:4A:93:72:D9:BA`.

      Cuando subas la app a Play, crea otro cliente Android con el SHA-1 de «Firma de apps de Play». Está en Play Console → Configuración → Integridad de la app.
   5. En Supabase → Authentication → Providers → Google, actívalo y pega el Client ID y el Client Secret del cliente **web**.
   6. **Pásame el Client ID web**: lo pongo en el juego y aparece el botón «Continuar con Google». Solo funciona en el APK firmado, el que sale después del paso 4.

Las cuentas antiguas (usuario y contraseña) siguen funcionando. En la pantalla de partidas les sale un botón para añadir su correo o Google y juntar la cuenta.

## 3. Probar la app en tu móvil
Descarga el APK de prueba desde GitHub → Releases (la versión más nueva, `our-place-…-prueba.apk`) e instálalo en tu Samsung. Android te pedirá permiso para instalar apps de fuera de la tienda. Pruébalo todo y dime lo que falle: botón atrás, anuncios (salen los de prueba de Google), compartir el código, copia de seguridad…

## 4. Llave de firma → secretos de GitHub (5 min)
En tu carpeta `firma/` (no se sube a GitHub) están:
- `our-place-subida.jks`: la llave de subida.
- `FIRMA_BASE64.txt`, `FIRMA_CLAVE.txt` y `FIRMA_ALIAS.txt`.

1. **Guarda una copia de la carpeta `firma/` en un sitio seguro** (un USB o tu Drive). Si la pierdes, se puede pedir a Google que la cambie, pero es un lío.
2. En GitHub, ve al repo → Settings → Secrets and variables → Actions → New repository secret. Crea estos tres, pegando en cada uno el contenido del archivo del mismo nombre:
   - `FIRMA_BASE64`
   - `FIRMA_CLAVE`
   - `FIRMA_ALIAS`
3. Actions → «App Android» → Run workflow. Ahora sale firmada y en Releases aparecen `our-place-1.0.0.apk` y `our-place-1.0.0.aab`.

## 5. Cuenta de Google Play Console
1. Entra en https://play.google.com/console, crea una cuenta **personal** y paga los 25 $ (un solo pago).
2. Verifica tu identidad con el DNI y el teléfono. Tarda de unas horas a unos días.
3. Como cuenta personal nueva, antes de publicar tienes que hacer una **prueba cerrada con al menos 12 testers durante 14 días seguidos**. Busca ya 12 personas con Android (familia, amigos, clase) y apunta sus correos de Gmail.

## 6. Crear la app en Play Console
1. Crear app:
   - nombre «Our Place: casa en pareja»;
   - idioma predeterminado español (España);
   - tipo juego, gratis.
2. Ficha de Play Store: copia los textos de `app/tienda/FICHA.md` y sube las imágenes de `app/tienda/` (icono, gráfico destacado y las 6 capturas). Añade también la traducción al inglés con los textos y capturas `-en`.
3. Contenido de la app (menú de la izquierda, sección «Política»):
   - **Política de privacidad:** https://oliver8998.github.io/nuestro-hogar/privacidad.html
   - **Anuncios:** sí, la app contiene anuncios.
   - **Acceso a la app:** algunas funciones necesitan cuenta. Crea en el juego un usuario de prueba (por ejemplo `revisor.google`) y pon aquí el usuario y la contraseña para que los revisores puedan entrar.
   - **Clasificación de contenido:** responde como pone en `FICHA.md`.
   - **Público objetivo:** 16 en adelante.
   - **Seguridad de los datos:** responde como pone en `FICHA.md`. URL de borrado de la cuenta: https://oliver8998.github.io/nuestro-hogar/borrar-cuenta.html
   - **ID de publicidad:** sí, se usa para publicidad (AdMob).
4. Monetización → Productos integrados: crea los 5 productos de `FICHA.md` con esos ID exactos. Para eso Play pide antes una cuenta de comerciante, que se configura en Pagos.

## 7. Subir la primera versión
1. Pruebas → **Prueba interna** → Crear versión → sube el `.aab`. Acepta «Firma de apps de Play». Añádete como tester e instálala desde el enlace para comprobar que va.
2. Pruebas → **Prueba cerrada** → crea una pista, sube el mismo `.aab`, añade la lista con los 12 correos y envía a revisión. Cuando la aprueben, mándales el enlace de suscripción. **Tienen que tener la app instalada los 14 días.**
3. Pasados los 14 días: Panel → «Solicitar acceso a producción». Responde las preguntas sobre la prueba y, cuando lo aprueben, publicas en Producción.

## 8. AdMob (anuncios de verdad)
1. Entra en https://admob.google.com con tu cuenta de Google y añade una app Android, de momento «no publicada en una tienda».
2. Crea un bloque de anuncios de tipo **Bonificado**.
3. Pásame los dos ID:
   - el de la app, `ca-app-pub-…~…`;
   - el del bloque, `ca-app-pub-…/…`.

   Los pongo en `app/config.json` y quito el modo de prueba. Hasta entonces salen anuncios de prueba de Google.
4. AdMob → Privacidad y mensajes → RGPD → crea y publica el mensaje de consentimiento. Sin él, en Europa no sale el formulario de consentimiento.
5. Cuando la app esté publicada, enlázala con Play desde AdMob. AdMob pedirá un archivo `app-ads.txt` en tu web; te ayudo a montarlo cuando llegue ese momento.

## 9. Firebase (avisos al móvil en la app)
1. Entra en https://console.firebase.google.com y crea un proyecto «Our Place». Analytics no hace falta.
2. Añade una app Android con el paquete **com.ourplacegame.app** y descarga `google-services.json`.
3. En GitHub, crea un secreto `GOOGLE_SERVICES_JSON` y pega dentro el contenido del archivo.
4. En Firebase → Configuración del proyecto → Cuentas de servicio → Generar nueva clave privada. Se descarga un JSON.
5. En Supabase → Edge Functions → Secrets, crea `FCM_CUENTA` con todo el contenido de ese JSON. Después vuelve a desplegar la función `avisar` con el código nuevo de `supabase/functions/avisar/index.ts` (desde el editor de la función: pegar y Deploy).
6. Vuelve a compilar la app (Run workflow).

## Versiones nuevas
Cada vez que quieras sacar una versión, dímelo. Yo subo `version` en `package.json` y GitHub compila solo. El número interno de versión (versionCode) sube automáticamente en cada compilación. Después subes el `.aab` nuevo en Play Console.
