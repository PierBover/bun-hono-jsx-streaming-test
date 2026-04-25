import {Hono} from 'hono';
import {renderToReadableStream} from 'hono/jsx/streaming'
import {FruitsPage} from './html';

const app = new Hono();

app.get('/', (c) => {
	const stream = renderToReadableStream(<FruitsPage/>);
	return c.body(stream, {
		headers: {
			'Content-Type': 'text/html; charset=UTF-8',
			'Transfer-Encoding': 'chunked'
		}
	});
})

export default app;