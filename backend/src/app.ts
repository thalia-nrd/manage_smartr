import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { authRouter } from './modules/auth/auth.route';
import { pdfRouter } from './modules/pdf/pdf.route';
import { projectRouter } from './modules/project/project.route';
import { clientRouter } from './modules/client/client.route';
import { orderRouter } from './modules/order/order.route';
import { employeeRouter } from './modules/employee/employee.route';
import { invoiceRouter } from './modules/invoice/invoice.route';

export const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/pdf', pdfRouter);
app.use('/api/project', projectRouter);
app.use('/api/client', clientRouter);
app.use('/api/order', orderRouter);
app.use('/api/employee', employeeRouter);
app.use('/api/invoice', invoiceRouter);
