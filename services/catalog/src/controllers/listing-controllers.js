
export async function tester(request, reply) {
    return { 
    hello: 'world', 
    service: process.env.SERVICE_NAME,
    port: process.env.PORT 
  };
}
