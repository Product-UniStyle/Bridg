import { Link } from 'react-router';
import PageLayout from '../components/shared/PageLayout';

const teamMembers = [
  { slug: 'kabir', name: 'KABIR', color: '#505050', desc: 'Kabir is an enthusiastic entrepreneur at the start of his journey, building and exploring new ideas.' },
  { slug: 'abrar', name: 'ABRAR', color: '#784840', desc: 'Abrar is an entrepreneur with 10+ years as a founder and 15+ years of experience building startups from scratch.' },
  { slug: 'kalpesh', name: 'Kalpesh', color: '#780048', desc: 'Kalpesh is a UI/UX designer focused on creating clean, intuitive, and user friendly digital experiences.' },
  { slug: 'rehana', name: 'Rehana', color: '#707070', desc: 'Rehana collects, organizes, and manages data to ensure accuracy and support informed decision making.' },
];

const advisors = [
  { name: 'ADVISOR ONE', color: '#505050', desc: 'Placeholder advisor bio. Add real advisor details here.' },
  { name: 'ADVISOR TWO', color: '#784840', desc: 'Placeholder advisor bio. Add real advisor details here.' },
  { name: 'ADVISOR THREE', color: '#780048', desc: 'Placeholder advisor bio. Add real advisor details here.' },
  { name: 'ADVISOR FOUR', color: '#707070', desc: 'Placeholder advisor bio. Add real advisor details here.' },
];

/* Computer: text sits on the picture. Phone and tablet: text sits below it, so it stays readable. */
function PersonCard({ name, color, desc }: { name: string; color: string; desc: string }) {
  return (
    <div className="relative flex flex-col lg:aspect-[1/1.1] lg:justify-end lg:p-8">
      <div
        className="aspect-[1/1.1] rounded-2xl bg-cover bg-center lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none"
        style={{ backgroundColor: color, backgroundImage: 'url(/assets/836.jpg)' }}
      />
      <div className="hidden lg:block absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      <h3 className="relative mt-5 lg:mt-0 text-3xl lg:text-5xl font-bold text-[#00A868] uppercase tracking-wide">
        {name}
      </h3>
      <p className="relative mt-2 lg:mt-4 text-lg lg:text-xl text-[#1A1A1A] lg:text-[#00A868] leading-relaxed lg:max-w-[380px]">
        {desc}
      </p>
    </div>
  );
}

export default function Team() {
  return (
    <PageLayout>
      <div className="pt-8 md:pt-10 pb-16 px-6 md:px-10">
        <div className="text-center mb-8 md:mb-10">
          <h1 className="relative inline-block text-3xl md:text-4xl font-light tracking-wider">
            CORE TEAM
            <svg className="absolute -bottom-2 left-0 w-full" style={{ height: '6px' }} viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
              <path d="M2 4 Q30 2 60 4 Q90 6 120 3 Q150 1 180 4 Q190 5 198 4" stroke="#00A868" strokeWidth="5" strokeLinecap="round" fill="none" />
            </svg>
          </h1>
        </div>
        {/* Team Cards Grid */}
        <div className="flex flex-wrap justify-center gap-y-16 md:gap-y-24 gap-x-20 md:gap-x-36 lg:gap-x-48">
          {teamMembers.map((member) => (
            <Link
              to={`/team/${member.slug}`}
              key={member.slug}
              className="group block w-full md:w-[calc(50%-3rem)] max-w-[520px] rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              <PersonCard name={member.name} color={member.color} desc={member.desc} />
            </Link>
          ))}
        </div>

        <hr className="border-t-2 border-[#BBBBBB] mt-16 md:mt-20 mb-8 md:mb-10" />

        <div className="text-center mb-8 md:mb-10">
          <h1 className="relative inline-block text-3xl md:text-4xl font-light tracking-wider">
            OUR ADVISOR
            <svg className="absolute -bottom-2 left-0 w-full" style={{ height: '6px' }} viewBox="0 0 200 8" fill="none" preserveAspectRatio="none">
              <path d="M2 4 Q30 2 60 4 Q90 6 120 3 Q150 1 180 4 Q190 5 198 4" stroke="#00A868" strokeWidth="5" strokeLinecap="round" fill="none" />
            </svg>
          </h1>
        </div>
        {/* Advisor Cards Grid */}
        <div className="flex flex-wrap justify-center gap-y-16 md:gap-y-24 gap-x-20 md:gap-x-36 lg:gap-x-48">
          {advisors.map((advisor) => (
            <div
              key={advisor.name}
              className="block w-full md:w-[calc(50%-3rem)] max-w-[520px] rounded-2xl overflow-hidden"
            >
              <PersonCard name={advisor.name} color={advisor.color} desc={advisor.desc} />
            </div>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
