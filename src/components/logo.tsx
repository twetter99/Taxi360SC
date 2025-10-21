import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/book" className="flex items-center gap-3 group" prefetch={false}>
      <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
        <div className="relative w-8 h-8 flex items-center justify-center">
           <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 text-primary-foreground"
          >
            <path d="M10 2H4v10h6V2z" />
            <path d="M20 12h-6V2h6v10z" />
            <path d="M20 22h-6v-6h6v6z" />
            <path d="M10 12H4v10h6V12z" />
          </svg>
          <span className="absolute text-xs font-bold text-primary-foreground">360</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-lg font-bold leading-none">
          Taxi360SC
        </span>
        <span className="text-xs text-muted-foreground leading-none">
            La movilidad inteligente
        </span>
      </div>
    </Link>
  );
}
