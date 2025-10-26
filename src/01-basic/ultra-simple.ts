/**
 * Ultra Simple API Example - 4 Lines
 * 
 * The simplest possible SyntroJS API.
 */

import { SyntroJS } from 'syntrojs';

// Create API in 4 lines
const app = new SyntroJS({ title: 'Simple API' });
app.get('/hello', { handler: () => ({ message: 'Hello World!' }) });
app.listen(3000).then(() => console.log('🚀 Server running at http://localhost:3000'));
