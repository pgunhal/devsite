import ResearchConsole from '../../components/portfolio/ResearchConsole';
import './console.css';

export const metadata = {
  title: 'Pranav Gunhal: portfolio',
  description: 'When should software step in, and when should the choice stay yours? Three projects in human–AI interaction, digital wellbeing, and computing education.',
  alternates: { canonical: '/ucsc-portfolio/' },
};

export default function UCSCPortfolio() {
  return <ResearchConsole />;
}
