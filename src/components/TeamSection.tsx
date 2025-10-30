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
      name: 'David B. Almandoz',
      role: 'Analytics Engineer',
      bio: 'Arquitecto de pipelines y modelos de datos escalables para el análisis y la automatización.',
      imageUrl: '/team/member1.jpg',
      linkedin: 'https://www.linkedin.com/in/davidalmandoz',
      github: 'https://github.com/Davidalmaz'
    },
    {
      id: 2,
      name: 'Micaela Sanz',
      role: 'Business Analyst',
      bio: 'Experta en decisiones estratégicas y optimización de procesos basadas en datos.',
      imageUrl: '/team/member2.jpg',
      linkedin: 'https://www.linkedin.com/in/micaela-sans/',
      github: '#'
    },
    {
      id: 3,
      name: 'Dario La Grutta',
      role: 'Data Analyst',
      bio: 'Especialista en análisis e interpretación de datos para generar insights accionables.',
      imageUrl: '/team/member3.jpg',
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

      <div className="grid md:grid-cols-3 gap-10">
        {team.map((member) => (
          <div key={member.id} className="flex flex-col items-center text-center">
            <img
              src={member.imageUrl}
              alt={member.name}
              className="w-32 h-32 rounded-full object-cover ring-2 ring-slate-700/60 shadow-lg shadow-blue-500/10"
            />
            <h3 className="mt-5 text-xl font-bold text-gray-100">{member.name}</h3>
            <p className="text-blue-400 text-sm font-semibold">{member.role}</p>
            <p className="mt-3 text-gray-300 text-sm leading-relaxed max-w-sm">{member.bio}</p>
            <div className="mt-4 flex gap-4">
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
        ))}
      </div>
    </section>
  );
}

export default TeamSection;
