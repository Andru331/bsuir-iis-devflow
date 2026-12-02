import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { createStore } from './store/contact';
import { App } from './App';
import './theme.css';
createRoot(document.getElementById('root')).render(<Provider store={createStore()}><App /></Provider>);
