import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("categories").del();

    // Inserts seed entries (UUIDs will be auto-generated)
    await knex("categories").insert([
        { name: "Coffee", sort: 1 },
        { name: "Tea", sort: 2 },
        { name: "Matcha", sort: 3 },
        { name: "Pastry", sort: 4 },
    ]);
};
