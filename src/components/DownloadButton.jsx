export default function DownloadButton({ onBrand = false }) {
    return (
        <a
            href="#"
            className={`inline-flex w-full items-center justify-center rounded-sm px-8 py-4 text-lg font-bold transition-opacity hover:opacity-90 sm:w-auto md:px-12 md:py-5 md:text-xl ${onBrand ? "bg-on-brand text-brand" : "bg-brand text-on-brand"}`}
        >
            Descargar EzFile
        </a>
    );
}
