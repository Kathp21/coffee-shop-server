import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    await knex.raw(`
        DO $$ BEGIN
            CREATE TYPE user_role AS ENUM ('CUSTOMER', 'ADMIN');
        EXCEPTION WHEN duplicate_table THEN null;
        END $$;
    `)

    await knex.schema.createTable('users', (table) => {
        table
            .uuid('id')
            .primary()
            .defaultTo(knex.raw('gen_random_uuid()'))
        table.string('name', 255).notNullable()
        table.string('email', 255).notNullable().unique()
        table.specificType('role', 'user_role').notNullable().defaultTo('CUSTOMER')
        table.timestamp('created_at').notNullable().defaultTo(knex.fn.now())
        table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now())
    })

    await knex.schema.createTable('categories', (table) => {
        table
            .uuid('id')
            .primary()
            .defaultTo(knex.raw('gen_random_uuid()'))
        table.string('name').notNullable().unique()
        table.integer('sort')
    })

    await knex.schema.createTable('products', (table) => {
        table
            .uuid('id')
            .primary()
            .defaultTo(knex.raw('gen_random_uuid()'))
        table.uuid('category_id').references('categories.id').onDelete('CASCADE').notNullable()
        table.string('name').notNullable().unique()
        table.text('description').nullable()
        table.string('image_url').nullable()
        table.integer('base_price').notNullable()
        table.boolean('is_available').notNullable().defaultTo(true)
    })

    await knex.raw(`
        DO $$ BEGIN
            CREATE TYPE option_group_type AS ENUM ('single', 'multiple');
        EXCEPTION WHEN duplicate_table THEN null;
        END $$;
    `)

    await knex.schema.createTable('option_groups', (table) => {
        table
            .uuid('id')
            .primary()
            .defaultTo(knex.raw('gen_random_uuid()'))
        table.uuid('product_id').references('products.id').onDelete('CASCADE').notNullable()
        table.string('name').notNullable()
        table.specificType('type', 'option_group_type').notNullable()
        table.integer('min').notNullable().defaultTo(0)
        table.integer('max').notNullable().defaultTo(1)
        table.integer('sort').notNullable().defaultTo(0)
        table.timestamp('created_at').notNullable().defaultTo(knex.fn.now())
        table.timestamp('updated_at').notNullable().defaultTo(knex.fn.now())
    })

    await knex.schema.createTable('options', (table) => {
        table
            .uuid('id')
            .primary()
            .defaultTo(knex.raw('gen_random_uuid()'))
        table.uuid('option_group_id').references('option_groups.id').onDelete('CASCADE').notNullable()
        table.string('name').notNullable()
        table.integer('price_delta_cents').notNullable().defaultTo(0)
        table.integer('sort').notNullable().defaultTo(0)
    })
}


export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTable('options')
    await knex.schema.dropTable('option_groups')
    await knex.schema.dropTable('products')
    await knex.schema.dropTable('categories')
    await knex.schema.dropTable('users')
    await knex.raw(`DROP TYPE option_group_type`)
    await knex.raw(`DROP TYPE user_role`)
}
