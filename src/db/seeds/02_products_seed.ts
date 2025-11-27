import { Knex } from "knex";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("products").del();

    // Get category UUIDs by name
    const coffeeCategory = await knex("categories").where({ name: "Coffee" }).first();
    const teaCategory = await knex("categories").where({ name: "Tea" }).first();
    const matchaCategory = await knex("categories").where({ name: "Matcha" }).first();
    const pastryCategory = await knex("categories").where({ name: "Pastry" }).first();

    const getImageUrl = (name: string) => {
        const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
        const imageList: Record<string, string> = {
            'Espresso': 'espresso_wtnjyf',
            'Cappuccino': 'cappuccino_jxucqv',
            'Latte': 'latte_rmaeuu',
            'Americano': 'americano',
            'Mocha': 'mocha_at6wah',
            'Green Tea': 'green-tea_aepkwm',
            'Earl Grey': 'earl-grey_rtvw1f',
            'Chai Latte': 'chai-latte_e8ua6s',
            'Matcha Latte': 'qbetajgusyjfftsyr6xk',
            'Iced Matcha': 'uet3y3fbitil6nowk2od',
            'Matcha Frappe': 'matcha-frappe_bccatj',
            'Croissant': 'croissant',
            'Blueberry Muffin': 'blueberry-muffin',
            'Chocolate Chip Cookie': 'chocolate-cookie_u8vu2w',
        
        };

        const publicId = imageList[name];
        if(!publicId) return null;
        return `https://res.cloudinary.com/${cloudName}/image/upload/${publicId}.jpg`;
    };

    // Inserts seed entries with category UUIDs
    await knex("products").insert([
        {
            category_id: coffeeCategory.id,
            name: 'Espresso',
            description: 'Rich and bold Italian espresso',
            image_url: getImageUrl('Espresso'),
            base_price: 350,
            is_available: true,
        },
        {
            category_id: coffeeCategory.id,
            name: 'Cappuccino',
            description: 'Espresso with steamed milk and foam',
            image_url: getImageUrl('Cappuccino'),
            base_price: 495,
            is_available: true,
        },
        {
            category_id: coffeeCategory.id,
            name: 'Latte',
            description: 'Smooth espresso with steamed milk',
            image_url: getImageUrl('Latte'),
            base_price: 525,
            is_available: true,
        },
        {
            category_id: coffeeCategory.id,
            name: 'Americano',
            description: 'Espresso with hot water',
            image_url: getImageUrl('Americano'),
            base_price: 425,
            is_available: true,
        },
        {
            category_id: coffeeCategory.id,
            name: 'Mocha',
            description: 'Espresso with chocolate and steamed milk',
            image_url: getImageUrl('Mocha'),
            base_price: 575,
            is_available: true,
        },
        {
            category_id: teaCategory.id,
            name: 'Green Tea',
            description: 'Refreshing green tea',
            image_url: getImageUrl('Green Tea'),
            base_price: 395,
            is_available: true,
        },
        {
            category_id: teaCategory.id,
            name: 'Earl Grey',
            description: 'Classic English breakfast tea',
            image_url: getImageUrl('Earl Grey'),
            base_price: 395,
            is_available: true,
        },
        {
            category_id: teaCategory.id,
            name: 'Chai Latte',
            description: 'Spiced tea with steamed milk',
            image_url: getImageUrl('Chai Latte'),
            base_price: 525,
            is_available: true,
        },
        {
            category_id: matchaCategory.id,
            name: 'Matcha Latte',
            description: 'Premium matcha with steamed milk',
            image_url: getImageUrl('Matcha Latte'),
            base_price: 575,
            is_available: true,
        },
        {
            category_id: matchaCategory.id,
            name: 'Iced Matcha',
            description: 'Refreshing iced matcha green tea',
            image_url: getImageUrl('Iced Matcha'),
            base_price: 525,
            is_available: true,
        },
        {
            category_id: matchaCategory.id,
            name: 'Matcha Frappe',
            description: 'Blended matcha with ice and milk',
            image_url: getImageUrl('Matcha Frappe'),
            base_price: 625,
            is_available: true,
        },
        {
            category_id: pastryCategory.id,
            name: 'Croissant',
            description: 'Buttery French croissant',
            image_url: getImageUrl('Croissant'),
            base_price: 450,
            is_available: true,
        },
        {
            category_id: pastryCategory.id,
            name: 'Blueberry Muffin',
            description: 'Soft, fluffy and bursting with juicy blueberries',
            image_url: getImageUrl('Blueberry Muffin'),
            base_price: 495,
            is_available: true,
        },
        {
            category_id: pastryCategory.id,
            name: 'Chocolate Chip Cookie',
            description: 'Fresh baked chocolate chip cookie',
            image_url: getImageUrl('Chocolate Chip Cookie'),
            base_price: 350,
            is_available: true,
        },
    ]);
};
