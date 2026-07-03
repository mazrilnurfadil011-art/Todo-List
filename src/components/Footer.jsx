import logo from "../assets/ipit-logo.png";

function Footer() {
  return (
    <footer className="mt-10 flex flex-col items-center gap-2 border-t border-hairline pt-6">
      <p className="text-[11px] uppercase tracking-[0.15em] text-slate-light">
        Bekerja sama dengan
      </p>
      <img src={logo} alt="IPIT Company - Global Solutions" className="h-7 w-auto opacity-90" />
    </footer>
  );
}

export default Footer;
