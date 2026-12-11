import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { jwtAuthorizationScheme, refreshAuthRole, resetAuth, setAuthSession } from "@shared";
import { callError } from "@utils";

const credentialsSchema = z.object({
    name: z.string().trim().min(1, "Введите логин").max(100, "Максимум 100 символов"),
    password: z.string().min(1, "Введите пароль").max(256, "Максимум 256 символов"),
});
const sessionSchema = z.object({
    accessToken: z.string().min(1),
    tokenType: z.literal(jwtAuthorizationScheme),
    expiresIn: z.number().int().positive(),
});

type Credentials = z.infer<typeof credentialsSchema>;

const inputClass = "w-full rounded-md border border-input bg-white px-4 py-3 text-paragraph focus-visible:outline-2 focus-visible:outline-ring";

const validateField = (schema: z.ZodString, value: string) => {
    const result = schema.safeParse(value);
    return result.success || result.error.issues[0]?.message || "Проверьте значение";
};

const AdminLogin = () => {
    const navigate = useNavigate();
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Credentials>({
        defaultValues: { name: "", password: "" },
    });
    const submit = handleSubmit(async (values) => {
        try {
            const { data } = await axios.post<unknown>("/api/auth/login", {
                name: values.name.trim(),
                password: values.password,
            });
            const { accessToken, expiresIn } = sessionSchema.parse(data);
            setAuthSession(accessToken, expiresIn);
            await refreshAuthRole();
            navigate("/", { replace: true });
        } catch (error) {
            resetAuth();
            callError(
                axios.isAxiosError(error) && error.response?.status === 401
                    ? "Неверный логин или пароль"
                    : "Не удалось войти. Попробуйте ещё раз.",
            );
        }
    });

    return (
        <main className="grid min-h-[65dvh] place-items-center py-12 text-foreground">
            <form
                className="w-full max-w-[42rem] space-y-6 rounded-lg border border-black/10 bg-white p-8 shadow-sm sm:p-10"
                aria-labelledby="admin-login-title"
                onSubmit={submit}
                noValidate
            >
                <h1 id="admin-login-title" className="text-center text-h2">Вход</h1>
                <div className="space-y-2">
                    <label className="block text-strong" htmlFor="admin-login-name">Логин</label>
                    <input
                        id="admin-login-name"
                        autoComplete="username"
                        className={inputClass}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "admin-login-name-error" : undefined}
                        {...register("name", { validate: value => validateField(credentialsSchema.shape.name, value) })}
                    />
                    {errors.name && <p id="admin-login-name-error" role="alert" className="text-paragraph text-destructive">{errors.name.message}</p>}
                </div>
                <div className="space-y-2">
                    <label className="block text-strong" htmlFor="admin-login-password">Пароль</label>
                    <input
                        id="admin-login-password"
                        type="password"
                        autoComplete="current-password"
                        className={inputClass}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={errors.password ? "admin-login-password-error" : undefined}
                        {...register("password", { validate: value => validateField(credentialsSchema.shape.password, value) })}
                    />
                    {errors.password && <p id="admin-login-password-error" role="alert" className="text-paragraph text-destructive">{errors.password.message}</p>}
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-md bg-primary px-4 py-3 text-strong text-router-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
                >
                    {isSubmitting ? "Входим…" : "Войти"}
                </button>
            </form>
        </main>
    );
};

export default AdminLogin;
