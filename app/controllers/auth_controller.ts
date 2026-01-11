import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    const data = request.only(['email', 'password', 'tipo'])
    const user = await User.create(data)
    return response.created(user)
  }

  async login({ auth, request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])
    const token = await auth.use('api').attempt(email, password)
    return response.ok(token)
  }
}
