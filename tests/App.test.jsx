import {render, screen, within} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {graphql, rest} from 'msw'
import App from '../src/App'
import {planKey} from '../src/plan'
import {server} from './server'

function start() {
  const user = userEvent.setup()
  render(<App />)
  return user
}

async function openDetail(user) {
  await user.click(await screen.findByRole('button', {name: 'Ver detalle de Sesión aeróbica'}))
}

describe('Catálogo REST y detalle GraphQL', () => {
  test('filtra por categoría, consulta ejercicios y cierra la ficha', async () => {
    const user = start()
    expect(screen.getByRole('status')).toHaveTextContent('Cargando el catálogo')
    await user.selectOptions(await screen.findByLabelText('Categoría'), 'Fuerza')
    expect(screen.queryByText('Sesión aeróbica')).toBeNull()
    const card = screen.getByRole('article')
    expect(within(card).getByText('45 min')).toBeVisible()
    await user.click(within(card).getByRole('button'))
    const detail = await screen.findByRole('region', {name: 'Detalle de Sesión con pesas'})
    expect(await within(detail).findByText('Sentadilla')).toBeVisible()
    expect(within(detail).getByText('3 × 12')).toBeVisible()
    expect(within(detail).getByText(/180 kcal/)).toBeVisible()
    await user.click(within(detail).getByText('Cerrar detalle'))
    expect(screen.queryByRole('region')).toBeNull()
  })
  test('permite reintentar el listado tras un error HTTP', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res.once(ctx.status(503))))
    const user = start()
    expect(await screen.findByRole('alert')).toHaveTextContent('el catálogo')
    await user.click(screen.getByText('Reintentar'))
    expect(await screen.findByText('Sesión aeróbica')).toBeVisible()
  })
  test('explica un catálogo vacío', async () => {
    server.use(rest.get('/api/workouts', (req, res, ctx) => res(ctx.json([]))))
    start()
    expect(await screen.findByText('No hay entrenamientos disponibles.')).toBeVisible()
  })
  test.each([{errors: [{message: 'Temporal'}]}, {data: {workout: null}}])(
    'recupera el detalle cuando GraphQL responde con %j', async response => {
      server.use(graphql.query('WorkoutDetail', (req, res, ctx) => res.once(response.errors ? ctx.errors(response.errors) : ctx.data(response.data))))
      const user = start()
      await openDetail(user)
      expect(await screen.findByRole('alert')).toHaveTextContent('el detalle')
      await user.click(screen.getByText('Reintentar'))
      expect(await screen.findByText('Sentadilla')).toBeVisible()
    })
})

describe('Seguimiento del plan', () => {
  test('agrega desde el detalle, evita duplicados y conserva los cambios de estado', async () => {
    const user = start()
    await openDetail(user)
    await user.click(await screen.findByText('Agregar a mi plan'))
    expect(screen.getByText('Agregado al plan')).toBeDisabled()
    await user.click(screen.getByText('Mi plan'))
    await user.click(screen.getByText('Marcar completada'))
    expect(screen.getByText('1 de 1 completadas')).toBeVisible()
    expect(JSON.parse(localStorage.getItem(planKey))[0].done).toBe(true)
    await user.click(screen.getByText('Volver a pendiente'))
    expect(screen.getByText('0 de 1 completadas')).toBeVisible()
    await user.click(screen.getByText('Quitar'))
    expect(screen.getByText(/Tu plan está vacío/)).toBeVisible()
    await user.click(screen.getByRole('link', {name: /Vuelta/}))
    expect(await screen.findByText('Sesión aeróbica')).toBeVisible()
  })
  test('mantiene la sesión en memoria si el navegador rechaza el guardado', async () => {
    jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Cuota') })
    const user = start()
    await openDetail(user)
    await user.click(await screen.findByText('Agregar a mi plan'))
    expect(screen.getByRole('alert')).toHaveTextContent('solo durante esta sesión')
    await user.click(screen.getByText('Mi plan'))
    expect(screen.getByText('Sesión aeróbica')).toBeVisible()
  })
})
