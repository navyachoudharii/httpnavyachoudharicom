const Footer = () => {
  return (
    <footer className="py-8 px-6 md:px-12 border-t border-border">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm font-bold text-foreground">
          NACHO <span className="text-muted-foreground font-normal">/</span> <span className="font-normal text-muted-foreground">NAVYA</span>
        </p>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Navya Choudhari. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;