# ⛵ Capitán RioPla

Dashboard náutico para el Río de la Plata y Canal costanero.

## 📲 Instalar

Abrí en **Chrome Android**: https://erbenzo.github.io/capitan-rdlp/

Chrome muestra el banner **"Instalar Capitán RDLP"** automáticamente.

Cachafaz (Keth One-off/ Albin) 
Eduardo Benzo
erbenzo@ifts24.edu.ar

Versión V1-8-6  4/7/2026
Versión V1-8-5 28/6/2026
Versión V1-8-16 22/9/2026
Version V1.9.6 25/9/2026
Versión V1-9-10 2/12/2026

## 🆕 Novedades V1-9-10

- **Mareas SHN:** adaptado al nuevo sitio del Servicio de Hidrografía Naval. Las alturas (cada 15 min) y el pronóstico mareológico ahora se leen de su API nueva (`api.shn.gob.ar`), vía el Worker `rdlp-cors`. La estación "Buenos Aires" del SHN ahora se llama "Palermo".
- **Nivel Río Luján (INA):** los puntos del SHN observado vuelven a aparecer (nuevo CSV de 10 días del SHN).
- **Luna:** la salida y la puesta ahora se calculan astronómicamente para San Isidro (antes era una aproximación que podía errar hasta ~3 h). La iluminación también es la real.
