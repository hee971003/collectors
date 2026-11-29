"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  settingsFormSchema,
  type SettingsFormValues,
} from "@/lib/validations/settings-form";

const DEFAULT_VALUES: SettingsFormValues = {
  displayName: "",
  language: "ko",
  notifyByEmail: true,
  publicProfile: false,
};

// Select, Checkbox, Switch를 React Hook Form의 Controller로 연결하는 예시. 제출 결과는 토스트로 보여 준다.
export function SettingsForm() {
  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: DEFAULT_VALUES,
  });

  // 데모용: 실제 저장은 API 계층(lib/api)에 연결한다.
  const onSubmit = form.handleSubmit((values) => {
    toast.success("설정을 저장했습니다.", {
      description: `${values.displayName} · ${values.language === "ko" ? "한국어" : "English"}`,
    });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Controller
        name="displayName"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="settings-display-name">표시 이름</FieldLabel>
            <Input
              {...field}
              id="settings-display-name"
              placeholder="예: 민수"
              aria-invalid={fieldState.invalid}
            />
            <FieldError errors={fieldState.error ? [fieldState.error] : []} />
          </Field>
        )}
      />

      <Controller
        name="language"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="settings-language">언어</FieldLabel>
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="settings-language" aria-invalid={fieldState.invalid} className="w-full">
                <SelectValue placeholder="언어 선택" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ko">한국어</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
            <FieldError errors={fieldState.error ? [fieldState.error] : []} />
          </Field>
        )}
      />

      <Controller
        name="notifyByEmail"
        control={form.control}
        render={({ field }) => (
          <div className="flex items-center gap-3">
            <Checkbox
              id="settings-notify"
              checked={field.value}
              onCheckedChange={(checked) => field.onChange(checked === true)}
            />
            <Label htmlFor="settings-notify">이메일로 알림 받기</Label>
          </div>
        )}
      />

      <Controller
        name="publicProfile"
        control={form.control}
        render={({ field }) => (
          <div className="flex items-center justify-between gap-4 rounded-lg border p-4">
            <div className="space-y-1">
              <Label htmlFor="settings-public">프로필 공개</Label>
              <p className="text-xs break-keep text-muted-foreground">다른 사용자에게 프로필을 보여 줍니다.</p>
            </div>
            <Switch id="settings-public" checked={field.value} onCheckedChange={field.onChange} />
          </div>
        )}
      />

      <Button type="submit" className="w-full sm:w-auto" disabled={form.formState.isSubmitting}>
        저장하기
      </Button>
    </form>
  );
}
