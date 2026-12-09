export class InvalidOrderError extends Error { constructor(message: string) { super(message); this.name = 'InvalidOrderError'; } }
export class OrderNotFoundError extends Error { constructor() { super('Pedido no encontrado'); this.name = 'OrderNotFoundError'; } }
export class CatalogUnavailableError extends Error { constructor() { super('Servicio de catalogo no disponible'); this.name = 'CatalogUnavailableError'; } }
