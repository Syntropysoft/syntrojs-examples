import { SyntroJS } from 'syntrojs';

const app = new SyntroJS({ title: 'Test Link' });
app.get('/test', { handler: () => ({ message: 'Link works!' }) });
const server = await app.listen(0);
console.log('✅ Link works! Server:', server);
await app.close();
