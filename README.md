# Cuchar.ia

Recetas ajustadas a tu cuerpo y a tu objetivo. Página estática (un solo `index.html`, sin compilación) servida con GitHub Pages. 100 % gratis para quien la usa.

## Qué hace

- Quien no entrena elige «No entreno: solo quiero cocinar» y ve las recetas con la ración normal, sin dar datos.
- Quien entrena introduce su edad, sexo, peso, altura, actividad y objetivo (perder grasa, mantenerse o ganar músculo). La página estima sus calorías y su proteína diarias (fórmula de Mifflin-St Jeor) y ajusta los gramos de cada receta a su ración.
- Categorías: gym, cocina en casa, Navidad, rápidas, desayunos, snacks y postres, vegetarianas y «Mis guardadas».
- «Crea tu receta»: buscador en lenguaje natural («algo dulce y rápido para la peli»). Funciona con reglas en el propio navegador, sin IA de pago ni servidor.
- «Mi cuenta»: recetas guardadas, registro de peso y un código de respaldo para recuperarlo todo en otro dispositivo, sin email ni contraseña.
- «¿Qué tienes en casa?»: la persona escribe o toca sus ingredientes y ve las recetas que puede hacer, con lo que le falta.
- Los datos se guardan solo en el navegador de cada persona (`localStorage`); no se envían a ningún servidor.

## Avisos

- Las recetas son propuestas aún sin probar en cocina, y los valores nutricionales son aproximados.
- Las cifras son orientativas y no sustituyen el consejo de un dietista-nutricionista o un médico.

## Editar recetas

Las recetas están en el array `R` dentro de `index.html`. Cada una tiene proteína (`P`), hidratos (`C`) y grasas (`F`) por ración, y los ingredientes por ración como `[cantidad, unidad, nombre]`. Las calorías se calculan solas (4·P + 4·C + 9·F).

## Archivos

- `index.html`: la web completa.
- `logo.svg`: logotipo de la marca.
