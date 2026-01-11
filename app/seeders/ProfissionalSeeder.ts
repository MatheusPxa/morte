import Profissional from '#models/profissional'

export default class ProfissionalSeeder {
  async run () {
    await Profissional.createMany([
      {
        nome: 'Dr. João',
        especialidade: 'Cardiologia',
      },
      {
        nome: 'Dra. Maria',
        especialidade: 'Dermatologia',
      },
    ])
  }
}
