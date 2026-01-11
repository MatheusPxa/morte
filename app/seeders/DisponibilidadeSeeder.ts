import Disponibilidade from '#models/disponibilidade'

export default class DisponibilidadeSeeder {
  async run () {
    await Disponibilidade.create({
      profissionalId: 1,
      data: '2026-01-20',
      horaInicio: '08:00',
      horaFim: '12:00',
    })
  }
}
