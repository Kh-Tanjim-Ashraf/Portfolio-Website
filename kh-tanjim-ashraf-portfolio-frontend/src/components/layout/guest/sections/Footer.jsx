export default function Footer() {
  return (
    <footer className="min-h-10 bg-red-500/10 ">
      {/* Footer Wrapper */}
      <div className="footer-wrapper mx-auto w-full max-w-7xl">
        <div className="bg-red-500/50 grow mx-auto flex flex-col">
          {/* Brand Logo */}
          <a
            href="/"
            className="navbar-brand bg-red-500/40 text-center"
            aria-label="Homepage"
          >
            BrandLogo
          </a>
          {/* Footer Links */}
          <ul className="flex gap-14 justify-center">
            <li>Home</li>
            <li>Project</li>
            <li>Blog</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
          {/* Social Links */}
          <div className="bg-red-500/60 mx-auto">
            <ul className="flex gap-14 justify-center">
              <li>Facebook</li>
              <li>LinkedIn</li>
              <li>HashNode</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
