export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="text-lg font-semibold text-white">TACTISPORT</div>
          <p className="mt-3 text-sm text-slate-400">
            The next generation of football intelligence. Built for coaches, by
            analysts.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Platform</h4>
          <ul className="mt-3 space-y-1 text-sm text-slate-400">
            <li>How It Works</li>
            <li>Solutions</li>
            <li>Pricing</li>
            <li>Insights</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Company</h4>
          <ul className="mt-3 space-y-1 text-sm text-slate-400">
            <li>About Us</li>
            <li>Careers</li>
            <li>Partnerships</li>
            <li>Legal</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-white">Connect</h4>
          <ul className="mt-3 space-y-1 text-sm text-slate-400">
            <li>Twitter</li>
            <li>LinkedIn</li>
            <li>YouTube</li>
            <li>Support Center</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col md:flex-row items-center justify-between gap-3 px-4 py-4 text-[11px] md:text-xs text-slate-500">
          <span>© 2026 Tactisport Global. All rights reserved.</span>
          <div className="flex gap-4">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

