function Card({ children, hoverColor = "blue" }) {
  
  // Variantes de color para el hover
  const hoverStyles = {
    blue: "hover:border-blue-500/50 hover:shadow-blue-500/10",
    emerald: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
    purple: "hover:border-purple-500/50 hover:shadow-purple-500/10"
  };

  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg transition-all duration-300 hover:-translate-y-1
      ${hoverStyles[hoverColor]} 
    `}>
      {children}
    </div>
  );
}
export default Card;