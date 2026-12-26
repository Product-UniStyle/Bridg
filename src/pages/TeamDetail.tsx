import { useState } from 'react';
import { useParams } from 'react-router';
import PageLayout from '../components/shared/PageLayout';
import LiquidSelect from '../components/shared/LiquidSelect';
import { useLeadForm } from '../lib/useLeadForm';

const teamData: Record<string, {
  name: string;
  color: string;
  bio: string;
  hobbies: string;
  socials: Array<{ type: 'linkedin' | 'x'; url: string }>;
}> = {
  kabir: {
    name: 'KABIR',
    color: '#505050',
    bio: `Kabir is an undergraduate student at the University of Birmingham Dubai with a strong passion for Investment Banking, Venture Capital, entrepreneurship and building projects from scratch. He is deeply interested in creating impactful platforms and ecosystems that empower students and young entrepreneurs to take risks earlier and build meaningful ventures. Through his exposure to startups, business ecosystems and real world projects, he aims to bridge innovation, technology and community driven impact into scalable long term ventures that create lasting value.`,
    hobbies: `Outside of work and academics, Kabir is deeply passionate about birds, cats and caring for animals. He enjoys watching and deep diving into Formula 1, and as a fun fact, greatly admires the way Harvey Specter carries himself in the tv show Suits.`,
    socials: [{ type: 'linkedin', url: '#' }, { type: 'x', url: '#' }],
  },
  abrar: {
    name: 'ABRAR',
    color: '#784840',
    bio: `Abrar is a seasoned entrepreneur with close to 15 years of experience of building startups from scratch and 10+ years of experience as a founder. He has been instrumental and was part of the inception teams which designed the initial Ad-Tech ecosystem via Komli Media and later the TV analog industry which transformed into digitalised TV Guide in India. As a founder he also launched India's Premier Location Based Discount Search Engine Squeakee and was instrumental in on-boarding and digitalising thousands of local merchants via its proprietary SaaS based platform which was later acquired by ShopClues. Currently he is living the life that he feels happy about and building an ecosystem around the same.`,
    hobbies: `Abrar has a deep passion for watches and enjoys collecting everything from retro and mechanical pieces to timeless classics. He is also passionate about vintage cars and values spending meaningful and quality time with his family above everything else.`,
    socials: [{ type: 'x', url: '#' }, { type: 'linkedin', url: '#' }],
  },
  kalpesh: {
    name: 'Kalpesh',
    color: '#780048',
    bio: `Kalpesh is a talented UI/UX designer with a keen eye for detail and a passion for creating intuitive digital experiences. He brings a user-centered approach to every project, ensuring that designs are both aesthetically pleasing and functionally effective. His expertise spans across web and mobile platforms.`,
    hobbies: `Kalpesh loves exploring new design trends and tools. He enjoys sketching, photography, and finding inspiration in everyday objects and architecture.`,
    socials: [{ type: 'linkedin', url: '#' }, { type: 'x', url: '#' }],
  },
  rehana: {
    name: 'Rehana',
    color: '#707070',
    bio: `Rehana is a meticulous data professional who ensures the accuracy and integrity of information across all operations. With her analytical mindset and attention to detail, she plays a crucial role in supporting informed decision-making throughout the organization.`,
    hobbies: `Rehana enjoys reading, solving puzzles, and exploring new cuisines. She finds joy in organizing community events and spending time with her close-knit circle of friends.`,
    socials: [{ type: 'linkedin', url: '#' }, { type: 'x', url: '#' }],
  },
};

