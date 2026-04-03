import { Github, Linkedin, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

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
            <a href="#" className="text-accent hover:text-accent/80 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-accent hover:text-accent/80 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-accent hover:text-accent/80 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="#" className="text-accent hover:text-accent/80 transition-colors">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
