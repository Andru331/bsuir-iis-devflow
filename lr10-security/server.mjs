import mongoose from 'mongoose';
import next from 'next';
import { createApp } from './app.js';

const hostname = '127.0.0.1';
const port = Number(process.env.PORT ?? 4131);
const dev = process.argv.includes('--dev');
const pageApp = next({ dev, hostname, port });
await mongoose.connect(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/devflow_lab10', {
  serverSelectionTimeoutMS: 3000,
});
await pageApp.prepare();
const handlePage = pageApp.getRequestHandler();
const app = createApp((request, response) => handlePage(request, response));
app.listen(port, hostname, () => console.log('DEVFLOW http://' + hostname + ':' + port));
