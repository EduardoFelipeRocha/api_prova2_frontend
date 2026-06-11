export const resources = {
  cars: {
    path: '/cars',
    title: 'Carros',
    singular: 'carro',
    columns: [
      ['brand', 'Marca'],
      ['model', 'Modelo'],
      ['year', 'Ano'],
      ['color', 'Cor'],
      ['price', 'Preco']
    ],
    fields: [
      { name: 'brand', label: 'Marca', minLength: 2 },
      { name: 'model', label: 'Modelo', minLength: 1 },
      { name: 'year', label: 'Ano', type: 'number', min: 1886 },
      { name: 'color', label: 'Cor', minLength: 2 },
      { name: 'price', label: 'Preco', type: 'number', min: 0, step: '0.01' }
    ]
  },
  motorcycles: {
    path: '/motorcycles',
    title: 'Motos',
    singular: 'moto',
    columns: [
      ['brand', 'Marca'],
      ['model', 'Modelo'],
      ['year', 'Ano'],
      ['engineCapacity', 'Cilindrada'],
      ['price', 'Preco']
    ],
    fields: [
      { name: 'brand', label: 'Marca', minLength: 2 },
      { name: 'model', label: 'Modelo', minLength: 1 },
      { name: 'year', label: 'Ano', type: 'number', min: 1885 },
      { name: 'engineCapacity', label: 'Cilindrada', type: 'number', min: 1 },
      { name: 'price', label: 'Preco', type: 'number', min: 0, step: '0.01' }
    ]
  },
  'clothing-brands': {
    path: '/clothing-brands',
    title: 'Marcas de roupa',
    singular: 'marca',
    columns: [
      ['name', 'Nome'],
      ['country', 'Pais'],
      ['category', 'Categoria'],
      ['foundedYear', 'Fundacao']
    ],
    fields: [
      { name: 'name', label: 'Nome', minLength: 2 },
      { name: 'country', label: 'Pais', minLength: 2 },
      { name: 'category', label: 'Categoria', minLength: 2 },
      { name: 'foundedYear', label: 'Ano de fundacao', type: 'number', min: 1000 }
    ]
  }
};
