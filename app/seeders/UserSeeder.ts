import User from '#models/user'
import hash from '@adonisjs/core/services/hash'

export default class UserSeeder {
  async run () {
    await User.create({
      fullName: 'Admin',
      email: 'admin@email.com',
      password: await hash.make('123456'),
    })
  }
}
