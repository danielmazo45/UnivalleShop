# UnivalleShop — Entrega 2 (paquete para aplicar sobre vuestro proyecto)

## IMPORTANTE — LEER ANTES DE COPIAR

Este paquete es una **actualización de archivos**, no un repositorio autónomo. Está preparado para
copiarse sobre `C:\Users\ASUS\Desktop\UnivalleShop_RECUPERADO`, correspondiente al proyecto
`danielmazo45/UnivalleShop` consultado el 6 de diciembre de 2026. **No elimines las carpetas
existentes**: hay archivos del proyecto original que no se repiten en el paquete.

Se han revisado los objetivos en el documento original del curso: seis microservicios,
API Gateway, BD por servicio, Docker Compose, NestJS, React, MongoDB, arquitectura hexagonal,
SOLID, SDD y Jira. Los checklists exactos citados como "Repaso en Plastilina" no estaban incluidos:
esta entrega incorpora un checklist de trabajo, pero no garantiza coincidencia con la rúbrica.

**Advertencia de datos**: se pasa de una instancia `mongo` a SEIS contenedores Mongo independientes.
Las cuentas, productos y pedidos anteriores NO se migran automáticamente y seguirán en el
volumen antiguo. No uses `docker compose down -v`; no borres los volúmenes antiguos si quieres
recuperar datos. Guarda una copia de tu proyecto y de los datos antes de los cambios.

## 1. Cómo instalar en Windows — opción sencilla

1. Abre Docker Desktop y comprueba `Engine running`.
2. Haz copia de seguridad de tu carpeta `UnivalleShop_RECUPERADO`.
3. Extrae este ZIP en una carpeta, por ejemplo `Descargas\UnivalleShop_Entrega2_Archivos`.
4. En PowerShell, dentro de la carpeta extraída, ejecuta:

```powershell
powershell -ExecutionPolicy Bypass -File .\INSTALAR_EN_WINDOWS.ps1 -Destino "C:\Users\ASUS\Desktop\UnivalleShop_RECUPERADO"
```

El instalador conserva una copia de cada archivo reemplazado en `RESPALDO_ENTREGA1_...`.
No borra los demás archivos originales. Si no deseas usar PowerShell, copia manualmente
el contenido de este paquete encima del proyecto, manteniendo las rutas. Consulta
`MANIFIESTO_ARCHIVOS.csv` para distinguir archivos nuevos y modificados.

**Ojo**: la carpeta original puede contener cambios locales posteriores a la versión de GitHub.
Compara con `git diff` antes de confirmar cualquier sustitución.

## 2. Qué se corrigió de la entrega 1

- Ninguna clase bajo `domain/` o `application/` de los tres microservicios originales
  necesita importar `@nestjs/*`, Mongoose ni infraestructura.
- Las dependencias se conectan con `useFactory` en los módulos NestJS.
- Usuarios: validación institucional trasladada al caso de uso/Value Object `InstitutionalEmail`;
  errores HTTP se gestionan en el controlador. Se conservan registro e inicio de sesión.
- Catálogo y pedidos: errores de dominio separados de excepciones HTTP.
- Pedidos: consulta el precio real al servicio catálogo mediante un puerto y adaptador HTTP;
  deja de confiar en el precio proporcionado por el cliente.
- Se agrega prueba unitaria de usuarios sin levantar NestJS y un verificador de dependencias.

## 3. Qué se añadió para la entrega 2

| Componente | Carpeta | Puerto local | BD independiente | Prueba |
| --- | --- | --- | --- | --- |
| Usuarios | `services/user-services/` | `3010` | `mongo-users` | `POST /api/users`, `POST /api/users/login` |
| Catálogo | `services/catalog-service/` | `3001` | `mongo-catalog` | `GET /api/products`, `POST /api/products` |
| Pedidos | `services/order-service/` | `3002` | `mongo-orders` | `POST /api/orders` |
| Pagos SIMULADOS | `services/payments-service/` | `3003` | `mongo-payments` | `POST /api/payments` |
| Búsqueda | `services/search-service/` | `3004` | `mongo-search` | `GET /api/search?q=cuaderno` |
| Recomendaciones | `services/recommendations-service/` | `3005` | `mongo-recommendations` | `GET /api/recommendations/:userId` |
| API Gateway | `services/api-gateway/` | `3000` | No necesita | `GET /health` |
| Frontend React/Nginx | `frontend/` | `8080` | No necesita | Abrir navegador |

Cada BD funciona en un contenedor `mongo-*` con volumen exclusivo. Las BD Mongo no exponen
puertos al ordenador, solo están disponibles dentro de la red Docker Compose.

Las recomendaciones utilizan una categoría favorita guardada en su propia BD. Búsqueda sincroniza
los productos del catálogo cuando se consulta, y mantiene un índice en su BD; para una aplicación
real convendría sincronizar eventos de cambios y paginar.

