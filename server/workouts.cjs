// El catálogo y los detalles comparten identificadores, pero se consultan por separado.
module.exports = [
  {
    id: 'pista', title: 'Intervalos de pista', category: 'Cardio', duration: 32, calories: 280,
    exercises: [
      {name: 'Trote suave', prescription: '1 × 8 min'},
      {name: 'Carrera rápida', prescription: '8 × 1 min'},
      {name: 'Recuperación al trote', prescription: '8 × 2 min'}
    ]
  },
  {
    id: 'fuerza', title: 'Fuerza de base', category: 'Fuerza', duration: 40, calories: 240,
    exercises: [
      {name: 'Sentadilla', prescription: '4 × 10 repeticiones'},
      {name: 'Remo con mancuerna', prescription: '3 × 12 repeticiones'},
      {name: 'Plancha frontal', prescription: '3 × 40 s'}
    ]
  },
  {
    id: 'movilidad', title: 'Movilidad de cadera', category: 'Movilidad', duration: 20, calories: 75,
    exercises: [
      {name: 'Rotación de cadera', prescription: '3 × 8 por lado'},
      {name: 'Zancada con apertura', prescription: '3 × 10 repeticiones'}
    ]
  },
  {
    id: 'cuestas', title: 'Circuito de cuestas', category: 'Cardio', duration: 35, calories: 310,
    exercises: [
      {name: 'Caminata rápida', prescription: '1 × 5 min'},
      {name: 'Subida en cuesta', prescription: '10 × 1 min'},
      {name: 'Descenso caminando', prescription: '10 × 2 min'}
    ]
  }
]
