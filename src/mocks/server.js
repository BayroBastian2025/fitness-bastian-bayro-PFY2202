// Servidor MSW para Node (Jest). Se activa desde setupTests.js.
import { setupServer } from 'msw/node';
import { handlers } from './handlers';

export const server = setupServer(...handlers);
