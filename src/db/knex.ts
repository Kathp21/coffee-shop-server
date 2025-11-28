import knex from 'knex';
import config from '../../knexfile';

const db = knex(config.development);


db.on('error', (err: Error) => {
    console.error('Database connection error:', err);
    if(err.message.includes('Connection ended unexpectedly')) {
        console.warn("Connecton lost. Knex will attempt to reconnect...");
    }
})

export default db;