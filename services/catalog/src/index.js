import Fastify from 'fastify';
import categoryRoutes from './routes/category-routes.js';
import listingRoutes from './routes/listing-routes.js';
import {categoryNodeSchema} from './schemas/category-schema.js';
import { dbmigrations } from './db-migrations.js';
import {fastifyPostgres} from '@fastify/postgres';


const fastify = Fastify({logger:true});
const SERVICE_NAME = process.env.SERVICE_NAME;

await fastify.addSchema(categoryNodeSchema);
await fastify.register(listingRoutes);
await fastify.register(categoryRoutes);
await fastify.register(fastifyPostgres, {
  connectionString: process.env.DATABASE_URL
});


const start = async () => {
  try {
    const PORT = process.env.PORT;
    const HOST = process.env.HOST;
    await dbmigrations(fastify);
    await fastify.listen({ port: parseInt(PORT), host: HOST });
    console.log(`Servidor ${SERVICE_NAME} corriendo en http://${HOST}:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();