import MovieCard from "./MovieCard";
import { listMovie } from "./data/listMovie"

type HomeProps = {
    cart: number[];
    setCart: React.Dispatch<React.SetStateAction<number[]>>;
};

function Home({ cart, setCart }: HomeProps) {
    const toggleCart = (id: number) => {
        if (cart.includes(id)) {
            setCart(cart.filter((movieId) => movieId !== id));
        } else {
            setCart([...cart, id]);
        }
    };
    return <>
        <div className="p-6">
            <h1 className="mb-6 text-2xl font-bold">Films</h1>
            <div className="grid gap-6 grid-cols-4">
                {listMovie.map((movie) => (
                    <MovieCard
                        key={movie.title}
                        id={movie.id}
                        title={movie.title}
                        posterUrl={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        subtitle={`${new Date(movie.release_date).getFullYear()}`}
                        shop={cart.includes(movie.id)}
                        onShop={toggleCart}
                    />
                ))}
            </div>
        </div>
    </>;
}

export default Home;