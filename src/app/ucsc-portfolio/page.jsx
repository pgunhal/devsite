import ResearchConsole from '../../components/portfolio/ResearchConsole';
import './console.css';

export const metadata = {
  title: 'Research & Projects | Pranav Gunhal · UCSC Computational Media',
  description: 'Selected research in human–AI collaboration, computing education, and digital wellbeing, with a curriculum coverage explorer, Unreel demonstration, and CCSC writing sample.',
  alternates: { canonical: '/ucsc-portfolio/' },
};

export default function UCSCPortfolio() {
  return <ResearchConsole />;
}
