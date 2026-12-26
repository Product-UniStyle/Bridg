import { Link } from 'react-router';
import PageLayout from '../components/shared/PageLayout';

const companies = [
  { slug: 'studom', name: 'BIZNest', homepageScreenshot: '/assets/biznest-homepage.jpg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  { slug: 'studom', name: 'WoNo', homepageScreenshot: '/assets/wono-homepage.jpg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  { slug: 'unistyle', name: 'UNISTYLE', homepageScreenshot: '/assets/unistyle-homepage.jpg', desc: 'UniStyle creates premium university merchandise and school uniforms. Specialising in custom uniforms, apparel and merchandise, the company delivers high quality products for schools and universities.' },
  { slug: 'studom', name: 'STUDOM', homepageScreenshot: '/assets/studom-homepage.jpg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  // { slug: 'daily-daily', name: 'DAILY DAILY', color: '#505050', image: '/assets/Daily%20Daily.jpeg', desc: 'Daily Daily delivers daily essentials through simple subscriptions. The platform provides scheduled doorstep delivery of groceries, household essentials, and everyday products through flexible subscription plans.' },
  { slug: 'allperspectives', name: 'ALLPERSPECTIVES', color: '#707070', image: '/assets/Studom.jpeg', desc: 'Allperspectives explores the different perspectives people experience in everyday relationships.' },
  { slug: 'studom', name: 'BUBU', homepageScreenshot: '/assets/bubu-homepage.jpg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  { slug: 'studom', name: 'REAL ESTATE', color: '#784840', image: '/assets/Studom.jpeg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  { slug: 'studom', name: 'CAR', color: '#784840', image: '/assets/Studom.jpeg', desc: 'Studom helps students discover and choose the right universities and schools. The platform brings together institution information, tuition fees, rankings, admissions, and direct applications in one place.' },
  // { slug: 'flagit', name: 'FLAGIT', color: '#784840', image: '/assets/Studom.jpeg', desc: 'Flagit lets people report road and traffic violations in a simple, responsible way.' },
  // { slug: 'datamatic', name: 'DATAMATIC', color: '#780048', image: '/assets/Studom.jpeg', desc: 'Datamatic helps businesses discover and access structured company information in one place.' },
  { slug: 'stintern', name: 'STINTERN', color: '#780048', image: '/assets/Studom.jpeg', desc: 'Stintern helps students discover and apply for internships in one place.' },
];

export default function Companies() {
  return (
    <PageLayout noFooterGap>
      <div>
        {/* View Toggle */}
        <div className="flex gap-8 mb-16 pt-8 pb-0 px-6 md:px-10">
          <span className="text-sm font-medium uppercase tracking-wider relative">
            GRID VIEW
            <svg className="absolute -bottom-1 left-0 w-full" style={{ height: '4px' }} viewBox="0 0 60 4" fill="none" preserveAspectRatio="none">
              <path d="M1 2 Q10 1 20 2 Q30 3 40 2 Q50 1 59 2" stroke="#00A868" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </span>
          <Link to="/companies-list" className="text-sm font-medium uppercase tracking-wider text-[#666] hover:text-[#1A1A1A] transition-colors">
            LIST VIEW
          </Link>
        </div>

        {/* Company Banners */}
        <div className="flex flex-col gap-10">
          {companies.map((company) => (
            <Link
              to={`/company/${company.slug}`}
              key={company.name}
              className="group block"
            >
              {company.homepageScreenshot ? (
                <div className="transition-transform duration-300 group-hover:-translate-y-1">
                  <h3 className="mb-3 text-xl font-bold text-[#1A1A1A] tracking-wide md:sr-only">
                    {company.name}
                  </h3>
                  <img
                    src={company.homepageScreenshot}
                    alt=""
                    width={1521}
                    height={695}
                    className="block w-full h-auto"
                  />
                </div>
              ) : (
                <div
                  className="w-full h-[420px] md:h-[560px] flex items-start p-6 md:p-10 relative overflow-hidden transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ backgroundColor: company.color }}
                >
                  <img
                    src={company.image}
                    alt={company.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <h3 className="relative z-10 text-2xl min-[375px]:text-3xl md:text-5xl font-bold text-[#1A1A1A] uppercase tracking-wide">
                    {company.name}
                  </h3>
                </div>
              )}

              {/* Meta row: description | divider | status, with a rule below */}
              <div className="grid grid-cols-1 md:grid-cols-[4fr_auto_1fr] gap-4 md:gap-10 mt-10 pt-2 pb-8 border-b-2 border-[#BBBBBB]">
                <div>
                  <p className="text-base md:text-lg font-bold uppercase tracking-wider mb-2" style={{ color: '#00A868' }}>
                    Company Description:
                  </p>
                  <p className="text-base md:text-lg leading-relaxed" style={{ color: '#1A1A1A' }}>
                    {company.desc}
                  </p>
                </div>
                <div className="hidden md:block w-0.5 bg-[#BBBBBB]" />
                <div className="flex flex-col md:items-center md:text-center h-full">
                  <p className="text-base md:text-lg font-bold uppercase tracking-wider mb-2" style={{ color: '#00A868' }}>
                    Company Status:
                  </p>
                  <div className="flex-1 flex items-center pb-4">
                    <p className="text-base md:text-lg" style={{ color: '#1A1A1A' }}>
                      Work in progress
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
