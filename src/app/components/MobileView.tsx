import { useState } from 'react';
import { Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ScannerScreen from './ScannerScreen';
import DiagnosisScreen from './DiagnosisScreen';
import logoImage from '../../imports/fuga_agua_logo.png';

export default function MobileView() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'scanner' | 'diagnosis'>('home');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleStartScan = () => {
    setCurrentScreen('scanner');
  };

  const handleCapture = () => {
    // Simular captura de imagen
    setCapturedImage('/api/placeholder/400/300');
    setCurrentScreen('diagnosis');
  };

  const handleSendReport = () => {
    // Simular envío de reporte
    alert('✅ Reporte enviado exitosamente al sistema SACMEX');
    setCurrentScreen('home');
    setCapturedImage(null);
  };

  const handleBack = () => {
    setCurrentScreen('home');
    setCapturedImage(null);
  };

  return (
    <div className="h-full bg-[#2a2a2a] flex items-center justify-center">
      <div className="relative w-full max-w-md h-full max-h-[800px] bg-[#2a2a2a] overflow-hidden shadow-2xl">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="h-full flex flex-col"
            >
              {/* Bloque 1: Barra de título */}
              <div className="w-full bg-[#2a2a2a] py-8 px-6 pr-32 sm:pr-80 flex justify-center">
                <img
                  src={logoImage}
                  alt="FugaAlerta CDMX"
                  className="h-24 w-auto"
                />
              </div>

              {/* Bloque 2: Mensaje de la IA */}
              <div className="flex-1 flex items-center justify-center px-6">
                <div className="bg-[#2a2a2a] p-8 rounded-2xl w-full">
                  <p className="text-white text-3xl font-bold leading-relaxed text-center">
                    HOLA. TOMA UNA FOTO DE LA FUGA DE AGUA AQUÍ.
                  </p>
                </div>
              </div>

              {/* Bloque 3: Botón de acción principal */}
              <div className="pb-16 flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleStartScan}
                  className="w-48 h-48 rounded-full bg-[#0055FF] flex items-center justify-center shadow-[0_0_40px_rgba(0,85,255,0.5)] hover:shadow-[0_0_60px_rgba(0,85,255,0.7)] transition-shadow"
                >
                  <Camera size={80} color="white" strokeWidth={2.5} />
                </motion.button>
              </div>
            </motion.div>
          )}

          {currentScreen === 'scanner' && (
            <ScannerScreen
              key="scanner"
              onCapture={handleCapture}
              onBack={handleBack}
            />
          )}

          {currentScreen === 'diagnosis' && capturedImage && (
            <DiagnosisScreen
              key="diagnosis"
              image={capturedImage}
              onSend={handleSendReport}
              onBack={handleBack}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
