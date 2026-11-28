const blocks = [
    {
        name: "Vídeos",
        size: "48 GB",
        style: "col-span-2 row-span-2 bg-brand text-on-brand",
    },
    { name: "Fotos", size: "21 GB", style: "col-span-2 bg-brand/30" },
    { name: "Apps", size: "9 GB", style: "bg-brand/20" },
    { name: "Música", size: "6 GB", style: "bg-brand/10" },
    { name: "Documentos", size: "4 GB", style: "col-span-2 bg-brand/20" },
    { name: "Descargas", size: "2 GB", style: "bg-brand/10" },
    { name: "Otros", size: "1 GB", style: "bg-brand/30" },
];

export default function HeroIllustration() {
    return (
        <figure
            aria-hidden="true"
            className="mx-auto mt-12 w-full max-w-5xl px-4 md:mt-16 md:px-8"
        >
            <div className="rounded-t-lg border border-b-0 border-line bg-surface-alt p-3 md:p-4">
                <div className="grid h-64 grid-cols-4 grid-rows-3 gap-2 md:h-80 md:gap-3 lg:h-96">
                    {blocks.map(({ name, size, style }) => (
                        <div
                            key={name}
                            className={`flex flex-col justify-between overflow-hidden rounded-sm border border-line p-2 text-xs md:p-3 md:text-sm ${style}`}
                        >
                            <span className="font-bold">{name}</span>
                            <span>{size}</span>
                        </div>
                    ))}
                </div>
            </div>
        </figure>
    );
}
