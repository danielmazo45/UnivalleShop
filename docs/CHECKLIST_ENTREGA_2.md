# Checklist técnico provisional — Entrega 2

**Fuente**: enunciado del proyecto compartido por el equipo. Los dos checklists específicos
llamados "Repaso en Plastilina" no estaban adjuntos: esto es una propuesta de verificación,
NO una transcripción del documento del profesor.

## Arquitectura hexagonal

- [x] Carpetas de dominio, aplicación e infraestructura en los 3 servicios originales.
- [x] Nuevos servicios con dominio, aplicación e infraestructura.
- [x] Casos de uso sin imports a NestJS ni Mongoose, con inyección de dependencias externa.
- [x] Puertos abstractos en dominio (repositories, catalog readers, etc.).
- [x] Adaptadores de entrada HTTP y adaptadores de salida Mongo/HTTP.
- [x] Value Object `InstitutionalEmail` en dominio.
- [x] Excepciones HTTP fuera de los casos de uso.
- [ ] Ejecutar `node scripts/verify-architecture.mjs` localmente sin errores.
- [ ] Ejecutar pruebas `npm test` del servicio usuarios e incluir captura.

## Microservicios y contenedores

- [x] Seis microservicios con Dockerfile independiente.
- [x] Gateway HTTP separado que enruta a seis APIs.
- [x] Seis Mongo independientes con seis volúmenes en la red de Compose.
- [x] Frontend React se comunica mediante gateway a través de Nginx.
- [x] Comunicación HTTP entre pedidos y catálogo, pagos y pedidos, búsqueda/recom. y catálogo.
- [x] Endpoints `/health` en cada servicio.
- [ ] `docker compose ... config --quiet` termina sin errores en tu PC.
- [ ] Los 14 contenedores aparecen levantados con `docker compose ps`.
- [ ] `node scripts/smoke-test.mjs` completa todas sus etapas.
- [ ] Guardar capturas de usuarios, productos, pedido, pago simulado, búsqueda, recomendaciones.
- [ ] Revisar el efecto de una caída puntual (recomendaciones, por ejemplo) sin tumbar los demás.

## SOLID, pruebas y procesos

- [x] Responsabilidad única: controladores, casos de uso y adaptadores.
- [x] Inversión de dependencias: módulos configuran puertos y proveedores.
- [x] Prueba unitaria nueva del caso de uso de creación de usuario.
- [ ] Agregar pruebas unitarias/integración de los nuevos servicios y de errores HTTP.
- [ ] Adjuntar evidencia real de Jira (tareas, responsables, avances).
- [ ] Adjuntar evidencia real de SDD según el significado y entregables pedidos por el docente.
- [ ] Publicar commit de Entrega 2 en GitHub y verificar que coincida con la versión que se demostró.

## Pendientes de calidad (no ocultar en sustentación)

- [ ] Autorización por roles / JWT para producción.
- [ ] Verificación real del correo institucional.
- [ ] Reservar stock y coordinar pagos/pedidos, si la rúbrica lo requiere.
- [ ] Pruebas automatizadas completas de integración y contingencia.
- [ ] Microfrontends autónomos si el profesor los exige de forma literal.
