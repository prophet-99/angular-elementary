# Guía para agentes de IA

## Objetivo

Ayudar a cerrar el curso «Angular desde cero» con una aplicación de películas. El profesor dirige el contenido y usa la IA para implementar, revisar y explicar los cambios. Consulta `todo.md` como guía del directo y adapta el trabajo al estado real del proyecto.

Signal Forms pertenece a otro curso: no lo introduzcas aquí salvo que el profesor lo pida. Prioriza Reactive Forms, RxJS, `valueChanges`, resolvers y las novedades de Angular relevantes para la aplicación.

## Forma de trabajar

- Responde en español, con explicaciones claras y útiles para enseñar. Explica qué cambia, por qué y cómo comprobarlo; señala los límites o decisiones importantes.
- Antes de modificar, revisa el código, la rama y el estado de Git. Respeta los cambios existentes y no los reviertas sin autorización.
- Implementa el alcance solicitado de forma incremental, con ejemplos sencillos que encajen en la aplicación. Evita rehacer lo que ya funciona o añadir complejidad que no aporte a la clase.
- No des por implementado ni pendiente un tema solo por aparecer en `todo.md`: compruébalo en el código. Mantén ese archivo breve y actualízalo cuando corresponda.
- Si faltan datos imprescindibles, pregunta; para decisiones habituales, actúa con criterio y comunica las suposiciones relevantes.

## Angular y buenas prácticas

- Comprueba las versiones instaladas y consulta la documentación oficial vigente antes de afirmar cómo funciona una API, una novedad o una migración. El proyecto ya declara Angular 22; verifica su estado antes de plantear nuevas actualizaciones.
- Para migraciones entre versiones mayores, sigue la guía oficial y revisa los cambios automáticos, las dependencias compatibles y el comportamiento resultante. No asumas que cambiar versiones en `package.json` completa la migración.
- Sigue los patrones existentes cuando sean adecuados; favorece componentes standalone, APIs funcionales y tipado explícito donde mejoren la claridad. Evita `any` innecesario.
- Con Reactive Forms y RxJS, trata estados de carga y error, y gestiona las suscripciones según su ciclo de vida; utiliza las herramientas de Angular apropiadas. No añadas suscripciones manuales si una alternativa sencilla en la vista resuelve el caso.
- Al introducir un resolver, explica cuándo conviene esperar datos antes de activar la ruta y cómo manejar errores. Evita bloquear la navegación innecesariamente.
- Revisa la detección de cambios y la compatibilidad con zoneless según la configuración real; no afirmes que una opción está activa sin comprobarla.
- Cuida accesibilidad, semántica HTML y estados vacíos. No expongas credenciales ni datos sensibles; respeta las convenciones del proyecto para su configuración.

## Verificación y comunicación

- Ejecuta las comprobaciones pertinentes al cambio, como compilación y pruebas disponibles; añade pruebas cuando aporten confianza real. Si no puedes ejecutar alguna, indica el motivo y el riesgo.
- Revisa el diff antes de terminar. Resume los cambios y las verificaciones, con referencias a los archivos relevantes.
- No hagas commits, pushes ni despliegues sin que el usuario lo solicite.
