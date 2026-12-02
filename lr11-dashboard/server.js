import { createApp } from './app.js';
import { connect } from './task-model.js';

await connect();
const port = Number(process.env.PORT ?? 4232);
createApp().listen(port, '127.0.0.1', () => console.log('Task Tracker API http://127.0.0.1:' + port));
