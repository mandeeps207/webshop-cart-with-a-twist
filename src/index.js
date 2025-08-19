import 'babel-polyfill'
import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './components/App';
import Root from './Root';

import './index.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <Root>
    <App />
  </Root>
);

