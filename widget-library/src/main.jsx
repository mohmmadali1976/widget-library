import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './app/App'; // We will reuse the App component for simplicity
import './index.css';

// Expose a global function that the loader script can call.
window.WidgetLibrary = {
  mount: (container, props) => {
    // The App component will now receive props from the mount function.
    // In this case, it will be the schema.
    ReactDOM.createRoot(container).render(
      <React.StrictMode>
        <App {...props} />
      </React.StrictMode>
    );
  },
  unmount: (container) => {
    // Optional: A way to clean up the widget.
    ReactDOM.createRoot(container).unmount();
  }
};
