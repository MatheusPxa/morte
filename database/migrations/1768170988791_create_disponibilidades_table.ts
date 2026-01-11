import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'disponibilidades'

  async up () {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table
        .integer('profissional_id')
        .unsigned()
        .references('id')
        .inTable('profissionals')
        .onDelete('CASCADE')

      table.date('data').notNullable()
      table.time('hora_inicio').notNullable()
      table.time('hora_fim').notNullable()

      table.timestamp('created_at')
      table.timestamp('updated_at')
    })
  }

  async down () {
    this.schema.dropTable(this.tableName)
  }
}
