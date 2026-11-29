const results = [
    {
        name: "Informe-2026.pdf",
        path: "Documentos / Trabajo",
        size: "2,4 MB",
        color: "bg-file-pdf",
    },
    {
        name: "Informe-ventas.xlsx",
        path: "Documentos / Finanzas",
        size: "860 KB",
        color: "bg-file-excel",
    },
    {
        name: "Informe-viaje.docx",
        path: "Descargas",
        size: "140 KB",
        color: "bg-file-word",
    },
];

const sortOptions = [
    { label: "Nombre", active: false },
    { label: "Tamaño", active: true },
    { label: "Fecha", active: false },
];

export default function SearchIllustration() {
    return (
        <div className="flex flex-col gap-3 rounded-panel border-2 border-line bg-surface-alt p-4 md:p-6">
            <div className="flex items-center gap-3 rounded-control border border-line bg-surface p-3">
                <span className="size-5 shrink-0 rounded-full border-2 border-brand" />
                <span className="flex-1 truncate font-medium">informe</span>
                <span className="shrink-0 rounded-control bg-brand/15 px-2 py-1 text-xs font-medium text-ink-muted md:text-sm">
                    Todo el dispositivo
                </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-ink-muted">Ordenar por</span>
                {sortOptions.map(({ label, active }) => (
                    <span
                        key={label}
                        className={`rounded-full border border-line px-3 py-1 text-sm font-medium ${active ? "bg-brand text-on-brand" : "bg-surface"}`}
                    >
                        {label}
                    </span>
                ))}
            </div>
            <ul className="flex flex-col gap-2">
                {results.map(({ name, path, size, color }) => (
                    <li
                        key={name}
                        className="flex items-center gap-3 rounded-control border border-line bg-surface p-3"
                    >
                        <span className={`size-8 shrink-0 rounded-control ${color}`} />
                        <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{name}</p>
                            <p className="truncate text-sm text-ink-muted">{path}</p>
                        </div>
                        <span className="shrink-0 text-sm text-ink-muted">{size}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
