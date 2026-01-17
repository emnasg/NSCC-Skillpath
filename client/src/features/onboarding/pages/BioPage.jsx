import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bioSchema } from "../../../utils/validators.js";
import { Button } from "../../../components/ui/button.jsx";
import { Input } from "../../../components/ui/input.jsx";
import { useUpdateUser } from "../../profile/hooks.js";
import { useAuth } from "../../../auth/useAuth.js";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../utils/constants.js";
import logo from "../../../assets/logo.svg";

export const BioPage = () => {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { mutate: updateUser, isPending } = useUpdateUser();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(bioSchema),
    defaultValues: {
      username: user?.username || "",
      bio: user?.bio || "",
    },
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
    }
    if (user?.username && user?.bio) {
      setValue("username", user.username);
      setValue("bio", user.bio);
    }
  }, [user, isAuthenticated, navigate, setValue]);

  const onSubmit = (data) => {
    if (user?.id) {
      updateUser({ userId: user.id, data });
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[442px] flex flex-col gap-[48px]">
        {/* Header with Logo */}
        <header className="flex flex-col gap-[16px] items-start">
          <img src={logo} alt="NSCC SkillPath" className="h-[24px]" />
          <h1 className="text-[40px] font-black tracking-[-1px] leading-[1.18] text-black">
            Hi, Could you tell us a bit about you?
          </h1>
        </header>

        {/* Main Content */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-[24px]">
          {/* Username Field */}
          <div className="space-y-[8px]">
            <div className="space-y-[8px]">
              <p className="text-[16px] font-medium text-black">Username</p>
              <p className="text-[16px] font-medium text-[rgba(0,0,0,0.6)]">
                This is what other users will see and refer you as.
              </p>
            </div>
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

          {/* Bio Field */}
          <div className="space-y-[8px]">
            <div className="space-y-[8px]">
              <p className="text-[16px] font-medium text-black">Bio</p>
              <p className="text-[16px] font-medium text-[rgba(0,0,0,0.6)]">
                Write a short description about yourself, your hobbies etc.
              </p>
            </div>
            <textarea
              id="bio"
              placeholder="type description"
              {...register("bio")}
              disabled={isPending}
              rows={6}
              className="flex w-full rounded-[8px] bg-[#edf1f4] px-[12px] py-[12px] text-[16px] font-medium placeholder:text-[rgba(0,0,0,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004780] disabled:cursor-not-allowed disabled:opacity-50 resize-none"
            />
            {errors.bio && (
              <p className="text-sm text-red-500">{errors.bio.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-start">
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Continue"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
