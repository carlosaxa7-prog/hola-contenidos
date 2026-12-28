# Hola — contenidos de juegos
Repositorio público independiente. Contiene únicamente símbolos y nombres de objetos cotidianos, sin datos personales ni código de la aplicación móvil.
- current.json: único paquete activo, con tres símbolos y nombres, utilizado para encontrar parejas y reconocer objetos.
- generate.cjs: selecciona uno de 24 conjuntos, en ciclos de 15 días a partir del 28/12/2026 a las 00:00 (UTC-03). Al finalizar 360 días vuelve al primero; el catálogo se puede ampliar.
- .github/workflows/renovar.yml: comprueba dos veces al día la renovación; solo publica si hay un cambio. Puede ejecutarse manualmente en Actions > Renovar juegos de Hola > Run workflow. GitHub puede retrasar ejecuciones programadas.
No cargar historias médicas, nombres de personas, fotos de usuarios, credenciales ni archivos de la app privada. No requiere instalar dependencias.
La app descarga exclusivamente current.json; los juegos locales sirven de alternativa sin conexión.
