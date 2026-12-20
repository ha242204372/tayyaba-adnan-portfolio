import {createRoot} from 'react-dom/client';
import {Toaster} from 'sonner';
import PortfolioPage from '@/components/portfolio/PortfolioPage';
import '@/index.css';

createRoot(document.getElementById('root')).render(<><PortfolioPage/><Toaster/></>);