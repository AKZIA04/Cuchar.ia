# Cuchar.ia

Recetas ajustadas a tu cuerpo y a tu objetivo. Página estática (un solo `index.html`, sin compilación) servida con GitHub Pages. 100 % gratis para quien la usa.

## Qué hace

- Quien no entrena elige «No entreno: solo quiero cocinar» y ve las recetas con la ración normal, sin dar datos.
- Quien entrena introduce su edad, sexo, peso, altura, actividad y objetivo (perder grasa, mantenerse o ganar músculo). La página estima sus calorías y su proteína diarias (fórmula de Mifflin-St Jeor) y ajusta los gramos de cada receta a su ración.
- Categorías: gym, cocina en casa, Navidad, rápidas, desayunos, snacks y postres, vegetarianas y «Mis guardadas».
- «Crea tu receta»: buscador en lenguaje natural («algo dulce y rápido para la peli»). Funciona con reglas en el propio navegador, sin IA de pago ni servidor.
- «Mi cuenta»: recetas guardadas, registro de peso, cuenta con email (si Firebase está configurado) y un código de respaldo para recuperarlo todo en otro dispositivo.
- «Mis horarios de comida»: la persona pone sus horas y descarga un archivo de calendario (.ics) con avisos diarios (a la hora y, opcionalmente, 30 min antes). El calendario del móvil avisa aunque no abra la web; no necesita servidor.
- «¿Qué tienes en casa?»: la persona escribe o toca sus ingredientes y ve las recetas que puede hacer, con lo que le falta.
- Los datos se guardan solo en el navegador de cada persona (`localStorage`); no se envían a ningún servidor.

## Avisos

- Las recetas son propuestas aún sin probar en cocina, y los valores nutricionales son aproximados.
- Las cifras son orientativas y no sustituyen el consejo de un dietista-nutricionista o un médico.

## Editar recetas

Las recetas están en el array `R` dentro de `index.html`. Cada una tiene proteína (`P`), hidratos (`C`) y grasas (`F`) por ración, y los ingredientes por ración como `[cantidad, unidad, nombre]`. Las calorías se calculan solas (4·P + 4·C + 9·F).


## Cuentas con email (Firebase, plan gratuito)

Sin configurar, la web funciona en modo local: todo se guarda en el navegador de cada persona y se puede copiar con un código de respaldo. Para activar cuentas con email que funcionan en cualquier dispositivo:

1. Entra en https://console.firebase.google.com con una cuenta de Google y pulsa **Crear un proyecto** (por ejemplo, `cucharia`). Puedes desactivar Google Analytics. El plan **Spark** es gratuito y no pide tarjeta.
2. **Authentication** → Comenzar → **Método de acceso** → activa **Correo electrónico/contraseña**.
3. **Authentication** → **Configuración** → **Dominios autorizados** → añade `akzia04.github.io`.
4. **Firestore Database** → Crear base de datos → ubicación en Europa (por ejemplo, `eur3` o `europe-southwest1`) → modo producción.
5. **Firestore** → pestaña **Reglas** → pega el contenido de `firestore.rules` y pulsa **Publicar**.
6. **Configuración del proyecto** (rueda dentada) → **Tus apps** → icono web `</>` → registra la app (sin Hosting) → copia el objeto `firebaseConfig`.
7. Pega ese objeto en `firebase-config.js`, sustituyendo `null`, y súbelo a `main`.

## Política de privacidad

`privacidad.html` es una plantilla. Antes de activar las cuentas, rellena los campos marcados en amarillo (responsable, email de contacto y fecha) y, si puedes, haz que la revise alguien que conozca el RGPD.

## Archivos

- `index.html`: la web completa.
- `logo.svg`: logotipo de la marca.
- `firebase-config.js`: configuración de Firebase (en `null` = modo local).
- `firestore.rules`: reglas de seguridad para que cada persona solo vea sus datos.
- `privacidad.html`: política de privacidad (plantilla).
