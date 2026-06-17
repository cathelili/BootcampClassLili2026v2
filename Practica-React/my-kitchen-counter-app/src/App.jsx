import React, { useState, useEffect } from 'react';


function KitchenTimer() {
   
    const [seconds, setSeconds] = useState(0);    
    const [isActive, setIsActive] = useState(false); 

    
    useEffect(() => {
        let interval = null;

        
        if (isActive) {
            interval = setInterval(() => {
                setSeconds((prevSeconds) => prevSeconds + 1);
            }, 1000); 
        } else {
            
            clearInterval(interval);
        }

        return () => clearInterval(interval);
    }, [isActive]); 

    // ___-------- Funciones de los botones
    const handleStart = () => {
        setIsActive(true);
    };

    const handleStop = () => {
        setIsActive(false);
    };

    const handleReset = () => {
        setIsActive(false); 
        setSeconds(0);      
    };

    return (
        <div className="Timer-page">
            <div className="Timer-card">
                <div className="Timer-icon">⏱️</div>
                <h1 className="Timer-title">Kitchen Timer</h1>
                
                
                <div className="Timer-display">
                    <p>Han pasado <span className="Timer-counter">{seconds}</span> segundos</p>
                </div>

              {/* //Botones */}
                <div className="Timer-actions">
                    <button 
                        className={`Timer-btn start-btn ${isActive ? 'disabled' : ''}`} // esta foma con el simbolo dolar debo repasar mas no es muy clara para mi
                        onClick={handleStart}
                        disabled={isActive}
                    >
                        Empezar
                    </button>
                    
                    <button 
                        className={`Timer-btn stop-btn ${!isActive ? 'disabled' : ''}`} 
                        onClick={handleStop}
                        disabled={!isActive}
                    >
                        Parar
                    </button>
                    
                    <button 
                        className="Timer-btn reset-btn" 
                        onClick={handleReset}
                    >
                        Reiniciar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default KitchenTimer

