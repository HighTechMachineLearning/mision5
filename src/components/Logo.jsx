export default function Logo() {
    return (
        <a
            href="#"
            className="flex items-center gap-2 font-display text-xl font-bold text-ink"
        >
            <span
                aria-hidden="true"
                className="grid size-6 grid-cols-2 grid-rows-2 gap-0.5"
            >
                <span className="row-span-2 rounded-xs bg-tone-violet" />
                <span className="rounded-xs bg-tone-teal" />
                <span className="rounded-xs bg-tone-amber" />
            </span>
            EzFile
        </a>
    );
}
