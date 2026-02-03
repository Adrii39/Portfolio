import React from 'react';
import Tag from './components/Tag2';
import './index.css';

function App() {
  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900 bg-slate-50">
      
      {/* CAPAS DE FONDO */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-5%] left-[-5%] w-[35%] h-[35%] rounded-full bg-blue-100/40 blur-[100px]" />
        <div className="absolute bottom-[5%] right-[-5%] w-[25%] h-[25%] rounded-full bg-slate-200/50 blur-[80px]" />
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12 lg:py-20 font-sans text-slate-900">
        
        {/* CABECERA */}
        <section className="reveal mb-16 md:mb-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div className="max-w-3xl">
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter font-display leading-tight mb-4 text-slate-900">
                ADRIÁN<span className="text-blue-600"> CATALÁN</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 font-light max-w-xl">
                Desarrollador <span className="font-bold text-slate-900">Full Stack</span>. 
                Arquitectura de software y análisis de datos.
              </p>
            </div>
            <div className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-200">
                Feria de Empleo 2026
            </div>
          </div>
        </section>

        {/* BENTO GRID PROYECTOS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
          
          <section className="reveal md:col-span-8 project-card bg-slate-900 text-white border-none group shadow-2xl overflow-hidden relative min-h-[350px] flex flex-col justify-between">
            <div className="relative z-10">
              <div className="flex flex-wrap gap-2 mb-6">
                <Tag text="Java 21" color="bg-white/10" />
                <Tag text="Spring Boot" color="bg-white/10" />
              </div>
              <h3 className="text-4xl md:text-5xl font-bold font-display mb-4 group-hover:text-blue-400 transition-colors tracking-tight">
                CRM Gestión Empresarial
              </h3>
              <p className="text-slate-400 text-lg leading-relaxed max-w-lg">
                Sistema de gestión con API REST y persistencia de datos para entornos corporativos.
              </p>
            </div>
            <div className="mt-8 relative z-10">
              <a href="https://github.com/Adrii39/CRM-Gestion-Empresarial" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition-all">
                Ver Repositorio
              </a>
            </div>
            <div className="absolute -right-10 -bottom-10 text-[10rem] font-black text-white/5 select-none font-display">CRM</div>
          </section>

          <section className="reveal md:col-span-4 project-card glass-effect shadow-lg flex flex-col justify-between bg-white/70 backdrop-blur-md border border-slate-100">
            <div>
              <h4 className="text-2xl font-bold font-display mb-4 uppercase text-slate-900">Unity Engine</h4>
              <p className="text-slate-500 font-light leading-relaxed mb-6">
                Interacciones 3D y mecánicas multiplataforma desarrolladas en C#.
              </p>
              <div className="flex flex-wrap gap-2">
                <Tag text="C#" color="bg-purple-100 !text-purple-600" />
                <Tag text="3D" color="bg-slate-100 !text-slate-600" />
              </div>
            </div>
          </section>
        </div>

        {/* SECCIÓN INFERIOR: CV + SKILLS + STATUS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* TARJETA CV */}
          <div className="project-card bg-blue-600 text-white flex flex-col items-center justify-center p-8 text-center shadow-xl shadow-blue-100">
            <h4 className="text-lg font-bold mb-4 font-display uppercase tracking-widest opacity-90">Currículum</h4>
            <a 
              href="/CV_Adrian.pdf" 
              download="CV_Adrian_DAM.pdf"
              className="bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-md"
            >
              Descargar PDF
            </a>
          </div>

          {/* TARJETA SOFT SKILLS */}
          <div className="project-card bg-white border border-slate-100 p-8 flex flex-col justify-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 font-display">Competencias</h4>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg border border-slate-100">Resolución de problemas</span>
              <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg border border-slate-100">Trabajo en equipo</span>
              <span className="px-3 py-1 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg border border-slate-100">Pensamiento analítico</span>
            </div>
          </div>

          {/* TARJETA DISPONIBILIDAD (Sustituye Especialidad) */}
          <div className="project-card bg-white border border-slate-100 p-8 flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 font-display">Estado Actual</h4>
              <p className="text-2xl font-black text-slate-900 tracking-tighter">Buscando Prácticas</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-emerald-600 font-bold text-xs uppercase tracking-tight">Disponible 2026</span>
              </div>
            </div>
            {/* Círculo decorativo sutil */}
            <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-emerald-50 rounded-full" />
          </div>

        </div>

        {/* STACK TÉCNICO */}
        <section className="reveal project-card glass-effect mb-6 bg-white/70 backdrop-blur-md border border-slate-100">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { name: 'Java', type: 'Backend' },
              { name: 'Power BI', type: 'Análisis' },
              { name: 'Pandas', type: 'Data Science' },
              { name: 'MySQL', type: 'Database' },
              { name: 'C# / Unity', type: 'Software' },
              { name: 'React', type: 'Frontend' }
            ].map((item) => (
              <div key={item.name} className="p-4 rounded-3xl bg-white border border-slate-100 text-center shadow-sm hover:border-blue-200 transition-colors">
                <p className="font-bold text-slate-900 text-sm">{item.name}</p>
                <p className="text-blue-500 text-[9px] font-bold uppercase mt-1 tracking-tighter">{item.type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACTO / GITHUB */}
        <section className="reveal">
          <a href="https://github.com/Adrii39" target="_blank" rel="noreferrer" className="w-full bg-slate-900 text-white p-10 rounded-[2.5rem] flex flex-col items-center justify-center transition-all shadow-xl hover:bg-slate-800">
            <span className="text-xs font-bold uppercase tracking-[0.4em] mb-2 opacity-50 font-display text-center">Explora mi código</span>
            <span className="text-2xl md:text-3xl font-black tracking-tighter font-display text-center">GITHUB.COM/ADRII39</span>
          </a>
        </section>

        <footer className="text-center text-slate-400 font-medium text-xs py-8 border-t border-slate-100">
           ADRIÁN • MADRID 2026
        </footer>
      </main>
    </div>
  );
}

export default App;