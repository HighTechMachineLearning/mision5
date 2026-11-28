const blocks = [
    {
        name: "Vídeos",
        size: "24 GB",
        style: "col-span-2 row-span-3 bg-brand text-on-brand",
    },
    { name: "Fotos", size: "16 GB", style: "col-span-2 row-span-2 bg-brand/30" },
    { name: "Apps", size: "4 GB", style: "bg-brand/20" },
    { name: "Música", size: "4 GB", style: "bg-brand/10" },
    { name: "Documentos", size: "8 GB", style: "col-span-2 bg-brand/20" },
    { name: "Descargas", size: "4 GB", style: "bg-brand/10" },
    { name: "Otros", size: "4 GB", style: "bg-brand/30" },
];

export default function SpaceIllustration() {
    return (
        <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4 md:p-6">
            <div className="flex items-baseline justify-between">
                <span className="font-bold">Almacenamiento</span>
                <span className="text-sm text-ink-muted">64 GB en uso</span>
            </div>
            <div className="grid h-72 grid-cols-4 grid-rows-4 gap-2 md:h-96 md:gap-3">
                {blocks.map(({ name, size, style }) => (
                    <div
                        key={name}
                        className={`flex flex-col justify-between overflow-hidden rounded-sm border border-line p-2 text-xs md:p-3 md:text-sm ${style}`}
                    >
                        <span className="truncate font-bold">{name}</span>
                        <span>{size}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
