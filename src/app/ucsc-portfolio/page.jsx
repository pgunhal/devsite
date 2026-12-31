import ResearchConsole from '../../components/portfolio/ResearchConsole';
import './console.css';

export const metadata = {
  title: 'Research Console | Pranav Gunhal · UCSC Computational Media',
  description: 'Three interactive research exhibits: human–AI chess collaboration, computing education, and Unreel. Original research artifacts, methods, results, and a CCSC writing sample.',
  alternates: { canonical: '/ucsc-portfolio/' },
};

export default function UCSCPortfolio() {
  return <ResearchConsole />;
}
