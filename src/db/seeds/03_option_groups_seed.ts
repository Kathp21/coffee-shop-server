import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("option_groups").del();

    const getProduct = async (name: string) => {
        const product = await knex("products").where({ name }).first();
        if (!product) {
            throw new Error(`Product "${name}" not found. Make sure products seed runs before option_groups seed.`);
        }
        return product;
    };

    const espressoProduct = await getProduct("Espresso");
    const cappuccinoProduct = await getProduct("Cappuccino");
    const latteProduct = await getProduct("Latte");
    const americanoProduct = await getProduct("Americano");
    const mochaProduct = await getProduct("Mocha");
    const greenTeaProduct = await getProduct("Green Tea");
    const earlGreyProduct = await getProduct("Earl Grey");
    const chaiLatteProduct = await getProduct("Chai Latte");
    const matchaLatteProduct = await getProduct("Matcha Latte");
    const icedMatchaProduct = await getProduct("Iced Matcha");
    const matchaFrappeProduct = await getProduct("Matcha Frappe");

    // Inserts seed entries
    await knex("option_groups").insert([
        // Coffee
        { product_id: espressoProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: espressoProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },

        // Cappuccino
        { product_id: cappuccinoProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: cappuccinoProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
       
        // Latte
        { product_id: latteProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: latteProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
        
        // Americano
        { product_id: americanoProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: americanoProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
       
        // Mocha
        { product_id: mochaProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: mochaProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
        
        // Tea
        { product_id: greenTeaProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: greenTeaProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },


        { product_id: earlGreyProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: earlGreyProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
        
        // Chai Latte
        { product_id: chaiLatteProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: chaiLatteProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
        
        // Matcha Latte
        { product_id: matchaLatteProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: matchaLatteProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
        
        // Iced Matcha
        { product_id: icedMatchaProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: icedMatchaProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
       
        // Matcha Frappe
        { product_id: matchaFrappeProduct.id, name: "Size", type: "single", min: 1, max: 1, sort: 1 },
        { product_id: matchaFrappeProduct.id, name: "Milk", type: "multiple", min: 0, max: 2, sort: 2 },
    ]);
};
