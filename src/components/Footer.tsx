import { Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const BehanceIcon = ({ size = 20 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M3 5h4.5a2.5 2.5 0 0 1 0 5H3" />
    <path d="M3 10h5a2.5 2.5 0 0 1 0 5H3" />
    <path d="M3 5v14" />
    <path d="M15 15a3 3 0 1 0 6 0v-2a3 3 0 0 0-6 0v2Z" />
    <path d="M15 13h6" />
    <path d="M16 8h4" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter">
              MG<span className="text-accent">.</span>
            </Link>
            <p className="text-gray-400 text-sm mt-2">
              © {new Date().getFullYear()} Metansh Goyal. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href="https://www.linkedin.com/in/metansh-goyal-4b6012204/?skipRedirect=true" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent hover:text-accent/80 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="https://www.behance.net/b10326fd" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent hover:text-accent/80 transition-colors"
            >
              <BehanceIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
