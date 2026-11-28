import DownloadButton from "./DownloadButton.jsx";

export default function Hero() {
    return (
        <section className="bg-surface">
            <div className="animate-fade-up motion-reduce:animate-none mx-auto flex max-w-4xl flex-col items-center px-4 py-12 text-center md:px-8 md:py-20 lg:py-24">
                <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance md:text-6xl lg:text-7xl">
                    Todo lo que guardas, a la vista.
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-ink-muted md:text-xl">
                    Gestor de archivos para escritorio, tablet y móvil. Organiza,
                    encuentra al instante y descubre qué ocupa espacio.
                </p>
                <div className="mt-8 flex w-full justify-center md:mt-10">
                    <DownloadButton />
                </div>
                <p className="mt-4 text-sm text-ink-muted">
                    Para escritorio, tablet y móvil
                </p>
            </div>
        </section>
    );
}
