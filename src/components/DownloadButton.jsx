export default function DownloadButton({ onBand = false }) {
    return (
        <a
            href="#"
            className={
                `inline-flex w-full items-center justify-center rounded-sm
                bg-cta px-8 py-4 text-lg font-bold text-on-cta
                transition-opacity hover:opacity-90 sm:w-auto md:px-12 md:py-5 md:text-xl
                ${onBand ? "focus-visible:outline-on-band" : ""}`
            }
        >
            Descargar EzFile
        </a>
    );
}
