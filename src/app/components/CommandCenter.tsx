import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, Clock, CheckCircle, MapPin, Users, Droplets } from 'lucide-react';
import logoImage from '../../imports/fuga_agua_logo.png';

export default function CommandCenter() {
  const [equityFilter, setEquityFilter] = useState(false);

  const reports = [
    {
      id: 1,
      location: 'Av. Insurgentes Sur 123, Iztapalapa',
      severity: 'CRÍTICA',
      time: '2 min',
      flow: '120 L/min',
      priority: 'high',
      zone: 'vulnerable'
    },
    {
      id: 2,
      location: 'Calle Madero 45, Cuauhtémoc',
      severity: 'CRÍTICA',
      time: '5 min',
      flow: '95 L/min',
      priority: 'high',
      zone: 'normal'
    },
    {
      id: 3,
      location: 'Av. Reforma 890, Miguel Hidalgo',
      severity: 'MEDIA',
      time: '12 min',
      flow: '45 L/min',
      priority: 'medium',
      zone: 'normal'
    },
    {
      id: 4,
      location: 'Calle Juárez 234, Iztapalapa',
      severity: 'ALTA',
      time: '15 min',
      flow: '78 L/min',
      priority: 'high',
      zone: 'vulnerable'
    },
  ];

  const sortedReports = equityFilter
    ? [...reports].sort((a, b) => {
        if (a.zone === 'vulnerable' && b.zone !== 'vulnerable') return -1;
        if (a.zone !== 'vulnerable' && b.zone === 'vulnerable') return 1;
        return 0;
      })
    : reports;

  return (
    <div className="h-full bg-[#1a1a1a] text-white overflow-y-auto">
      {/* Header */}
      <div className="bg-[#0d0d0d] border-b-2 border-[#00FF66] p-4 sm:p-6 pr-32 sm:pr-80">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between max-w-[1600px] mx-auto gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <img
              src={logoImage}
              alt="FugaAlerta CDMX"
              className="h-16 sm:h-20 lg:h-24 w-auto"
            />
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-white mb-1">
                COMMAND CENTER
              </h1>
              <p className="text-[#00FF66] text-sm sm:text-base lg:text-lg font-semibold">
                Sistema de Gestión Inteligente SACMEX
              </p>
            </div>
          </div>

          {/* Toggle de Equidad Social */}
          <div className="flex items-center gap-2 sm:gap-4 bg-[#1a1a1a] px-4 sm:px-6 py-3 sm:py-4 rounded-xl border-2 border-[#333]">
            <span className="text-white font-bold text-sm sm:text-base lg:text-lg">
              Filtro de Equidad Social
            </span>
            <motion.button
              onClick={() => setEquityFilter(!equityFilter)}
              className={`relative w-16 sm:w-20 h-8 sm:h-10 rounded-full transition-colors flex-shrink-0 ${
                equityFilter ? 'bg-[#00FF66]' : 'bg-gray-600'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 left-1 w-6 sm:w-8 h-6 sm:h-8 bg-white rounded-full shadow-lg"
                animate={{ x: equityFilter ? 32 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-[1600px] mx-auto p-4 sm:p-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-6 sm:mb-8">
          <div className="bg-[#FF0033] rounded-xl p-4 sm:p-6 border-2 border-[#ff3355]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <AlertCircle size={24} className="sm:w-8 sm:h-8" color="#1a1a1a" strokeWidth={2.5} />
              <h3 className="text-[#1a1a1a] text-lg sm:text-xl lg:text-2xl font-black">CRÍTICAS</h3>
            </div>
            <p className="text-[#1a1a1a] text-3xl sm:text-4xl lg:text-5xl font-black">12</p>
          </div>

          <div className="bg-[#FFA500] rounded-xl p-4 sm:p-6 border-2 border-[#ffb733]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Clock size={24} className="sm:w-8 sm:h-8" color="#1a1a1a" strokeWidth={2.5} />
              <h3 className="text-[#1a1a1a] text-lg sm:text-xl lg:text-2xl font-black">EN PROCESO</h3>
            </div>
            <p className="text-[#1a1a1a] text-3xl sm:text-4xl lg:text-5xl font-black">28</p>
          </div>

          <div className="bg-[#00FF66] rounded-xl p-4 sm:p-6 border-2 border-[#33ff88]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <CheckCircle size={24} className="sm:w-8 sm:h-8" color="#1a1a1a" strokeWidth={2.5} />
              <h3 className="text-[#1a1a1a] text-base sm:text-lg lg:text-xl xl:text-2xl font-black">RESUELTAS HOY</h3>
            </div>
            <p className="text-[#1a1a1a] text-3xl sm:text-4xl lg:text-5xl font-black">45</p>
          </div>

          <div className="bg-[#0055FF] rounded-xl p-4 sm:p-6 border-2 border-[#3377ff]">
            <div className="flex items-center gap-2 sm:gap-3 mb-2">
              <Droplets size={24} className="sm:w-8 sm:h-8" color="white" strokeWidth={2.5} />
              <h3 className="text-black text-base sm:text-lg lg:text-xl xl:text-2xl font-black text-white">AGUA AHORRADA</h3>
            </div>
            <p className="text-white text-3xl sm:text-4xl lg:text-5xl font-black">340K L</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Mapa con reportes */}
          <div className="lg:col-span-2 bg-[#1a1a1a] rounded-xl p-4 sm:p-6 border-2 border-[#333]">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <MapPin size={20} className="sm:w-6 sm:h-6 lg:w-7 lg:h-7" color="#00FF66" />
              <span className="break-words">MAPA DE INCIDENCIAS EN TIEMPO REAL</span>
            </h2>

            <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[500px] bg-[#0d0d0d] rounded-lg overflow-hidden border-2 border-[#00FF66]/30">
              {/* Simulación de mapa */}
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop"
                alt="Mapa CDMX"
                className="w-full h-full object-cover opacity-60"
              />

              {/* Overlay de zonas vulnerables (solo visible con filtro activo) */}
              {equityFilter && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  className="absolute inset-0 bg-purple-600/40"
                />
              )}

              {/* Pines de ubicación */}
              <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="relative"
                >
                  <div className="w-12 h-12 bg-[#FF0033] rounded-full border-4 border-white flex items-center justify-center shadow-[0_0_30px_rgba(255,0,51,0.8)] cursor-pointer group">
                    <AlertCircle color="white" size={24} strokeWidth={3} />
                  </div>
                  {/* Tooltip */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    <div className="bg-[#1a1a1a] text-white px-4 py-3 rounded-lg border-2 border-[#FF0033] whitespace-nowrap text-sm font-bold">
                      Alerta Crítica: Tubería Matriz Rota<br />
                      <span className="text-[#00FF66]">Av. Insurgentes Sur, Iztapalapa</span>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Pin adicional */}
              <div className="absolute top-1/2 left-1/3">
                <div className="w-10 h-10 bg-[#FFA500] rounded-full border-4 border-white flex items-center justify-center shadow-[0_0_20px_rgba(255,165,0,0.8)]">
                  <Clock color="white" size={20} strokeWidth={3} />
                </div>
              </div>

              {/* Indicador de zona prioritaria */}
              {equityFilter && (
                <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-purple-600 text-white px-2 py-1 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-bold border-2 border-purple-400">
                  <Users size={16} className="inline mr-1 sm:mr-2" />
                  <span className="hidden sm:inline">Zona Prioritaria: Iztapalapa</span>
                  <span className="sm:hidden">Iztapalapa</span>
                </div>
              )}
            </div>
          </div>

          {/* Lista de reportes */}
          <div className="bg-[#1a1a1a] rounded-xl p-4 sm:p-6 border-2 border-[#333]">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black mb-4 sm:mb-6">REPORTES RECIENTES</h2>

            <div className="space-y-3 sm:space-y-4 max-h-[400px] sm:max-h-[500px] overflow-y-auto">
              {sortedReports.map((report, index) => (
                <motion.div
                  key={report.id}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-3 sm:p-4 rounded-lg border-2 ${
                    report.severity === 'CRÍTICA'
                      ? 'bg-[#FF0033]/10 border-[#FF0033]'
                      : report.severity === 'ALTA'
                      ? 'bg-[#FFA500]/10 border-[#FFA500]'
                      : 'bg-[#333]/50 border-[#555]'
                  } ${
                    equityFilter && report.zone === 'vulnerable'
                      ? 'ring-2 sm:ring-4 ring-purple-500'
                      : ''
                  }`}
                >
                  {equityFilter && report.zone === 'vulnerable' && (
                    <div className="mb-2 text-purple-400 text-xs font-bold flex items-center gap-1">
                      <Users size={12} className="sm:w-3.5 sm:h-3.5" />
                      ZONA PRIORITARIA
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-2">
                    <span className={`text-base sm:text-lg font-black ${
                      report.severity === 'CRÍTICA' ? 'text-[#FF0033]' :
                      report.severity === 'ALTA' ? 'text-[#FFA500]' :
                      'text-yellow-500'
                    }`}>
                      🔴 {report.severity}
                    </span>
                    <span className="text-[#00FF66] text-xs sm:text-sm font-bold whitespace-nowrap ml-2">
                      hace {report.time}
                    </span>
                  </div>

                  <p className="text-white font-semibold text-xs sm:text-sm mb-2">
                    {report.location}
                  </p>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/60">Caudal: {report.flow}</span>
                    <button className="bg-[#0055FF] text-white px-2 sm:px-3 py-1 rounded text-xs font-bold hover:bg-[#0066ff] transition-colors whitespace-nowrap">
                      VER DETALLES
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Gráficos estadísticos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <div className="bg-[#1a1a1a] rounded-xl p-4 sm:p-6 border-2 border-[#333]">
            <h3 className="text-base sm:text-lg lg:text-xl font-black mb-4">DISTRIBUCIÓN POR SEVERIDAD</h3>
            <div className="flex items-center justify-center h-40 sm:h-48">
              <div className="relative w-40 sm:w-48 h-40 sm:h-48">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#FF0033" strokeWidth="20" strokeDasharray="75 25" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#FFA500" strokeWidth="20" strokeDasharray="75 25" strokeDashoffset="-75" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#00FF66" strokeWidth="20" strokeDasharray="75 25" strokeDashoffset="-150" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-black text-white">85</p>
                    <p className="text-xs sm:text-sm text-white/60">Total</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-3 sm:mt-4">
              <div className="text-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#FF0033] rounded mx-auto mb-1" />
                <p className="text-[10px] sm:text-xs text-white/60">Críticas: 14%</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#FFA500] rounded mx-auto mb-1" />
                <p className="text-[10px] sm:text-xs text-white/60">Altas: 33%</p>
              </div>
              <div className="text-center">
                <div className="w-3 h-3 sm:w-4 sm:h-4 bg-[#00FF66] rounded mx-auto mb-1" />
                <p className="text-[10px] sm:text-xs text-white/60">Medias: 53%</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-xl p-4 sm:p-6 border-2 border-[#333]">
            <h3 className="text-base sm:text-lg lg:text-xl font-black mb-4">TIEMPO PROMEDIO DE RESPUESTA</h3>
            <div className="flex items-end justify-around h-40 sm:h-48 gap-1 sm:gap-2">
              {[65, 85, 45, 90, 70, 55, 80].map((height, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="w-full bg-gradient-to-t from-[#0055FF] to-[#00FF66] rounded-t"
                  />
                </div>
              ))}
            </div>
            <p className="text-center mt-3 sm:mt-4 text-[#00FF66] text-lg sm:text-xl lg:text-2xl font-black">32 min promedio</p>
          </div>

          <div className="bg-[#1a1a1a] rounded-xl p-4 sm:p-6 border-2 border-[#333]">
            <h3 className="text-base sm:text-lg lg:text-xl font-black mb-4">IMPACTO SOCIAL</h3>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <div className="flex justify-between mb-2 gap-2">
                  <span className="text-white/80 text-xs sm:text-sm">Hogares beneficiados</span>
                  <span className="text-[#00FF66] text-sm sm:text-base font-bold">8,450</span>
                </div>
                <div className="h-2 sm:h-3 bg-[#333] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-[#00FF66] to-[#00cc52]"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 gap-2">
                  <span className="text-white/80 text-xs sm:text-sm">Zonas vulnerables atendidas</span>
                  <span className="text-purple-400 text-sm sm:text-base font-bold">67%</span>
                </div>
                <div className="h-2 sm:h-3 bg-[#333] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '67%' }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-300"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2 gap-2">
                  <span className="text-white/80 text-xs sm:text-sm">Reducción en tiempo de detección</span>
                  <span className="text-[#0055FF] text-sm sm:text-base font-bold">-78%</span>
                </div>
                <div className="h-2 sm:h-3 bg-[#333] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '78%' }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="h-full bg-gradient-to-r from-[#0055FF] to-[#3377ff]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
