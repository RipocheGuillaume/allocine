import { useForm } from "react-hook-form";

// Types du formulaire
type LoginForm = {
    email: string;
    password: string;
};

export default function Signin() {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        clearErrors,
    } = useForm<LoginForm>({
        mode: "onSubmit",
        reValidateMode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });
    const onSubmit =  (data: LoginForm) => {
        clearErrors("root");
        try {
            if (!data.email.endsWith("truc@toto.fr")) {
                throw new Error("Identifiants invalides");
            }
            alert("Connexion réussie ✔");
        } catch (err: any) {
            setError("root", { message: err?.message || "Une erreur est survenue" });
        }
    };

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-slate-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-slate-900/70 backdrop-blur rounded-2xl shadow-2xl border border-slate-800">
                    <div className="p-6 sm:p-8">
                        <div className="mb-6 text-center">
                            <h1 className="text-2xl font-semibold tracking-tight">Connexion</h1>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            <div>
                                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-300">
                                    Email
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    className="block w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2.5 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-transparent"
                                    placeholder="tu@exemple.com"
                                    {...register("email", {
                                        required: "L'email est requis",
                                        pattern: {
                                            value: /[^\s@]+@[^\s@]+\.[^\s@]+/,
                                            message: "Email invalide",
                                        },
                                    })}
                                />
                                {errors.email && (
                                    <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
                                )}
                            </div>

                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                                        Mot de passe
                                    </label>
                                </div>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={"password"}
                                        autoComplete="current-password"
                                        className="block w-full rounded-xl bg-slate-800 border border-slate-700 px-3 py-2.5 pr-10 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/70 focus:border-transparent"
                                        placeholder="*******"
                                        {...register("password", {
                                            required: "Le mot de passe est requis",
                                            minLength: { value: 6, message: "Au moins 6 caractères" },
                                        })}
                                    />

                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-rose-400">{errors.password.message}</p>
                                )}
                            </div>


                            {errors.root && (
                                <div className="rounded-lg border border-rose-600/30 bg-rose-600/10 px-3 py-2 text-sm text-rose-200">
                                    {errors.root.message}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-900/30 transition hover:bg-indigo-500 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? "Connexion..." : "Se connecter"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
