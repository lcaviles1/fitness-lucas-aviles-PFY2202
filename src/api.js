async function request(path, options) {
  const response = await fetch(path, options)
  if (!response.ok) throw new Error('Servicio no disponible')
  return response.json()
}

export function getCatalog() {
  return request('/api/workouts')
}

export async function getDetail(id) {
  const result = await request('/graphql', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      query: 'query WorkoutDetail($id: ID!) { workout(id: $id) { id calories exercises { name prescription } } }',
      variables: {id}
    })
  })
  if (result.errors || !result.data?.workout) throw new Error('Detalle no disponible')
  return result.data.workout
}
