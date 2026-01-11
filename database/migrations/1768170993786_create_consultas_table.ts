import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'consultas'

  async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table
        .integer('paciente_id')
        .unsigned()
        .references('id')
        .inTable('pacientes')
        .onDelete('CASCADE')

      table
        .integer('profissional_id')
        .unsigned()
        .references('id')
        .inTable('profissionals')
        .onDelete('CASCADE')

      table.date('data').notNullable()
      table.time('hora').notNullable()

      table.enum('status', ['agendada', 'cancelada', 'finalizada'])
        .defaultTo('agendada')

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down () {
    this.schema.dropTable(this.tableName)
  }
}
