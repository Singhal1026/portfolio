export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8 px-6 md:px-12 lg:px-24">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-400">
        <p>© {new Date().getFullYear()} Yash Singhal. All rights reserved.</p>
        <p>Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
