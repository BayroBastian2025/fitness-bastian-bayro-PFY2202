// Worker MSW para el navegador: permite usar la app y Cypress sin backend real.
import { setupWorker } from 'msw';
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);
