import Organismo, { Planta, Herbivoro, Carnivoro, Onivoro } from './Ecossistema';

const organismos = 
[new Planta("Samambaia", 5),
    new Planta("Girassol", 5),
    new Herbivoro("Serelepe", 8),
    new Herbivoro("Triceratops", 15),
    new Carnivoro("OnçaPintada", 10),
    new Carnivoro("Tiranossauro", 20),
    new Onivoro("Galinha", 8),
    new Onivoro("Deinocheirus", 12),
    new Carnivoro("BaleiaAzul", 25),
    new Carnivoro("Spinossauro", 18)
];
for (let turno = 1; turno <= 20; turno++) {
  console.log(`\n--- Turno ${turno} ---`);

  for (const org of organismos) {
    if (!org.vivo) continue;

    org.perderEnergia();

    if (org instanceof Planta) {
      org.fotossintetar();
    }
    if (org instanceof Herbivoro) {
      const presa = organismos.find(o => o instanceof Planta && o.vivo);
      if (presa) org.alimentar(presa);
    }
    if (org instanceof Carnivoro) {
      const presa = organismos.find(o => o instanceof Herbivoro && o.vivo);
      if (presa) org.alimentar(presa);
    }
    if (org instanceof Onivoro) {
      const presa = organismos.find(o => (o instanceof Herbivoro || o instanceof Planta) && o.vivo);
      if (presa) org.alimentar(presa);
    }
  }

  organismos.forEach(o =>
    console.log(`${o.nome} | Energia: ${o.energia} | Vivo: ${o.vivo}`)
  );
}
