import { motion } from 'motion/react';
import { AlertCircle, MapPin, Send, ArrowLeft } from 'lucide-react';
import logoImage from '../../imports/fuga_agua_logo.png';

interface DiagnosisScreenProps {
  image: string;
  onSend: () => void;
  onBack: () => void;
}

export default function DiagnosisScreen({ onSend, onBack }: DiagnosisScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="h-full bg-[#1a1a1a] flex flex-col p-6 overflow-y-auto"
    >
      {/* Header con logo y botón de regresar */}
      <div className="mb-6 pr-32 sm:pr-80 flex items-center justify-between">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#1a1a1a] flex items-center justify-center flex-shrink-0"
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

      {/* Bloque superior: Miniatura de la foto */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full mb-6"
      >
        <div
          className="w-full h-64 rounded-2xl border-4 border-[#00FF66] overflow-hidden shadow-[0_0_30px_rgba(0,255,102,0.3)]"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay de confirmación */}
          <div className="w-full h-full bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-4">
            <div className="bg-[#00FF66] text-black px-4 py-2 rounded-full font-bold text-sm">
              ✓ IMAGEN CAPTURADA
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bloque central: Alerta de la IA */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
        className="mb-6"
      >
        <div className="bg-[#FF0033] rounded-2xl p-8 border-4 border-[#ff3355] shadow-[0_0_40px_rgba(255,0,51,0.5)]">
          <div className="flex items-center justify-center gap-4 mb-2">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
            >
              <AlertCircle size={48} color="#1a1a1a" strokeWidth={3} />
            </motion.div>
            <h2 className="text-[#1a1a1a] text-4xl font-black">
              FUGA CRÍTICA
            </h2>
          </div>
          <p className="text-[#1a1a1a] text-2xl font-bold text-center">
            (ALTA PRESIÓN)
          </p>
        </div>
      </motion.div>

      {/* Bloque de ubicación */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mb-8"
      >
        <div className="bg-white rounded-2xl p-6 border-4 border-[#1a1a1a]">
          <div className="flex items-start gap-4">
            <MapPin size={32} color="#0055FF" strokeWidth={2.5} />
            <div>
              <p className="text-[#1a1a1a] text-sm font-bold mb-1">UBICACIÓN DETECTADA:</p>
              <p className="text-[#1a1a1a] text-2xl font-bold">
                CALLE MADERO 45, CDMX
              </p>
              <p className="text-[#1a1a1a]/60 text-lg font-semibold mt-2">
                Alcaldía Cuauhtémoc
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Datos adicionales */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mb-8"
      >
        <div className="bg-[#1a1a1a] rounded-2xl p-6 border-2 border-[#333]">
          <h3 className="text-white text-lg font-bold mb-4">ANÁLISIS DE IA:</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-white/80 text-base">Nivel de urgencia:</span>
              <span className="text-[#FF0033] text-xl font-bold">CRÍTICO</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/80 text-base">Caudal estimado:</span>
              <span className="text-white text-xl font-bold">120 L/min</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/80 text-base">Tipo de fuga:</span>
              <span className="text-white text-xl font-bold">Tubería matriz</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bloque inferior: Botón de envío */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-auto"
      >
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onSend}
          className="w-full bg-[#0055FF] text-white text-2xl font-bold py-6 rounded-2xl flex items-center justify-center gap-4 shadow-[0_0_30px_rgba(0,85,255,0.5)] hover:shadow-[0_0_50px_rgba(0,85,255,0.7)] transition-shadow"
        >
          <Send size={32} strokeWidth={2.5} />
          ENVIAR REPORTE
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
