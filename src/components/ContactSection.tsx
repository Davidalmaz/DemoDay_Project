import { Mail, Linkedin, Github } from 'lucide-react';

function ContactSection() {
  return (
    <section id="contacto" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-gradient-to-r from-blue-600/20 to-slate-700/20 border border-blue-500/30 rounded-2xl p-12 text-center">
        <h2 className="text-4xl font-bold text-gray-100 mb-4">¿Interesado en colaborar?</h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Contáctanos para conocer más sobre nuestro proyecto y cómo podemos ayudarte
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          <a
            href="mailto:tu-email@ejemplo.com"
            className="flex items-center gap-2 bg-blue-500/20 text-blue-300 px-6 py-3 rounded-lg font-semibold border border-blue-400/50 hover:bg-blue-500/30 transition-all"
          >
            <Mail className="w-5 h-5" />
            Enviar Email
          </a>

          <a
            href="https://linkedin.com/in/tu-perfil"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-700/50 text-gray-300 px-6 py-3 rounded-lg font-semibold border border-slate-600/50 hover:bg-slate-700/80 transition-all"
          >
            <Linkedin className="w-5 h-5" />
            LinkedIn
          </a>

          <a
            href="https://github.com/tu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-slate-700/50 text-gray-300 px-6 py-3 rounded-lg font-semibold border border-slate-600/50 hover:bg-slate-700/80 transition-all"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
