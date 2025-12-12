const Footer = () => {
  return (
    <footer className="py-8 px-4 border-t border-border">
      <div className="container-custom flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Navya Choudhari. All rights reserved.
        </p>
        <p className="text-sm text-muted-foreground">
          Growth Marketer & Chaos Enthusiast
        </p>
      </div>
    </footer>
  );
};

export default Footer;