// ============================================
// Sproutly OS: Circuit Mesh Background Component
// ============================================

export const CircuitMeshBackground = () => (
  <div className="fixed inset-0 pointer-events-none -z-10">
    {/* Deep midnight-indigo radial gradient - default dark theme */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.15)_0%,rgba(15,23,42,0.98)_50%,#0f172a_100%)]" />
    
    {/* Circuit Mesh Pattern - SVG */}
    <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="circuit-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          {/* Horizontal lines */}
          <line x1="0" y1="20" x2="100" y2="20" stroke="#6366f1" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#8b5cf6" strokeWidth="0.5" />
          <line x1="0" y1="80" x2="100" y2="80" stroke="#6366f1" strokeWidth="0.5" />
          
          {/* Vertical lines */}
          <line x1="20" y1="0" x2="20" y2="100" stroke="#6366f1" strokeWidth="0.5" />
          <line x1="50" y1="0" x2="50" y2="100" stroke="#8b5cf6" strokeWidth="0.5" />
          <line x1="80" y1="0" x2="80" y2="100" stroke="#6366f1" strokeWidth="0.5" />
          
          {/* Circuit nodes */}
          <circle cx="20" cy="20" r="2" fill="#6366f1" />
          <circle cx="50" cy="50" r="2" fill="#8b5cf6" />
          <circle cx="80" cy="80" r="2" fill="#6366f1" />
          <circle cx="50" cy="20" r="1.5" fill="#6366f1" />
          <circle cx="20" cy="80" r="1.5" fill="#8b5cf6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
    </svg>
    
    {/* Ambient glow effects */}
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
  </div>
);
