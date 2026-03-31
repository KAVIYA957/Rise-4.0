const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 py-8 text-center mt-auto">
      <div className="container mx-auto px-4">
        <p className="mb-2">© {currentYear} CareerConnect — Career Intelligence Platform</p>
        <p className="text-sm text-slate-500">Navigate your career with intelligence.</p>
      </div>
    </footer>
  );
};

export default Footer;
