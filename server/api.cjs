const {buildSchema, graphql} = require('graphql')
const workouts = require('./workouts.cjs')

const schema = buildSchema(`
  type Exercise { name: String!, prescription: String! }
  type Workout { id: ID!, calories: Int!, exercises: [Exercise!]! }
  type Query { workout(id: ID!): Workout }
`)
const rootValue = {workout: ({id}) => workouts.find(item => item.id === id)}

async function api(req, res, next) {
  const send = (code, data) => {
    res.writeHead(code, {'Content-Type': 'application/json; charset=utf-8'})
    res.end(JSON.stringify(data))
  }
  if (req.method === 'GET' && req.url === '/api/workouts') {
    return send(200, workouts.map(({id, title, duration, category}) => ({id, title, duration, category})))
  }
  if (req.method !== 'POST' || req.url !== '/graphql') return next()
  try {
    let body = ''
    for await (const chunk of req) {
      body += chunk
      if (body.length > 32768) return send(413, {errors: [{message: 'Solicitud demasiado grande'}]})
    }
    const {query, variables} = JSON.parse(body)
    const result = await graphql({schema, source: query, rootValue, variableValues: variables})
    send(result.errors ? 400 : 200, result)
  } catch {
    send(400, {errors: [{message: 'Solicitud inválida'}]})
  }
}

module.exports = api
