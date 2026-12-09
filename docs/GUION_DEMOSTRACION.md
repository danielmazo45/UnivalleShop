# Guion de demostración — Entrega 2

## Demostrar microservicios (2 minutos)

1. Abre `docker-compose.yml`: señala `user-services`, `catalog-service`, `order-service`,
   `payments-service`, `search-service`, `recommendations-service`.
2. Señala los seis Mongo y los seis volúmenes separados.
3. Abre `services/api-gateway/src/main.ts` y muestra las rutas `/api`.
4. Abre Docker Desktop o `docker compose ps` y enseña los 14 contenedores en ejecución.

**Di:** “Tenemos seis microservicios ejecutándose en procesos y contenedores diferentes,
con una base de datos independiente por servicio. El gateway centraliza las rutas HTTP”.

## Demostrar hexagonal (2 minutos)

1. Abre `services/user-services/src/user/domain/value-objects/institutional-email.ts`:
   regla del correo; NO importa NestJS.
2. Abre `services/user-services/src/user/application/use-cases/create-user.use-case.ts`:
   usa `UserRepository` y `InstitutionalEmail` sin importar NestJS.
3. Abre `services/user-services/src/user/user.module.ts`:
   `useFactory` une repositorio y caso de uso.
4. Abre `services/user-services/src/user/infrastructure/adapter/user-mongo-repository.adapter.ts`:
   importa Mongoose y realiza persistencia.
5. Ejecuta `node scripts/verify-architecture.mjs`.

**Di:** “Corregimos el acoplamiento observado en la Entrega 1. Los casos de uso no
importan NestJS: ahora el framework construye sus dependencias desde los módulos”.

## Demostración funcional (3 minutos)

1. Regístrate con correo institucional e inicia sesión desde React.
2. Publica un producto desde Administración (demo sin roles).
3. Busca el producto: se consulta el servicio de búsqueda.
4. Crea un pedido, muestra su total, simula el pago (sin cobro real).
5. En Recomendaciones, guarda categoría favorita y comprueba los productos sugeridos.
6. Ejecuta `node scripts/smoke-test.mjs` para mostrar la prueba automatizada de extremo a extremo.

## Preguntas difíciles

**¿Qué error corrigieron?** Los casos de uso importaban `@nestjs/common`. Se eliminó,
y se configuró inyección mediante `useFactory`.

**¿Es realmente un Value Object?** `InstitutionalEmail`: clase de dominio, sin ID,
inmutable y con regla de validación, se compara por valor.

**¿Cambiar MongoDB obliga a cambiar el caso de uso?** No debería: se crea otro adaptador
que cumpla el puerto y se cambia la composición en el módulo.

**¿El sistema es seguro para producción?** No: faltan tokens, roles, verificación del correo
y coordinación transaccional de stock/pagos. Es una demostración académica.
