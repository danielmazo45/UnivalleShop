// Ejecutar DESPUES de que Docker Compose haya marcado servicios healthy.
// Sin dependencias npm: Node.js 22+ en el equipo.
import assert from 'node:assert/strict';
const base = process.env.API_URL || 'http://localhost:3000';
const stamp = Date.now();
async function api(path, method = 'GET', data) {
  const response = await fetch(`${base}${path}`, { method,
    headers: data !== undefined ? { 'Content-Type':'application/json' } : {},
    body: data !== undefined ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const json = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`${method} ${path}: ${response.status} ${JSON.stringify(json)}`);
  return json;
}
console.log('1/8 Gateway');
assert.equal((await api('/health')).status, 'ok');
console.log('2/8 Usuario institucional');
const user = await api('/api/users','POST',{
  name:'Usuario de Prueba', email:`prueba${stamp}@correounivalle.edu.co`, password:'ContrasenaDemo2026!'
});
assert.ok(user.id);
console.log('3/8 Catalogo');
const product = await api('/api/products','POST',{
  name:`Cuaderno de prueba ${stamp}`, description:'Producto de prueba de la entrega 2',
  category:'Papeleria', price:12500,stock:15
});
assert.ok(product.id);
console.log('4/8 Pedido (precio obtenido del catalogo)');
const order = await api('/api/orders','POST',{
  userId:user.id, items:[{productId:product.id,quantity:2,unitPrice:1}]
});
assert.equal(order.total,25000);
console.log('5/8 Pago simulado');
const payment = await api('/api/payments','POST',{orderId:order.id});
assert.equal(payment.amount,order.total);
assert.equal(payment.simulated,true);
console.log('6/8 Pago idempotente');
const payment2 = await api('/api/payments','POST',{orderId:order.id});
assert.equal(payment2.id,payment.id);
console.log('7/8 Busqueda');
const hits = await api('/api/search?q=Cuaderno');
assert.ok(hits.some(x => x.id === product.id));
console.log('8/8 Recomendaciones');
await api(`/api/recommendations/${user.id}/preferences`,'PUT',{category:'Papeleria'});
const suggested = await api(`/api/recommendations/${user.id}`);
assert.ok(suggested.products.some(x => x.id === product.id));
console.log('OK: recorrido completo realizado. Datos de demostracion guardados en sus BD.');
