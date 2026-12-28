// A cycle starts at midnight in Argentina, 28 December 2026 (UTC-03).
const fs = require('node:fs');
const path = require('node:path');
const START = Date.UTC(2026,11,28,3);
const DAY = 86400000;
function periodFor(date = new Date()) {
  const time = date.getTime();
  if (!Number.isFinite(time)) throw new Error('Fecha inválida');
  return Math.max(0, Math.floor((time - START)/(15 * DAY)));
}
// Familiar concrete objects, in Argentine Spanish. Only 3 are published per cycle.
const themes = [
  [['🍎','Manzana'],['🍌','Banana'],['🍐','Pera']],
  [['☕','Taza'],['🥄','Cuchara'],['🍽️','Plato']],
  [['🐕','Perro'],['🐈','Gato'],['🐇','Conejo']],
  [['🚗','Auto'],['🚲','Bicicleta'],['🚌','Colectivo']],
  [['🌻','Girasol'],['🌹','Rosa'],['🌷','Tulipán']],
  [['👒','Sombrero'],['👟','Zapatilla'],['🧣','Bufanda']],
  [['🍞','Pan'],['🧀','Queso'],['🥚','Huevo']],
  [['📚','Libros'],['✏️','Lápiz'],['✂️','Tijera']],
  [['🍅','Tomate'],['🥕','Zanahoria'],['🥔','Papa']],
  [['📷','Cámara'],['📞','Teléfono'],['🕰️','Reloj']],
  [['🐄','Vaca'],['🐑','Oveja'],['🐖','Cerdo']],
  [['⛵','Velero'],['⚓','Ancla'],['🐚','Caracol de mar']],
  [['🔑','Llave'],['🧹','Escoba'],['🪣','Balde']],
  [['🎸','Guitarra'],['🎹','Piano'],['🎺','Trompeta']],
  [['🍇','Uvas'],['🍓','Frutilla'],['🍊','Naranja']],
  [['🌳','Árbol'],['🍄','Hongo'],['🍂','Hojas']],
  [['🧳','Valija'],['🎒','Mochila'],['👜','Cartera']],
  [['🦋','Mariposa'],['🐝','Abeja'],['🐞','Vaquita de San Antonio']],
  [['⚽','Pelota'],['🎾','Pelota de tenis'],['🏀','Pelota de básquet']],
  [['🛏️','Cama'],['🪑','Silla'],['🛋️','Sillón']],
  [['🐟','Pez'],['🐙','Pulpo'],['🦀','Cangrejo']],
  [['🧼','Jabón'],['🪥','Cepillo de dientes'],['🧽','Esponja']],
  [['🍦','Helado'],['🍰','Torta'],['🍪','Galletita']],
  [['🌞','Sol'],['🌙','Luna'],['⭐','Estrella']],
];
function packFor(date = new Date()) {
  const period = periodFor(date);
  return {schema:1,period,items:themes[period % themes.length]};
}
if(require.main === module) {
  const pack = packFor();
  const dest = path.join(__dirname,'current.json');
  const result = JSON.stringify(pack,null,2)+'\n';
  if(!fs.existsSync(dest) || fs.readFileSync(dest,'utf8') !== result) fs.writeFileSync(dest,result);
  console.log('Período activo:',pack.period);
}
module.exports={periodFor,packFor,themes};
