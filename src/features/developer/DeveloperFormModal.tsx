import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { developerFormSchema, type DeveloperFormData } from './schema';

interface DeveloperFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: DeveloperFormData) => void;
}

const experienceOptions = [
  { value: '0-3', label: '0~3년' },
  { value: '4-7', label: '4~7년' },
  { value: '8+', label: '8년 이상' },
];

export function DeveloperFormModal({
  open,
  onOpenChange,
  onSubmit,
}: DeveloperFormModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DeveloperFormData>({
    resolver: zodResolver(developerFormSchema),
    defaultValues: {
      name: '',
      email: '',
      experience: '',
      githubUrl: '',
    },
  });

  const experienceValue = watch('experience');

  const handleFormSubmit = (data: DeveloperFormData) => {
    onSubmit(data);
    reset();
    onOpenChange(false);
  };

  const handleCancel = () => {
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='sm:max-w-[425px] flex flex-col p-8'>
        <DialogHeader className='flex flex-col gap-2 flex-shrink-0'>
          <DialogTitle>신청 폼</DialogTitle>
          <DialogDescription>
            이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className='flex-1'>
          <div className='space-y-4 '>
            <div>
              <div className='flex flex-col gap-3'>
                <Label htmlFor='name'>이름/닉네임 *</Label>
                <Input
                  id='name'
                  {...register('name')}
                  placeholder='이름 또는 닉네임을 입력해주세요'
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
              </div>
              {errors.name && (
                <p
                  id='name-error'
                  className='text-sm text-red-500 mt-0.5'
                  role='alert'
                >
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <div className='flex flex-col gap-3'>
                <Label htmlFor='email'>이메일 *</Label>
                <Input
                  id='email'
                  type='email'
                  {...register('email')}
                  placeholder='example@email.com'
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className='mt-1'
                />
              </div>
              {errors.email && (
                <p
                  id='email-error'
                  className='text-sm text-red-500 mt-0.5'
                  role='alert'
                >
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <div className='flex flex-col gap-3'>
                <Label htmlFor='experience'>FE 경력 연차 *</Label>
                <Select
                  value={experienceValue}
                  onValueChange={(value) =>
                    setValue('experience', value, { shouldValidate: true })
                  }
                >
                  <SelectTrigger
                    id='experience'
                    aria-invalid={!!errors.experience}
                    aria-describedby={
                      errors.experience ? 'experience-error' : undefined
                    }
                    className='mt-1'
                  >
                    <SelectValue placeholder='경력을 선택해주세요' />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {errors.experience && (
                <p
                  id='experience-error'
                  className='text-sm text-red-500 mt-0.5'
                  role='alert'
                >
                  {errors.experience.message}
                </p>
              )}
            </div>

            <div>
              <div className='flex flex-col gap-3'>
                <Label htmlFor='githubUrl'>GitHub 링크 (선택)</Label>
                <Input
                  id='githubUrl'
                  {...register('githubUrl')}
                  placeholder='https://github.com/username'
                  aria-invalid={!!errors.githubUrl}
                  aria-describedby={
                    errors.githubUrl ? 'github-error' : undefined
                  }
                  className='mt-1'
                />
              </div>
              {errors.githubUrl && (
                <p
                  id='github-error'
                  className='text-sm text-red-500 mt-0.5'
                  role='alert'
                >
                  {errors.githubUrl.message}
                </p>
              )}
            </div>
          </div>
        </ScrollArea>

        <div className='flex-shrink-0'>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <div className='flex flex-col-reverse gap-1 sm:flex-row sm:justify-end sm:space-x-2 space-y-2 space-y-reverse sm:space-y-0'>
              <Button type='button' variant='outline' onClick={handleCancel}>
                취소
              </Button>
              <Button
                className='bg-[rgba(20,81,249,1)] hover:bg-[rgba(20,81,249,0.8)]'
                type='submit'
                disabled={isSubmitting}
              >
                {isSubmitting ? '제출 중...' : '제출하기'}
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