export default function TeamDetail() {
  const { slug } = useParams<{ slug: string }>();
  const member = teamData[slug || ''] || teamData['kabir'];
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [sent, setSent] = useState(false);
  const { sending, error, sendLead } = useLeadForm();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (key: string) => String(data.get(key) ?? '');
    setSent(await sendLead({
      form: 'Team member',
      name: text('name'),
      email: text('email'),
      phone: text('phone'),
      country,
      regarding: member.name,
      message: text('message'),
      details: { City: city },
    }));
  };

  return (
    <PageLayout>
      <div className="pt-20 md:pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 lg:gap-x-32 gap-y-10 lg:items-center mb-10">
          {/* Row 1, Col 1 - Name/Bio */}
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4 -mt-6 md:-mt-10" style={{ color: '#00A868' }}>
              {member.name}
            </h1>

            <p className="text-[24px] leading-relaxed mb-8" style={{ color: '#1A1A1A' }}>
              {member.bio}
            </p>

            <div className="flex items-center gap-4">
              {member.socials.map((social) => (
                <a key={social.type} href={social.url} className="w-10 h-10 rounded-full border border-[#1A1A1A] flex items-center justify-center hover:bg-[#1A1A1A] hover:text-white transition-colors">
                  {social.type === 'linkedin' ? (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ) : (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Row 1, Col 2 - Photo */}
          <div
            className="w-full max-w-[460px] mx-auto aspect-square rounded-lg bg-cover bg-center"
            style={{ backgroundColor: member.color, backgroundImage: 'url(/assets/836.jpg)' }}
          />
        </div>

        {/* Divider */}
        <div className="border-t-2 border-[#BBBBBB]" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 lg:gap-x-32 gap-y-10">
          {/* Row 2, Col 1 - Personal Hobbies */}
          <div className="pt-12">
            <h3 className="text-3xl font-bold uppercase tracking-wider mb-10">PERSONAL HOBBIES!</h3>
            <p className="text-[24px] leading-relaxed" style={{ color: '#1A1A1A' }}>
              {member.hobbies}
            </p>
          </div>

          {/* Row 2, Col 2 - Connect Form */}
          <div className="rounded-lg px-2 py-8 md:p-8 mt-12">
            <h3 className="block w-fit mx-auto text-2xl font-bold uppercase tracking-wider mb-8 border-b-2 border-[#1A1A1A] pb-1">
              CONNECT WITH {member.name}!
            </h3>
            {sent ? (
              <p role="status" className="text-center text-lg" style={{ color: '#00A868' }}>
                Thank you! We have received your details and will get back to you shortly.
              </p>
            ) : (
            <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
              <input type="text" name="name" placeholder="Full Name" required className="form-input-underline" />
              <input type="email" name="email" placeholder="Email" required className="form-input-underline" />
              <input type="tel" name="phone" placeholder="Phone Number" className="form-input-underline" />
              <LiquidSelect
                placeholder="Country"
                value={country}
                onChange={setCountry}
                options={[
                  { value: 'india', label: 'India' },
                  { value: 'usa', label: 'USA' },
                  { value: 'uk', label: 'UK' },
                  { value: 'uae', label: 'UAE' },
                  { value: 'canada', label: 'Canada' },
                  { value: 'australia', label: 'Australia' },
                  { value: 'germany', label: 'Germany' },
                  { value: 'singapore', label: 'Singapore' },
                ]}
              />
              <LiquidSelect
                placeholder="City"
                value={city}
                onChange={setCity}
                options={[
                  { value: 'mumbai', label: 'Mumbai' },
                  { value: 'bangalore', label: 'Bangalore' },
                  { value: 'delhi', label: 'Delhi' },
                  { value: 'panjim', label: 'Panjim' },
                  { value: 'dubai', label: 'Dubai' },
                  { value: 'london', label: 'London' },
                  { value: 'new-york', label: 'New York' },
                  { value: 'singapore', label: 'Singapore' },
                ]}
              />
              <input type="text" name="message" placeholder="A Brief Message" className="form-input-underline" />
            </div>
            {error && <p role="alert" className="text-center text-red-500 text-sm mt-6">{error}</p>}
            <div className="flex justify-center pt-10">
              <button type="submit" disabled={sending} className="yellow-btn disabled:opacity-60">{sending ? 'Sending...' : 'Submit'}</button>
            </div>
            </form>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
