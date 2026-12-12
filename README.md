
# UnivalleShop

Proyecto académico de tienda virtual desarrollado con arquitectura de microservicios y arquitectura hexagonal.

## Tecnologías utilizadas

- **Backend:** NestJS y TypeScript.
- **Frontend:** React y Vite.
- **Bases de datos:** MongoDB.
- **Contenedores:** Docker y Docker Compose.
- **Servidor frontend:** Nginx.

## Arquitectura del proyecto

UnivalleShop está compuesto por seis microservicios, un API Gateway y un frontend.

| Componente | Responsabilidad | Puerto local |
|---|---|---|
| user-services | Registro e inicio de sesión | 3010 |
| catalog-service | Gestión de productos | 3001 |
| order-service | Gestión de pedidos | 3002 |
| payments-service | Pagos simulados | 3003 |
| search-service | Búsqueda de productos | 3004 |
| recommendations-service | Recomendaciones | 3005 |
| api-gateway | Entrada y enrutamiento de solicitudes | 3000 |
| frontend | Interfaz de usuario | 8080 |

Cada microservicio dispone de su propia instancia MongoDB.

## Arquitectura hexagonal

Los microservicios separan las responsabilidades en tres capas:

- **Dominio:** entidades, reglas de negocio, puertos y objetos de valor.
- **Aplicación:** casos de uso que coordinan las operaciones.
- **Infraestructura:** controladores HTTP, adaptadores y conexiones con MongoDB.

Los casos de uso no dependen directamente de NestJS. La configuración de dependencias se realiza mediante proveedores en los módulos correspondientes.

## Ejecución del proyecto

### Requisitos

- Docker Desktop.
- Docker Compose.
- Node.js para ejecutar los scripts de comprobación.

### Iniciar los contenedores

Desde la carpeta principal del proyecto:

```powershell
docker compose -f docker-compose.yml -f docker-compose.frontend.yml up --build -d
```

El frontend estará disponible en:

http://localhost:8080

### Comprobar los contenedores

```powershell
docker compose -f docker-compose.yml -f docker-compose.frontend.yml ps
```

El sistema completo utiliza 14 contenedores: seis microservicios, seis instancias MongoDB, un API Gateway y un frontend.

## Funcionalidades

- Registro e inicio de sesión de usuarios.
- Validación de correo institucional.
- Creación y consulta de productos.
- Creación y consulta de pedidos.
- Obtención del precio desde el catálogo al crear pedidos.
- Simulación de pagos con prevención de duplicados.
- Búsqueda de productos.
- Recomendaciones de productos.

## Pruebas

### Arquitectura hexagonal

```powershell
node .\scripts\verify-architecture.mjs
```

### Estructura del proyecto

```powershell
node .\scripts\verify-structure.mjs
```

### Prueba funcional

Con los contenedores ejecutándose:

```powershell
node .\scripts\smoke-test.mjs
```

Este último script verifica un recorrido de las funcionalidades principales.

## Limitaciones

Este proyecto es una implementación académica.

- Los pagos son simulados y no involucran dinero real.
- El inicio de sesión no implementa autenticación JWT.
- No se dispone de un sistema completo de autorización por roles.
- No se implementaron transacciones distribuidas mediante SAGA.
- Las recomendaciones utilizan criterios básicos.

## Documentación adicional

- [Documentación de la entrega 2](README_ENTREGA_2.md)
- [Checklist](docs/CHECKLIST_ENTREGA_2.md)
- [Guion de demostración](docs/GUION_DEMOSTRACION.md)
- [SDD y Jira](docs/SDD_Y_JIRA.md)
