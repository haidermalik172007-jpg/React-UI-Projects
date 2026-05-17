import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AgeCalculator from './components/AgeCalculator';
import AgeForm from "./components/AgeForm";
import Ageresult from "./components/Ageresult";
import ErrorBoundary from "./components/ErrorBoundary";
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AgeCalculator/>
    
  </StrictMode>,
)
