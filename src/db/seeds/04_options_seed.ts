import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("options").del();

    // Helper function to get option group by product name and option group name
    const getOptionGroup = async (productName: string, optionGroupName: string) => {
        const product = await knex("products").where({ name: productName }).first();
        if (!product) return null;
        return await knex("option_groups")
            .where({ product_id: product.id, name: optionGroupName })
            .first();
    };

    // Get Size option groups for each product
    const espressoSizeGroup = await getOptionGroup("Espresso", "Size");
    const cappuccinoSizeGroup = await getOptionGroup("Cappuccino", "Size");
    const latteSizeGroup = await getOptionGroup("Latte", "Size");
    const americanoSizeGroup = await getOptionGroup("Americano", "Size");
    const mochaSizeGroup = await getOptionGroup("Mocha", "Size");
    const greenTeaSizeGroup = await getOptionGroup("Green Tea", "Size");
    const earlGreySizeGroup = await getOptionGroup("Earl Grey", "Size");
    const chaiLatteSizeGroup = await getOptionGroup("Chai Latte", "Size");
    const matchaLatteSizeGroup = await getOptionGroup("Matcha Latte", "Size");
    const icedMatchaSizeGroup = await getOptionGroup("Iced Matcha", "Size");
    const matchaFrappeSizeGroup = await getOptionGroup("Matcha Frappe", "Size");

    // Get Milk option groups for drinks
    const espressoMilkGroup = await getOptionGroup("Espresso", "Milk");
    const cappuccinoMilkGroup = await getOptionGroup("Cappuccino", "Milk");
    const latteMilkGroup = await getOptionGroup("Latte", "Milk");
    const americanoMilkGroup = await getOptionGroup("Americano", "Milk");
    const mochaMilkGroup = await getOptionGroup("Mocha", "Milk");
    const greenTeaMilkGroup = await getOptionGroup("Green Tea", "Milk");
    const earlGreyMilkGroup = await getOptionGroup("Earl Grey", "Milk");
    const chaiLatteMilkGroup = await getOptionGroup("Chai Latte", "Milk");
    const matchaLatteMilkGroup = await getOptionGroup("Matcha Latte", "Milk");
    const icedMatchaMilkGroup = await getOptionGroup("Iced Matcha", "Milk");
    const matchaFrappeMilkGroup = await getOptionGroup("Matcha Frappe", "Milk");

    // Inserts seed entries
    const optionsToInsert: Array<{ option_group_id: string; name: string; price_delta_cents: number; sort: number }> = [];

    // Espresso Size options (special case - shots instead of Regular/Large)
    if (espressoSizeGroup) {
        optionsToInsert.push(
            { option_group_id: espressoSizeGroup.id, name: "Single shot", price_delta_cents: 0, sort: 1 },
            { option_group_id: espressoSizeGroup.id, name: "Double shot", price_delta_cents: 200, sort: 2 },
            { option_group_id: espressoSizeGroup.id, name: "Triple shot", price_delta_cents: 400, sort: 3 }
        );
    }

    // Size options for other drinks
    const sizeGroups = [
        { group: cappuccinoSizeGroup, name: "Cappuccino" },
        { group: latteSizeGroup, name: "Latte" },
        { group: americanoSizeGroup, name: "Americano" },
        { group: mochaSizeGroup, name: "Mocha" },
        { group: greenTeaSizeGroup, name: "Green Tea" },
        { group: earlGreySizeGroup, name: "Earl Grey" },
        { group: chaiLatteSizeGroup, name: "Chai Latte" },
        { group: matchaLatteSizeGroup, name: "Matcha Latte" },
        { group: icedMatchaSizeGroup, name: "Iced Matcha" },
        { group: matchaFrappeSizeGroup, name: "Matcha Frappe" },
    ];

    sizeGroups.forEach(({ group }) => {
        if (group) {
            optionsToInsert.push(
                { option_group_id: group.id, name: "Regular", price_delta_cents: 0, sort: 1 },
                { option_group_id: group.id, name: "Large", price_delta_cents: 100, sort: 2 }
            );
        }
    });

    // Milk options for drinks
    const milkGroups = [
        espressoMilkGroup,
        cappuccinoMilkGroup,
        latteMilkGroup,
        americanoMilkGroup,
        mochaMilkGroup,
        greenTeaMilkGroup,
        earlGreyMilkGroup,
        chaiLatteMilkGroup,
        matchaLatteMilkGroup,
        icedMatchaMilkGroup,
        matchaFrappeMilkGroup,
    ];

    milkGroups.forEach((group) => {
        if (group) {
            optionsToInsert.push(
                { option_group_id: group.id, name: "Whole Milk", price_delta_cents: 0, sort: 1 },
                { option_group_id: group.id, name: "Oat Milk", price_delta_cents: 75, sort: 2 },
                { option_group_id: group.id, name: "Almond Milk", price_delta_cents: 50, sort: 3 },
                { option_group_id: group.id, name: "Soy Milk", price_delta_cents: 50, sort: 4 },
            );
        }
    });

    await knex("options").insert(optionsToInsert);
}