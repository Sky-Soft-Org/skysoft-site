import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';
import './sample.css';
import Sample from './Sample.jsx';

createRoot(document.getElementById('root')).render(<StrictMode><Sample /></StrictMode>);
