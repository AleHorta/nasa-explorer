import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, ScatterChart, Scatter, ZAxis, Label } from 'recharts';

import useAsteroids from "../hooks/useAsteroids";
import Loader from "../components/UI/Loader";
import ErrorMessage from "../components/UI/ErrorMessage";
import AsteroidCard from "../components/Cards/AsteroidCard";

const CustomTooltip = ({ active, payload }) => {
  // Verificamos que el tooltip esté activo y tenga datos
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    
    return (
      <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-4 shadow-2xl backdrop-blur-sm min-w-[220px] border-l-4 border-l-blue-500">
        {/** Cabecera */}
        <div className="flex flex-col mb-3 border-b border-slate-800 pb-2">
          <h4 className="text-sm font-black text-white truncate tracking-tight uppercase">
            {data.name}
          </h4>
        </div>

        {/* Datos */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-[11px] font-mono">
            <span className="text-slate-500">DISTANCIA</span>
            <span className="text-purple-400 font-bold">{(data.missDistanceKm / 1000000).toFixed(2)}M km</span>
          </div>
          <div className="flex justify-between items-center text-[11px] font-mono">
            <span className="text-slate-500">VELOCIDAD</span>
            <span className="text-emerald-400 font-bold">{Math.round(data.velocityKmH).toLocaleString()} km/h</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

function Asteroids() {
  const { asteroids, loading, error, filters, stats } = useAsteroids();

  if (loading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-4xl bg-slate-900/20 border-2 border-dashed border-slate-800/50 rounded-[3rem] p-10 flex flex-col items-center justify-center backdrop-blur-sm">
        
        {/* Animación de Radar */}
        <div className="relative flex items-center justify-center mb-10">
          <div className="absolute h-32 w-32 rounded-full border border-blue-500/20 animate-ping"></div>
        </div>

        {/* Texto de Telemetría (Usando DIVs para evitar errores de HTML) */}
        <div className="space-y-3 text-center">
          <div className="text-blue-400 font-mono text-xs uppercase tracking-[0.5em] font-black">
            <Loader />
          </div>
        </div>

      </div>
    </div>
  );

  if (error) return <ErrorMessage message={error} />;
  
  const chartData = asteroids.slice(0, 10); // Datos para la gráfica
  
  return (
    <div className="min-h-screen bg-black text-slate-100 p-6 md:p-10">
      <header className="mb-10 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
          Objetos cercanos a la Tierra detectados hoy por la NASA.
        </h1>
      </header>
      
      {/** Targetas iniciales */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <StatBox title="Más Grande" value={`${stats.largest.diameterKm.toFixed(2)} km`} name={stats.largest.name} color="text-blue-400" />
          <StatBox title="Más Rápido" value={`${stats.fastest.velocityKmH.toLocaleString()} km/h`} name={stats.fastest.name} color="text-purple-400" />
          <StatBox title="Más Cercano" value={`${(stats.closest.missDistanceKm / 1000000).toFixed(2)} M km`} name={stats.closest.name} color="text-green-400" />
        </div>
      )}

      {/** Grafica de barras */}
      <section className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl mb-10 shadow-2xl">
        <h2 className="text-xl font-semibold mb-6">Comparativa de Tamaño</h2>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="name" hide />
              <YAxis stroke="#64748b" fontSize={12} tickFormatter={(val) => `${val}km`} />
              <Tooltip  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }} itemStyle={{ color: '#60a5fa' }}/>
              <Bar dataKey="diameterKm" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.isHazardous ? '#f87171' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/** Gráfica de Dispersión (Scatter) */}
      <section className="bg-slate-900/40 border border-slate-800 p-6 rounded-[2rem] shadow-2xl">
          <h2 className="text-xl font-bold mb-6 text-purple-400 font-mono uppercase tracking-wider text-sm">Velocidad vs Proximidad</h2>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="99%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" dataKey="missDistanceKm" name="Distancia" unit="km" stroke="#64748b" fontSize={10} tickFormatter={(val) => `${(val / 1000000).toFixed(1)}M`} />
                <YAxis type="number" dataKey="velocityKmH" name="Velocidad" unit="km/h" stroke="#64748b" fontSize={10} tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`} />
                <ZAxis type="number" dataKey="diameterKm" range={[50, 400]} />
                <Tooltip cursor={{ strokeDasharray: '3 3', stroke: '#334155' }} content={<CustomTooltip />} />
                <Scatter name="Asteroides" data={asteroids}>
                  {asteroids.map((entry, index) => (
                    <Cell key={`cell-scatter-${index}`} fill={entry.isHazardous ? '#f87171' : '#3b82f6'} fillOpacity={0.6} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </section>

      {/** Filtros */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-center bg-slate-900 p-4 rounded-xl border border-slate-800">
        <input className="bg-black border border-slate-700 p-2 rounded-lg flex-1 outline-none focus:border-blue-500 transition-colors"
          type="text" placeholder="Filtrar por nombre..." value={filters.filterName} onChange={(e) => filters.setFilterName(e.target.value)}
        />
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input  type="checkbox" className="w-4 h-4 accent-blue-500" checked={filters.onlyHazardous} 
            onChange={(e) => filters.setOnlyHazardous(e.target.checked)} 
          />
          <span className="text-sm font-medium">Solo Peligrosos ⚠️</span>
        </label>
      </div>

      {/** Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {asteroids.map(a => <AsteroidCard key={a.id} asteroid={a} />)}
      </div>
    </div>
  );
}

// Componente interno para los cuadritos de estadísticas
function StatBox({ title, value, name, color }) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl shadow-md">
      <p className="text-xs font-bold uppercase text-slate-500 tracking-widest">{title}</p>
      <p className={`text-2xl font-black my-1 ${color}`}>{value}</p>
      <p className="text-sm text-slate-400 truncate italic">"{name}"</p>
    </div>
  );
}

export default Asteroids;