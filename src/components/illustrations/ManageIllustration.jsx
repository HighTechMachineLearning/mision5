const menuItems = [
    { label: "Renombrar", active: false },
    { label: "Mover a…", active: true },
    { label: "Copiar", active: false },
    { label: "Eliminar", active: false },
];

function FileRow({ name, detail, color, selected = false, children }) {
    return (
        <div
            className={`flex items-start gap-3 rounded-control p-2 md:p-3 ${selected ? "bg-brand/15 dark:bg-brand/25" : ""}`}
        >
            <span className={`size-8 shrink-0 rounded-control ${color}`} />
            <div className="min-w-0 flex-1">
                <div className="flex min-h-8 items-center gap-3">
                    <span className="flex-1 truncate font-medium">{name}</span>
                    <span className="text-sm text-ink-muted">{detail}</span>
                </div>
                {children}
            </div>
        </div>
    );
}

export default function ManageIllustration() {
    return (
        <div className="flex flex-col gap-2 rounded-panel border-2 border-line bg-surface p-4 md:p-6">
            <FileRow name="Proyectos" detail="Carpeta" color="bg-tone-amber" />
            <FileRow
                name="Informe.pdf"
                detail="2,4 MB"
                color="bg-file-pdf"
                selected
            >
                <ul className="mt-2 flex w-48 max-w-full flex-col rounded-control border border-line bg-surface-alt p-1 shadow-menu dark:border-brand/50 dark:shadow-none">
                    {menuItems.map(({ label, active }) => (
                        <li
                            key={label}
                            className={`rounded-control px-3 py-2 text-sm font-medium md:text-base ${active ? "bg-brand text-on-brand" : ""}`}
                        >
                            {label}
                        </li>
                    ))}
                </ul>
            </FileRow>
            <FileRow name="Fotos" detail="Carpeta" color="bg-tone-violet" />
            <FileRow name="Notas.txt" detail="12 KB" color="bg-tone-gray" />
        </div>
    );
}
