// Every API route is mounted here, under /api (see app.js).
// Add new routers as features are built, e.g. router.use('/companies', companiesRouter);
import { Router } from 'express';
import healthRouter from './health.routes.js';

const router = Router();

router.use('/health', healthRouter);

export default router;
