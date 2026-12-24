# ⛵ Capitán RioPla

Dashboard náutico para el Río de la Plata y Canal costanero.

## 📲 Instalar

Abrí en **Chrome Android**: https://erbenzo.github.io/capitan-rdlp/

Chrome muestra el banner **"Instalar Capitán RDLP"** automáticamente.

Cachafaz (Keth One-off/ Albin) 
Eduardo Benzo

Versión V1-8-6  4/7/2026
Versión V1-8-5 28/6/2026
Versión V1-8-16 22/9/2026
Version V1.9.6 25/9/2026
Versión V1-9-10 2/12/2026
Versión V1-9-11 2/12/2026
Versión V1-9-12 2/12/2026
Versión V1-9-13 3/12/2026
Versión V1-9-14 3/12/2026
Versión V1-9-15 22/12/2026
Versión V1-9-16 23/12/2026
Versión V1-9-17 24/12/2026
Versión V1-9-19 24/12/2026
Versión V1-9-20 24/12/2026

## 🆕 Novedades V1-9-20 (seguridad)

- **Sin intermediarios de terceros:** SHN, METAR y Norden se leen directo o por el Worker propio `rdlp-cors`. Se quitaron los 5 proxies públicos.
- **Librerías propias:** Leaflet, leaflet-rotate y Chart.js están en `lib/` (paquetes oficiales de npm).
- **AIS:** nombre y destino de los barcos se muestran siempre como texto.

## Novedades V1-9-19

- Aviso de boya en la proa: si el rumbo pasa a menos de 15 m de una boya del Canal Costanero o de la Banco Sur.

## Novedades V1-9-18

- Pantalla siempre encendida también en navegadores que niegan el bloqueo, en la carta y en el Tablero.
- Alarma de canal: solo entre KM 20,2 y KM 24; suena apenas se activa si el barco ya está al costado.

## Novedades V1-9-17

- **Hombre al agua:** botón nuevo en la carta. Un toque marca el punto y muestra flecha, rumbo, distancia y tiempo en una franja que no tapa el mapa, con acceso al 106. Si la app se cierra, lo recupera.
- **Deriva estimada:** salvavidas opacado y zona probable de búsqueda, con la corriente y el viento usados. Es orientativa, solo para la zona del Canal Costanero, y todavía no fue comprobada en el agua.
- **Fondeo:** la alarma sigue activa al volver al Tablero y avisa si el GPS deja de dar datos.
- **Sin conexión:** la app abre sin internet (`sw.js` nuevo), con la parte de la carta ya vista.
- **GPS:** un corte de señal ya no activa el modo demo ni mueve el barco a una posición falsa.
- **Pantalla:** letra Outfit en toda la app, y barco en su posición exacta en BARCO↑ horizontal.

## 🆕 Novedades V1-9-16

- **Radioavisos SHN:** adaptado al nuevo sistema del SHN; los avisos vigentes se leen de su API (`api.shn.gob.ar/radioavisos/vigentes/RDP`), vía el Worker `rdlp-cors`. Al tocar un aviso se ve su texto completo.
- **Si falla la lectura:** cartel rojo y última lista real leída, con su fecha. Se eliminó la lista fija de mayo 2026.
- **Clasificación:** obstrucciones y restos a flor de agua pasan a Crítico; señales faltantes, a la deriva o fuera de servicio, tiro y buceo, a Precaución.

## 🆕 Novedades V1-9-15

- **Tarjeta inicial única:** el semáforo, la causa principal y las demás alertas activas van en una sola tarjeta, sin repetirse (antes eran dos carteles).
- **Texto y semáforo coherentes:** si la precaución es por caída de presión, poca visibilidad, bajante o norte persistente con calor húmedo, el título lo dice.
- **Niebla:** ya no se pronostica por la humedad de la lluvia, y no llega a "probable" si el modelo da más de 10 km de visibilidad.

## 🆕 Novedades V1-9-14

- **AIS sin datos:** si la app está conectada pero no llega ningún barco durante 5 minutos, aparece el aviso "AIS sin datos: falla del servicio aisstream". Explica que las antenas de aisstream en la zona están caídas y que no es una falla de la app. El botón AIS queda con borde naranja mientras dure la falla.
- **Ver en MarineTraffic:** antes de abrirlo, la app avisa que al salir de la carta deja de seguir la posición. MarineTraffic se abre centrado en la zona del mapa.

## 🆕 Novedades V1-9-13

- **Manual actualizado** con todas las novedades desde la 1.9.7 (sección Novedades, Nivel del río INA, Nubosidad 72h, Radar y mapa de viento).
- **Mareógrafo CNSI validado:** si la lectura es vieja, está fuera de rango o no coincide con el SHN (por ejemplo, un nivel negativo en plena crecida) se descarta y se usa SHN/INA. Corrige la falsa alerta "Nivel bajo -2.61 m" del 2-3/12/2026.

## 🆕 Novedades V1-9-12

- **AIS:** ahora también muestra barcos Clase B (veleros y lanchas), reconecta al volver a la carta, recuerda los barcos vistos en la última hora (atenuados si hace más de 15 min) y el botón AIS tiene un contador de barcos.
- **Radar Ezeiza:** si el SMN no está publicando imágenes, la tarjeta lo avisa como "Fuera de servicio (SMN)" en vez de un error de conexión.

## 🆕 Novedades V1-9-11

- **Nubosidad Buenos Aires 72h:** gráfico nuevo al final del Tablero, con nubes altas, medias y bajas, estado del cielo (espléndido, cúmulos, estratos, niebla, lluvia), tormentas/cumulonimbus y paso de frentes fríos. Tocando el gráfico se ve el detalle de cada hora.
- **Marea en San Isidro:** desde 2 m se muestra en rojo y negrita, con aviso de crecida.
- **Carta:** las boyas mantienen su color en modo navegación nocturna; la pantalla no se apaga mientras la carta está abierta.
- **Zona CANAL:** ahora va de las boyas verdes a las rojas, con 10 m de margen en KM 20,2–21 y 20 m en el resto, y una curva de respeto a 20 m de la boya Banco Sur.
- **Boyado UNEN actualizado:** KM 23 Verde nueva, 4 señales más, posiciones corregidas y Banco W retirada.

## 🆕 Novedades V1-9-10

- **Mareas SHN:** adaptado al nuevo sitio del Servicio de Hidrografía Naval. Las alturas (cada 15 min) y el pronóstico mareológico ahora se leen de su API nueva (`api.shn.gob.ar`), vía el Worker `rdlp-cors`. La estación "Buenos Aires" del SHN ahora se llama "Palermo".
- **Nivel Río Luján (INA):** los puntos del SHN observado vuelven a aparecer (nuevo CSV de 10 días del SHN).
- **Luna:** la salida y la puesta ahora se calculan astronómicamente para San Isidro (antes era una aproximación que podía errar hasta ~3 h). La iluminación también es la real.
