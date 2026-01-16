import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { bioSchema } from '../../../utils/validators.js';
import { Button } from '../../../components/ui/button.jsx';
import { Input } from '../../../components/ui/input.jsx';
import { Label } from '../../../components/ui/label.jsx';
import { useUpdateUser } from '../../profile/hooks.js';
import { useAuth } from '../../../auth/useAuth.js';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../utils/constants.js';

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
      username: user?.username || '',
      bio: user?.bio || '',
    },
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(ROUTES.LOGIN);
    }
    if (user?.username && user?.bio) {
      setValue('username', user.username);
      setValue('bio', user.bio);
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
    <div className="min-h-screen bg-white">
      {/* Header with Logo */}
      <header className="px-8 py-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L4 7V20L12 15L20 20V7L12 2Z"
                fill="#004780"
                stroke="#004780"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 7V15"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-[#004780]">NSCC Skillpath</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-[calc(100vh-120px)] px-4">
        <div className="w-full max-w-2xl">
          <h2 className="text-4xl font-bold text-black mb-8">
            Hi, Could you tell us a bit about you?
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-base font-medium text-black">
                Username
              </Label>
              <p className="text-sm text-gray-500">
                This is what other users will see and refer you as.
              </p>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                {...register('username')}
                disabled={isPending}
                className="w-full h-12 rounded-lg border-gray-300 bg-gray-50"
              />
              {errors.username && (
                <p className="text-sm text-red-500">{errors.username.message}</p>
              )}
            </div>

            {/* Bio Field */}
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-base font-medium text-black">
                Bio
              </Label>
              <p className="text-sm text-gray-500">
                Write a short description about yourself, your hobbies etc.
              </p>
              <textarea
                id="bio"
                placeholder="type description"
                {...register('bio')}
                disabled={isPending}
                rows={6}
                className="flex w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004780] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
              />
              {errors.bio && (
                <p className="text-sm text-red-500">{errors.bio.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-start pt-4">
              <Button
                type="submit"
                disabled={isPending}
                className="bg-[#004780] text-white hover:bg-[#023660]"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  'Continue'
                )}
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
