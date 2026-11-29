import DownloadButton from "./DownloadButton.jsx";

export default function Hero() {
    return (
        <section className="bg-surface">
            <div className="mx-auto grid max-w-6xl animate-fade-up items-center gap-12 px-gutter py-12 motion-reduce:animate-none md:px-gutter-lg md:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                    <h1 className="font-display text-display font-extrabold tracking-tight text-balance md:text-display-md lg:text-display-lg">
                        Todo lo que guardas, <span className="text-brand">a la vista.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-lead text-ink-muted md:text-lead-lg">
                        Gestor de archivos para escritorio, tablet y móvil. Organiza,
                        encuentra al instante y descubre qué ocupa tu espacio.
                    </p>
                    <div className="mt-8 flex w-full justify-center md:mt-10 lg:justify-start">
                        <DownloadButton />
                    </div>
                    <p className="mt-4 text-sm text-ink-muted">
                        Para escritorio, tablet y móvil
                    </p>
                    <div
                        aria-hidden="true"
                        className="mt-10 flex h-3 w-full max-w-md gap-1 md:mt-12 lg:hidden"
                    >
                        <span className="flex-5 rounded-full bg-tone-violet" />
                        <span className="flex-3 rounded-full bg-tone-teal" />
                        <span className="flex-2 rounded-full bg-tone-amber" />
                        <span className="flex-1 rounded-full bg-tone-pink" />
                    </div>
                </div>
                <div
                    aria-hidden="true"
                    className="hidden h-96 grid-cols-3 grid-rows-3 gap-3 lg:grid"
                >
                    <span className="col-span-2 row-span-2 rounded-control border-2 border-line bg-tone-violet" />
                    <span className="rounded-control border-2 border-line bg-tone-teal" />
                    <span className="rounded-control border-2 border-line bg-tone-amber" />
                    <span className="col-span-2 rounded-control border-2 border-line bg-tone-pink" />
                    <span className="rounded-control border-2 border-line bg-tone-green" />
                </div>
            </div>
        </section>
    );
}
