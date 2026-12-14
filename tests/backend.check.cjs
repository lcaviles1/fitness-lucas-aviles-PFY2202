/** @jest-environment node */
const {Readable} = require('node:stream')
const api = require('../server/api.cjs')

async function call(method, url, body = '') {
  const req = Object.assign(Readable.from([body]), {method, url})
  const res = {writeHead: jest.fn(), end: jest.fn()}
  const next = jest.fn()
  await api(req, res, next)
  return {code: res.writeHead.mock.calls[0]?.[0], data: JSON.parse(res.end.mock.calls[0]?.[0] || 'null'), next}
}

test('REST entrega resúmenes y GraphQL resuelve la selección por ID', async () => {
  const {data} = await call('GET', '/api/workouts')
  for (const item of data) {
    expect(item).toEqual({id: expect.any(String), title: expect.any(String), duration: expect.any(Number), category: expect.any(String)})
    const query = 'query Get($id:ID!){workout(id:$id){calories exercises{name prescription}}}'
    const detail = await call('POST', '/graphql', JSON.stringify({query, variables: {id: item.id}}))
    expect(detail.data.data.workout.exercises.length).toBeGreaterThan(0)
    expect(detail.data.data.workout.calories).toBeGreaterThan(0)
  }
})
test('delega las rutas ajenas al servicio', async () => {
  expect((await call('GET', '/')).next).toHaveBeenCalled()
})
test.each([['{', 400], [JSON.stringify({query: '{ desconocido }'}), 400], ['x'.repeat(33000), 413]])(
  'rechaza solicitudes inválidas (caso %#)', async (body, code) => {
    expect((await call('POST', '/graphql', body)).code).toBe(code)
  })
