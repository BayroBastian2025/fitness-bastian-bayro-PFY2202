import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Las APIs REST y GraphQL son mocks (MSW). Se pueden desactivar con REACT_APP_USE_MOCKS=false.
async function enableMocking() {
  if (process.env.REACT_APP_USE_MOCKS === 'false') {
    return;
  }

  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledRequest: 'bypass' });
}

enableMocking().then(() => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
});
