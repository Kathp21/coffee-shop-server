import db from '../db/knex';


export const getFullMenu = async () => {
    const categories = await db('categories').select('*').orderBy('sort');
    const products = await db('products').select('*');
    const groups = await db('option_groups').select('*');
    const options = await db('options').select('*');

    const productGroups = groups.reduce((map: any, group: any) => ((map[group.product_id] ||= []).push(group), map), {});
    // const groupOptions = options.reduce((map: any, option: any) => ((map[option.option_group_id] ||= []).push(option), map), {});

    const groupOptions: Record<string, any[]> = {}
    for (const option of options) {
        if (!groupOptions[option.option_group_id]) {
            groupOptions[option.option_group_id] = []
        }
        groupOptions[option.option_group_id].push(option)
    }

    const productsWithOptions = products.map((product: any) => ({
        ...product,
        optionGroups: (productGroups[product.id] || []).map((group: any) => ({
            ...group,
            options: groupOptions[group.id] || []
        }))
    }))

    const byCategory = productsWithOptions.reduce((map: any, item: any) => ((map[item.category_id] ||= []).push(item), map), {});

    return categories.map((category: any) => ({
        ...category,
        products: byCategory[category.id] || []
    }));

}