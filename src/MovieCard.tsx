
type MovieCardProps = {
    id: number;
    title: string;
    posterUrl: string;
    subtitle: string;
    shop: boolean;
    onShop: (id: number) => void;
};


export default function MovieCard({ id, title, posterUrl, subtitle, shop, onShop }: MovieCardProps) {
    return (

        <div className="w-56 overflow-hidden rounded-md bg-neutral-900 transition-transform hover:-translate-y-1">
            <div className="relative bg-neutral-800">
                <img
                    src={posterUrl}
                    alt={title}
                    className="h-full w-full object-cover"
                />
                <div />
            </div>
            <div className=" inset-x-0 bottom-0 p-3">
                <p className="text-base font-semibold text-white">
                    {title}
                </p>
                <p className="text-sm text-gray-300">{subtitle}</p>
                <button
                    type="button"
                    onClick={() => onShop(id)}
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">
                    {shop ? "retirer" : "Ajouter"}
                </button>
            </div>
        </div>
    );
}