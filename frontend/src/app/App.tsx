import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { AppProvider } from './providers/app';
import '../styles/main.scss';

function App() {
    return (
        <AppProvider>
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </AppProvider>
    );
}

export default App;
