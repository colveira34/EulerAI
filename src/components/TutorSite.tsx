import { motion } from "motion/react";
import { Calculator, FunctionSquare, Binary, Sigma } from "lucide-react";

export const Navbar = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0f18]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500 rounded-lg flex items-center justify-center">
            <Sigma className="text-white w-5 h-5" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Euler AI</span>
        </div>
        <div className="flex gap-8">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-400 hover:text-teal-400 transition-colors text-sm font-medium"
          >
            Home
          </button>
          <button
            onClick={() => scrollTo("about")}
            className="text-gray-400 hover:text-teal-400 transition-colors text-sm font-medium"
          >
            Acerca del tutor
          </button>
        </div>
      </div>
    </nav>
  );
};

export const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 max-w-3xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Domina las Matemáticas con <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">Euler AI</span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          Tu tutor experto disponible 24/7 para resolver cualquier desafío matemático, desde álgebra básica hasta cálculo avanzado.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full max-w-2xl bg-[#111827] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative"
      >
        <div className="absolute -top-4 -right-4 w-24 h-24 bg-teal-500/10 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/10 blur-3xl rounded-full"></div>

        <div className="flex items-start gap-4 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/20">
             <Sigma className="text-white w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-semibold text-lg">Euler AI</h3>
            <p className="text-teal-400 text-sm flex items-center gap-1">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
              En línea ahora
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <textarea
                placeholder="Escribí tu consulta de matemática…"
                className="w-full bg-[#0a0f18] border border-white/5 rounded-xl px-4 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 transition-all resize-none h-32"
              />
            </div>
            <button className="w-full md:w-auto self-end bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-all active:scale-95 shadow-lg shadow-teal-500/20 uppercase tracking-wider text-sm">
              Enviar
            </button>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-white/5 flex gap-4 overflow-x-auto no-scrollbar">
          {["Álgebra", "Cálculo", "Estadística", "Trigonometría"].map((tag) => (
            <span key={tag} className="text-xs bg-white/5 text-gray-400 px-3 py-1 rounded-full border border-white/5 whitespace-nowrap">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export const About = () => {
  const features = [
    {
      icon: <Calculator className="w-6 h-6 text-teal-400" />,
      title: "Resolución de Problemas",
      description: "Desde sistemas de ecuaciones lineales hasta integrales complejas y ecuaciones diferenciales."
    },
    {
      icon: <FunctionSquare className="w-6 h-6 text-blue-400" />,
      title: "Todos los Niveles",
      description: "Apoyo para estudiantes de primaria, secundaria y universitarios en todas las ramas matemáticas."
    },
    {
      icon: <Binary className="w-6 h-6 text-purple-400" />,
      title: "Explicación Paso a Paso",
      description: "No solo te da el resultado, te enseña el razonamiento detrás de cada operación matemática."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-[#0d121c]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">Perfil del Tutor: <span className="text-teal-400">Euler AI</span></h2>
            <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
              <p>
                Euler AI es un tutor de Inteligencia Artificial especializado exclusivamente en el campo de las matemáticas. Diseñado para ofrecer claridad y precisión, posee un conocimiento profundo que abarca todos los niveles educativos.
              </p>
              <p>
                Como experto, es capaz de abordar desafíos como la resolución de sistemas de ecuaciones con múltiples incógnitas, demostraciones geométricas, análisis estadístico y modelos matemáticos complejos. Su enfoque pedagógico prioriza la comprensión del estudiante sobre la simple obtención de respuestas.
              </p>
            </div>
          </motion.div>

          <div className="grid gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#111827] border border-white/5 p-6 rounded-2xl hover:border-teal-500/30 transition-all group"
              >
                <div className="mb-4">{feature.icon}</div>
                <h4 className="text-white font-semibold text-xl mb-2 group-hover:text-teal-400 transition-colors">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#0a0f18] text-center">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Sigma className="text-teal-500 w-6 h-6" />
        <span className="text-white font-bold text-xl tracking-tight">Euler AI</span>
      </div>
      <p className="text-gray-500 text-sm">
        © {new Date().getFullYear()} Euler AI. Elevando el aprendizaje matemático con tecnología.
      </p>
    </footer>
  );
};
