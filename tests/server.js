import {rest, graphql} from 'msw'
import {setupServer} from 'msw/node'

export const catalog = [
  {id: 'a', title: 'Sesión aeróbica', category: 'Cardio', duration: 28},
  {id: 'b', title: 'Sesión con pesas', category: 'Fuerza', duration: 45}
]
export const server = setupServer(
  rest.get('/api/workouts', (req, res, ctx) => res(ctx.json(catalog))),
  graphql.query('WorkoutDetail', (req, res, ctx) => res(ctx.data({
    workout: {id: req.variables.id, calories: 180, exercises: [{name: 'Sentadilla', prescription: '3 × 12'}]}
  })))
)
