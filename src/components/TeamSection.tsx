import { Users } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  linkedin?: string;
  github?: string;
}

function TeamSection() {
  const team: TeamMember[] = [
    {
      id: 1,
      name: 'Nombre del Miembro 1',
      role: 'Data Analyst',
      bio: 'Especialista en análisis de datos y visualización. Apasionado por transformar información en decisiones.',
      imageUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=800',
      linkedin: '#',
      github: '#'
    },
    {
      id: 2,
      name: 'Nombre del Miembro 2',
      role: 'Data Scientist',
      bio: 'Experto en machine learning y modelado predictivo. Especializado en soluciones escalables.',
      imageUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
      linkedin: '#',
      github: '#'
    },
    {
      id: 3,
      name: 'Nombre del Miembro 3',
      role: 'Data Engineer',
      bio: 'Arquitecto de pipelines de datos. Especializado en ETL y optimización de bases de datos.',
      imageUrl: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800',
      linkedin: '#',
      github: '#'
    }
  ];

  return (
    <section id="equipo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Users className="w-8 h-8 text-blue-400" />
        </div>
        <h2 className="text-4xl font-bold text-gray-100 mb-4">Nuestro Equipo</h2>
        <p className="text-lg text-gray-400">
          Tres profesionales comprometidos con la excelencia en análisis de datos
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {team.map((member) => (
          <div
            key={member.id}
            className="bg-gradient-to-br from-slate-800 to-slate-700/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
          >
            <div className="h-72 overflow-hidden bg-gradient-to-br from-blue-500/10 to-slate-600/10">
              <img
                src={member.imageUrl}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-100 mb-1">{member.name}</h3>
              <p className="text-blue-400 text-sm font-semibold mb-3">{member.role}</p>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">{member.bio}</p>

              <div className="flex gap-4">
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    LinkedIn
                  </a>
                )}
                {member.github && (
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TeamSection;
