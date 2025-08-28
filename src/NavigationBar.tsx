import { Link } from "react-router-dom";

type NavigationBarProps = {
    number: number
};

export default function NavigationBar({ number }: NavigationBarProps) {
    return (
        <nav className="bg-neutral-900 text-white shadow">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
                <div className="text-xl font-bold tracking-wide hover:text-indigo-400">
                    Allocine
                </div>
                <Link to="/">
                    <div >Accueil</div>
                </Link>
                <Link to="/Signin">
                    <div>Signin</div>
                </Link>
                <div >Films</div>
                <div >À propos</div>
                <div>Panier ({number})</div>
            </div>

        </nav >)
}

