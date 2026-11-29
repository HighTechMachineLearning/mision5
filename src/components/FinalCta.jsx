import DownloadButton from "./DownloadButton.jsx";

export default function FinalCta() {
    return (
        <section className="bg-band text-on-band">
            <div className="mx-auto flex max-w-4xl flex-col items-center px-gutter py-section text-center md:px-gutter-lg md:py-section-lg">
                <h2 className="font-display text-heading font-extrabold tracking-tight text-balance md:text-heading-lg">
                    Pon orden en tus archivos hoy.
                </h2>
                <p className="mt-4 max-w-2xl text-lead md:text-lead-lg">
                    Descarga EzFile y ten todo a la vista en escritorio, tablet y móvil.
                </p>
                <div className="mt-8 flex w-full justify-center md:mt-10">
                    <DownloadButton onBand />
                </div>
            </div>
        </section>
    );
}
