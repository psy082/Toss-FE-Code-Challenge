import { z } from "zod"

export const developerFormSchema = z.object({
  name: z.string()
    .min(1, "이름/닉네임을 입력해주세요")
    .max(50, "이름은 50자 이내로 입력해주세요"),
  
  email: z.string()
    .min(1, "이메일을 입력해주세요")
    .refine((value) => {
      const parts = value.split("@");
      return parts.length === 2 && parts[0].length > 0 && parts[1].includes(".");
    }, "유효한 이메일 주소를 입력해주세요"),
  
  experience: z.string()
    .min(1, "FE 경력 년차를 선택해주세요"),
  
  githubUrl: z.string()
    .refine((value) => {
      if (!value) return true;
      return value.startsWith("https://github.com/") || value.startsWith("http://github.com/");
    }, "올바른 GitHub 링크를 입력해주세요 (https://github.com/username)")
    .optional()
    .or(z.literal(""))
})

export type DeveloperFormData = z.infer<typeof developerFormSchema>