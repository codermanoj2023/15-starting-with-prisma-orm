import express, {Express, Request, Response} from 'express';
import userRouter from './routes/user-route';

const app: Express = express();

const port = process.env.PORT || 3000;

app.use(express.json());
app.get('/', (req: Request, res: Response) => {
    res.send('Hello, world!');
});
app.use('/api', userRouter);


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});