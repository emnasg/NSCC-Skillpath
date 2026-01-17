import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "../../../utils/validators.js";
import { Button } from "../../../components/ui/button.jsx";
import { Input } from "../../../components/ui/input.jsx";
import { Label } from "../../../components/ui/label.jsx";
import { useLogin } from "../hooks.js";
import { Loader2 } from "lucide-react";
import logo from "../../../assets/logo.svg";

export const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const { mutate: login, isPending } = useLogin();

  const onSubmit = (data) => {
    login(data);
  };

  return (
    <div className="w-full max-w-md">
      <header className="flex flex-col gap-[16px] items-start">
        <img src={logo} alt="NSCC SkillPath" className="h-[24px]" />
        <h1 className="text-[40px] font-black tracking-[-1px] leading-[1.18] text-black">
          Sign In
        </h1>
      </header>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-[24px] mt-[48px]"
      >
        <div className="space-y-[8px]">
          <Label
            htmlFor="username"
            className="text-[16px] font-medium text-black block"
          >
            Email
          </Label>
          <Input
            id="username"
            type="text"
            placeholder=""
            {...register("username")}
            disabled={isPending}
            className="w-full h-[40px] rounded-[8px]"
          />
          {errors.username && (
            <p className="text-sm text-red-500">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-[8px]">
          <Label
            htmlFor="password"
            className="text-[16px] font-medium text-black block"
          >
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder=""
            {...register("password")}
            disabled={isPending}
            className="w-full h-[40px] rounded-[8px]"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="flex justify-start pt-0">
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};
