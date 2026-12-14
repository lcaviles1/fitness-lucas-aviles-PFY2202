import 'whatwg-fetch'
import '@testing-library/jest-dom'
import {server} from './server'

beforeAll(() => server.listen({onUnhandledRequest: 'error'}))
afterEach(() => {
  server.resetHandlers()
  localStorage.clear()
  jest.restoreAllMocks()
})
afterAll(() => server.close())
