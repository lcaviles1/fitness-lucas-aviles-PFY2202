import {planKey, readPlan} from '../src/plan'

test('recupera solo entradas válidas de un plan guardado', () => {
  const entry = {id: 'test', title: 'Fuerza', done: false}
  localStorage.setItem(planKey, JSON.stringify([null, {}, entry, {...entry, done: 'sí'}]))
  expect(readPlan()).toEqual([entry])
})
test.each(['{', '{}', 'null'])('recupera un plan vacío ante datos inválidos (%s)', raw => {
  localStorage.setItem(planKey, raw)
  expect(readPlan()).toEqual([])
})
