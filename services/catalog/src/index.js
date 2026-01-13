const fastify = require('fastify')({ logger: true });
const SERVICE_NAME = process.env.SERVICE_NAME || 'Unknown Service';
fastify.get('/', async () => {
  return { 
    hello: 'world', 
    service: SERVICE_NAME,
    port: process.env.PORT 
  };
});

const start = async () => {
  try {
    const PORT = process.env.PORT;
    const HOST = process.env.HOST;
    await fastify.listen({ port: parseInt(PORT), host: HOST });
    console.log(`Servidor ${SERVICE_NAME} corriendo en http://${HOST}:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();