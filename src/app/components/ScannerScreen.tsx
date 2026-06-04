import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import logoImage from '../../imports/fuga_agua_logo.png';

interface ScannerScreenProps {
  onCapture: () => void;
  onBack: () => void;
}

export default function ScannerScreen({ onCapture, onBack }: ScannerScreenProps) {
  const [progress, setProgress] = useState(0);
  const [scanLineY, setScanLineY] = useState(20);

  useEffect(() => {
    // Animación de la línea de escaneo
    const scanInterval = setInterval(() => {
      setScanLineY((prev) => {
        if (prev >= 80) return 20;
        return prev + 2;
      });
    }, 50);

    // Animación de la barra de progreso
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(scanInterval);
          setTimeout(onCapture, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    return () => {
      clearInterval(scanInterval);
      clearInterval(progressInterval);
    };
  }, [onCapture]);

  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
      className="h-full relative"
      style={{
        backgroundImage: 'url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=1200&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-[#1a1a1a]/40" />

      {/* Header con logo */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-gradient-to-b from-[#1a1a1a]/80 to-transparent p-4 pr-32 sm:pr-80 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#1a1a1a]/80 flex items-center justify-center"
        >
          <ArrowLeft color="white" size={20} />
        </button>
        <img
          src={logoImage}
          alt="FugaAlerta CDMX"
          className="h-12 w-auto"
        />
        <div className="w-10" /> {/* Spacer para centrar el logo */}
      </div>

      {/* Cuadro de detección de IA con línea de escaneo */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="relative w-80 h-80">
          {/* Cuadro verde neón */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 border-8 border-[#00FF66] rounded-lg shadow-[0_0_30px_rgba(0,255,102,0.6)]"
          />

          {/* Esquinas reforzadas */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-[12px] border-l-[12px] border-[#00FF66]" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-[12px] border-r-[12px] border-[#00FF66]" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-[12px] border-l-[12px] border-[#00FF66]" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-[12px] border-r-[12px] border-[#00FF66]" />

          {/* Línea de escaneo animada */}
          <motion.div
            className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00FF66] to-transparent shadow-[0_0_20px_rgba(0,255,102,0.8)]"
            style={{ top: `${scanLineY}%` }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />

          {/* Texto central */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-[#00FF66] text-2xl font-bold text-center px-4"
            >
              IA DETECTANDO<br />FUGA...
            </motion.div>
          </div>
        </div>
      </div>

      {/* Barra de carga inferior */}
      <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
        <div className="bg-[#1a1a1a] rounded-2xl p-6 border-2 border-[#00FF66]/30">
          <div className="mb-3">
            <p className="text-white text-2xl font-bold text-center">
              ANALIZANDO FUGA...
            </p>
          </div>
          <div className="relative h-8 bg-[#333] rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#00FF66] to-[#00cc52] rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white text-lg font-bold z-10">
                {progress}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
