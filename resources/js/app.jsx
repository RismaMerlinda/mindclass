import React from 'react';
import { createRoot } from 'react-dom/client';
import MainApp from './MainApp';
import axios from 'axios';

// Configure Axios defaults
axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
const token = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
if (token) {
    axios.defaults.headers.common['X-CSRF-TOKEN'] = token;
}

const container = document.getElementById('root');
if (container) {
    const root = createRoot(container);
    root.render(
        <React.StrictMode>
            <MainApp />
        </React.StrictMode>
    );
} else {
    console.error('Root container #root not found in document!');
}
