import express from 'express';
import { pinoHttp } from 'pino-http';
import logger from './lib/logger.ts';
import errorHandler from './middlewares/errorHandler.ts';
import roleRoute from './routes/role.route.ts';
import userRoute from './routes/user.route.ts';

const app = express();

app.use(pinoHttp({ logger }));

app.use(express.json());

app.use('/roles', roleRoute);
app.use('/users', userRoute);

app.use((_request, response) => {
	response.status(404).json({
		message: 'Page not found!'
	});
});

app.use(errorHandler);

const PORT = Number(process.env.PORT ?? 3333);

app.listen(PORT, () => {
	logger.info(`Server running on port: http://localhost:${PORT}`);
});