Los pagos son **registros académicos simulados**, sin tarjeta, transferencia ni dinero real.
El servicio obtiene el importe del pedido y evita duplicar pagos por el mismo `orderId`.
Todavía NO se actualiza el estado del pedido a pagado.

## 4. Encender todos los contenedores

Abre VS Code -> Terminal de PowerShell en la RAÍZ del proyecto:

```powershell
cd "C:\Users\ASUS\Desktop\UnivalleShop_RECUPERADO"
node .\scripts\verify-structure.mjs
node .\scripts\verify-architecture.mjs
docker compose -f docker-compose.yml -f docker-compose.frontend.yml config --quiet
docker compose -f docker-compose.yml -f docker-compose.frontend.yml up --build -d
docker compose -f docker-compose.yml -f docker-compose.frontend.yml ps
```

**Importante:** la primera compilación necesita conexión a Internet para obtener imágenes
Docker y paquetes npm. Para seis MongoDB y los servicios, reserva memoria suficiente en Docker Desktop.
La versión anterior tenía tres servicios y un solo Mongo; ahora son **14 contenedores**:
6 Mongo + 6 microservicios + 1 API Gateway + 1 frontend.

Abrir: http://localhost:8080

Para detectar problemas:

```powershell
docker compose -f docker-compose.yml -f docker-compose.frontend.yml logs --tail=100 user-services
docker compose -f docker-compose.yml -f docker-compose.frontend.yml logs --tail=100 order-service
docker compose -f docker-compose.yml -f docker-compose.frontend.yml logs --tail=100 api-gateway
```

Si hay puertos ocupados, identificar procesos antes de cambiar mapeos. `docker compose down`
conserva los volúmenes; **NO ejecutar `down -v`** si necesitas conservar datos.

## 5. Prueba funcional completa

Con los contenedores en estado `healthy`/`running` y Node.js 22+ instalado:

```powershell
node .\scripts\smoke-test.mjs
```

La prueba crea un usuario institucional temporal, un producto, un pedido, un pago simulado,
consulta el buscador y verifica las recomendaciones. También comprueba que el servidor
usa el precio del catálogo en vez del precio suministrado por React y que el pago es idempotente.
Los datos de prueba quedan guardados en las bases.

Otra comprobación: abre `http://localhost:3000/health`, `http://localhost:3010/health`,
`http://localhost:3001/health`, etc., hasta `3005/health`.

En el frontend: crea una cuenta, inicia sesión, crea un producto en Administración,
búscalo en la tienda, haz un pedido, pulsa "Simular pago" y visita Recomendaciones.

## 6. Rutas de los archivos clave para la sustentación

- **Dominio, Value Object:** `services/user-services/src/user/domain/value-objects/institutional-email.ts`.
- **Caso de uso limpio:** `services/user-services/src/user/application/use-cases/create-user.use-case.ts`.
- **Inyección de dependencias:** `services/user-services/src/user/user.module.ts` (`useFactory`).
- **Adaptador Mongo:** `services/user-services/src/user/infrastructure/adapter/user-mongo-repository.adapter.ts`.
- **Comunicación entre microservicios:** `services/order-service/src/orders/infrastructure/adapters/http-catalog-reader.ts`.
- **Gateway:** `services/api-gateway/src/main.ts`.
- **Prueba de arquitectura:** `scripts/verify-architecture.mjs`.
- **Contenedores independientes:** `docker-compose.yml`.

## 7. Limitaciones pendientes y sinceridad para la defensa

- Esta es una implementación académica de demostración, **no apta para producción**.
- El inicio de sesión comprueba credenciales, pero no emite JWT ni controla sesiones persistentes.
- El panel de administración y los endpoints de escritura no están protegidos por roles/autorización.
- No se verifica por correo que la persona controle una cuenta institucional.
- Los pedidos no reservan ni descuentan inventario; no hay transacciones distribuidas ni saga.
- Los pagos son simulados y no cambian el estado del pedido.
- El frontend es una única app React, **no una arquitectura real de microfrontends**.
- Buscar productos hace una sincronización bajo demanda; aún no se emplea un bus de eventos.
- Hay DTOs con validación en catálogo/pedidos; usuarios valida el caso de uso, no usa DTO Nest independiente.
- La arquitectura se comprueba por imports estáticos, no prueba formal de todos los caminos.
- Las pruebas completas de Docker deben realizarse en tu equipo: este paquete no se ha
  ejecutado dentro de Docker en el entorno donde se generó.
- Los archivos de los compañeros eran referencia comparativa, NO se copiaron directamente.

## 8. Checklist de entrega y evidencia

Abre `docs/CHECKLIST_ENTREGA_2.md`, `docs/SDD_Y_JIRA.md` y
`docs/GUION_DEMOSTRACION.md`. Las capturas de Docker en ejecución, evidencias de Jira,
registro de pruebas y enlace de GitHub deben provenir de vuestro trabajo real.
