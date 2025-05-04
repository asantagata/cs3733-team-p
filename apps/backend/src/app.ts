import createError, { HttpError } from 'http-errors';
import express, { Express, NextFunction, Request, Response } from 'express';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import healthcheckRouter from './routes/healthcheck';
import medicalEquipmentRequestRouter from './routes/medicalequipmentrequest.ts';
import sanitationRouter from './routes/sanitationrequest.ts';
import employeeRouter from './routes/employee';
import securityRouter from './routes/securityrequest.ts';
import interpreterRouter from './routes/interpreterrequest.ts';
import audioVisualRouter from './routes/audiovisualrequest.ts';
import facilitiesRouter from './routes/facilitiesrequest.ts';
import transportRouter from './routes/transportrequest.ts';
import algorithmRouter from './routes/algorithm';
import chartsRouter from './routes/charts';
import leaderboard from './routes/leaderboard';
import forumRouter from './routes/forum';

import { API_ROUTES } from 'common/src/constants';
import servicerequest from './routes/servicerequest.ts';
import assigned from './routes/assigned';
import directorycsv from './routes/directorycsv.ts';
import nodehandler from './routes/nodehandler.ts';
import * as process from 'node:process';
import { auth } from 'express-oauth2-jwt-bearer';
const app: Express = express(); // Setup the backend

// Setup generic middlewear
app.use(
    logger('dev', {
        stream: {
            // This is a "hack" that gets the output to appear in the remote debugger :)
            write: (msg) => console.info(msg),
        },
    })
); // This records all HTTP requests

app.use(express.json()); // This processes requests as JSON
app.use(express.urlencoded({ extended: false })); // URL parser
app.use(cookieParser()); // Cookie parser

app.use(API_ROUTES.SANITATIONREQUEST, sanitationRouter);
app.use(API_ROUTES.SECURITYREQUEST, securityRouter);
app.use(API_ROUTES.INTERPRETERREQUEST, interpreterRouter);
app.use(API_ROUTES.MEDICALEQUIPMENTREQUEST, medicalEquipmentRequestRouter);
app.use(API_ROUTES.AUDIOVISUALREQUEST, audioVisualRouter);
app.use(API_ROUTES.FACILITIESREQUEST, facilitiesRouter);
app.use(API_ROUTES.TRANSPORTREQUEST, transportRouter);
app.use(API_ROUTES.EMPLOYEE, employeeRouter);
app.use(API_ROUTES.SERVICEREQUEST, servicerequest);
app.use(API_ROUTES.ASSIGNED, assigned);
app.use(API_ROUTES.DIRECTORYCSV, directorycsv);
app.use(API_ROUTES.NODEHANDLER, nodehandler);
app.use(API_ROUTES.ALGORITHM, algorithmRouter);
app.use(API_ROUTES.CHARTS, chartsRouter);
app.use(API_ROUTES.FORUM, forumRouter);
app.use(API_ROUTES.LEADERBOARD, leaderboard);

// Setup routers. ALL ROUTERS MUST use /api as a start point, or they
// won't be reached by the default proxy and prod setup
app.use(API_ROUTES.HEALTHCHECK, healthcheckRouter);
// If we're not in test mode, enable the auth0 enforcement
if (!process.env['VITETEST']) {
    app.use(
        auth({
            audience: '/api',
            issuerBaseURL: 'dev-6sg6nqxqhfittb6l.us.auth0.com',
            tokenSigningAlg: 'RS256',
        })
    );
}
/**
 * Catch all 404 errors, and forward them to the error handler
 */
app.use((req: Request, res: Response, next: NextFunction) => {
    // Have the next (generic error handler) process a 404 error
    next(createError(404));
});

/**
 * Generic error handler
 */
app.use((err: HttpError, req: Request, res: Response) => {
    // Provide the error message
    res.statusMessage = err.message;

    res.locals.error = req.app.get('env') === 'development' ? err : {};

    // Reply with the error
    res.status(err.status || 500);
});

// Export the backend, so that www.ts can start it
export default app;
