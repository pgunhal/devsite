import ResearchConsole from '../../components/portfolio/ResearchConsole';
import './console.css';

export const metadata = {
  title: 'Pranav Gunhal: portfolio',
  description: 'Who makes the decision? Intervene, collaborate, and recommend: three projects about shared responsibilities between software and people.',
  alternates: { canonical: '/ucsc-portfolio/' },
};

export default function UCSCPortfolio() {
  return <ResearchConsole />;
}
