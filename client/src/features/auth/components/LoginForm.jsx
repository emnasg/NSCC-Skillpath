import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../../../utils/validators.js';
import { Button } from '../../../components/ui/button.jsx';
import { Input } from '../../../components/ui/input.jsx';
import { Label } from '../../../components/ui/label.jsx';
import { useLogin } from '../hooks.js';
import { Loader2 } from 'lucide-react';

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
    <div className="w-full max-w-md bg-white p-8">
      <h2 className="text-4xl font-bold text-black mb-8">Sign In</h2>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="username" className="text-base font-medium text-black">
            Email
          </Label>
          <Input
            id="username"
            type="text"
            placeholder=""
            {...register('username')}
            disabled={isPending}
            className="w-full h-12 rounded-lg border-gray-300 bg-gray-100 focus:bg-white focus:border-[#004780]"
          />
          {errors.username && (
            <p className="text-sm text-red-500">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-base font-medium text-black">
            Password
          </Label>
          <Input
            id="password"
            type="password"
            placeholder=""
            {...register('password')}
            disabled={isPending}
            className="w-full h-12 rounded-lg border-gray-300 bg-gray-100 focus:bg-white focus:border-[#004780]"
          />
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <div className="flex justify-start">
          <Button
            type="submit"
            className="bg-[#004780] text-white hover:bg-[#023660]"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              'Sign in'
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

