import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { appConfig } from './config/app.js';
import './styles/tokens.css';
import './styles/global.css';

document.documentElement.dataset.appName = appConfig.name;
document.documentElement.dataset.appEnvironment = appConfig.environment;

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
