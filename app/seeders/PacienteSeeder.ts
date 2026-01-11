import Paciente from '#models/paciente'

export default class PacienteSeeder {
  async run () {
    await Paciente.createMany([
      {
        nome: 'Carlos Silva',
        email: 'carlos@email.com',
      },
      {
        nome: 'Ana Souza',
        email: 'ana@email.com',
      },
    ])
  }
}
