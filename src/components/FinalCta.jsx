import DownloadButton from "./DownloadButton.jsx";

export default function FinalCta() {
    return (
        <section className="bg-band text-on-band">
            <div className="mx-auto flex max-w-4xl flex-col items-center px-gutter py-section text-center md:px-gutter-lg md:py-section-lg">
                <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance md:text-5xl">
                    Pon orden en tus archivos hoy.
                </h2>
                <p className="mt-4 max-w-2xl text-lg md:text-xl">
                    Descarga EzFile y ten todo a la vista en escritorio, tablet y móvil.
                </p>
                <div className="mt-8 flex w-full justify-center md:mt-10">
                    <DownloadButton onBand />
                </div>
            </div>
        </section>
    );
}
