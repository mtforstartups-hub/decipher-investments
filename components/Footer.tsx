import Link from 'next/link';
import Image from 'next/image';
import { buttonVariants } from './ui/Button';
import { CopyrightYear } from './CopyrightYear';

export function Footer() {
  return (
    <footer className="bg-white border-t border-border pt-16 pb-12 mt-auto">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 mb-16">
          <div className="space-y-4">
            <Link
              href="/"
              className="block text-2xl font-display font-bold tracking-tight text-navy"
            >
              <Image
                src="/assets/logo-one.svg"
                alt="Decipher Investments"
                width={180}
                height={56}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-medium text-muted tracking-wide uppercase">
              Capital. Opportunity. Growth.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <Link href="/contact" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Join as Investor
            </Link>
            <Link href="/contact" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
              Join as Founder
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <nav className="flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-medium text-muted">
            <Link href="/investors" className="hover:text-navy transition-colors">
              For Investors
            </Link>
            <Link href="/startups" className="hover:text-navy transition-colors">
              For Startups
            </Link>
            <Link href="/about" className="hover:text-navy transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-navy transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-navy transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-navy transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-navy transition-colors">
              Cookie Policy
            </Link>
          </nav>
          <p className="text-sm font-medium text-muted">
            © <CopyrightYear /> Decipher
          </p>
        </div>
      </div>
    </footer>
  );
}
