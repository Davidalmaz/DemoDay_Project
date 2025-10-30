import { Database, LineChart, Code, FileSpreadsheet } from 'lucide-react';

function SkillsSection() {
  const skills = [
    {
      icon: <LineChart className="w-8 h-8" />,
      title: 'Visualización de Datos',
      description: 'Creación de dashboards interactivos y visualizaciones impactantes',
      tools: ['Matplotlib', 'Seaborn', 'Plotly', 'Power BI']
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: 'Análisis Estadístico',
      description: 'Modelado predictivo y análisis de datos avanzado',
      tools: ['Python', 'R', 'Scikit-learn', 'Pandas']
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Gestión de Datos',
      description: 'ETL, limpieza y preparación de grandes volúmenes de datos',
      tools: ['SQL', 'PostgreSQL', 'MongoDB', 'Apache Spark']
    },
    {
      icon: <FileSpreadsheet className="w-8 h-8" />,
      title: 'Business Intelligence',
      description: 'Transformación de datos en insights de negocio',
      tools: ['Excel', 'Tableau', 'Google Analytics', 'Looker']
    }
  ];

  return (
    <section id="habilidades" className="bg-gradient-to-b from-slate-800/50 to-slate-900 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-100 mb-4">Habilidades</h2>
          <p className="text-lg text-gray-400">
            Herramientas y tecnologías que manejamos
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-xl hover:border-blue-400/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300"
            >
              <div className="text-blue-400 mb-4">{skill.icon}</div>
              <h3 className="text-xl font-bold text-gray-100 mb-2">{skill.title}</h3>
              <p className="text-gray-400 mb-4 text-sm">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.tools.map((tool, toolIndex) => (
                  <span
                    key={toolIndex}
                    className="text-xs px-2 py-1 bg-blue-500/10 text-blue-300 rounded border border-blue-400/20"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
