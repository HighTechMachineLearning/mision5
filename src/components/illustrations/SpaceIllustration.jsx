const blocks = [
    {
        name: "Vídeos",
        size: "24 GB",
        style: "col-span-2 row-span-3 bg-tone-violet",
    },
    { name: "Fotos", size: "16 GB", style: "col-span-2 row-span-2 bg-tone-teal" },
    { name: "Apps", size: "4 GB", style: "bg-tone-blue" },
    { name: "Música", size: "4 GB", style: "bg-tone-pink" },
    { name: "Documentos", size: "8 GB", style: "col-span-2 bg-tone-amber" },
    { name: "Descargas", size: "4 GB", style: "bg-tone-green" },
    { name: "Otros", size: "4 GB", style: "bg-tone-gray" },
];

export default function SpaceIllustration() {
    return (
        <div className="flex flex-col gap-3 rounded-panel border-2 border-line bg-surface p-4 md:p-6">
            <div className="flex items-baseline justify-between">
                <span className="font-bold">Almacenamiento</span>
                <span className="text-sm text-ink-muted">64 GB en uso</span>
            </div>
            <div className="grid h-80 grid-cols-4 grid-rows-4 gap-2 md:h-96 md:gap-3">
                {blocks.map(({ name, size, style }) => (
                    <div
                        key={name}
                        className={`flex flex-col justify-between overflow-hidden rounded-control border border-line p-2 text-xs text-on-tone lg:p-3 lg:text-sm ${style}`}
                    >
                        <span className="truncate font-bold">{name}</span>
                        <span>{size}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
