import { SyntroJS } from 'syntrojs';

const app = new SyntroJS({ title: 'Test SyntroJS' });
app.get('/test', { handler: () => ({ message: 'SyntroJS works!' }) });
const server = await app.listen(0);
console.log('✅ SyntroJS installed correctly! Server:', server);
await app.close();
