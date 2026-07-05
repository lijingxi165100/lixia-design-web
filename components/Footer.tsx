export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-28 w-full px-[2em] py-6 text-sm text-neutral-500">
      <div className="grid min-h-20 gap-5 sm:grid-cols-2 sm:items-start">
        <div className="space-y-3">
          <nav className="flex gap-[2em]" aria-label="Social links">
            <a
              href="https://www.instagram.com/lixia_design/"
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer transition-colors duration-200 ease-out hover:text-neutral-900"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/xia-li-51450513a/"
              target="_blank"
              rel="noreferrer"
              className="cursor-pointer transition-colors duration-200 ease-out hover:text-neutral-900"
            >
              LinkedIn
            </a>
          </nav>
          <p>LIXIA DESIGN © {currentYear}</p>
        </div>
        <a
          href="mailto:lijingxi165100@gmail.com"
          className="cursor-pointer transition-colors duration-200 ease-out hover:text-neutral-900 sm:justify-self-end"
        >
          lijingxi165100@gmail.com
        </a>
      </div>
    </footer>
  );
}
