# Evidencias SDD y Jira — no inventar información

El enunciado dice "SDD" y "Jira", pero no define aquí qué significa SDD ni qué
entregables específicos exige el profesor. Confirma esta parte con la guía de clase.

## Si SDD significa desarrollo guiado por especificaciones

Puedes documentar un flujo de **requisito -> criterios de aceptación -> implementación -> prueba**.
Ejemplo real a completar por el grupo:

- Requisito: casos de uso independientes de NestJS.
- Criterio: no importan `@nestjs/` en `domain` ni `application`.
- Implementación: `useFactory` en `user.module.ts` y equivalentes.
- Prueba: `node scripts/verify-architecture.mjs` en Windows.
- Evidencia: captura del comando y enlace al commit GitHub real.

Esto es una propuesta de documentación, **no una afirmación de haber seguido formalmente SDD**.

## Jira

Crea o actualiza tareas reales del equipo (no generar capturas falsas):

1. Corregir imports NestJS y excepciones HTTP fuera de casos de uso.
2. Base independiente y Dockerfile por microservicio.
3. Implementar API Gateway.
4. Pagos simulados, búsqueda y recomendaciones.
5. Integrar frontend y ejecutar smoke test.
6. Preparar evidencias y presentación Entrega 2.

Incluye responsables, estado y enlace al commit. El proyecto no crea ni edita Jira automáticamente.
