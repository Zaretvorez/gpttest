import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(cookieParser());

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

export { app };
