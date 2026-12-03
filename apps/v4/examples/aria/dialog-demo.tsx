"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/aria-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/aria-nova/ui/dialog"
import { Field, FieldGroup } from "@/styles/aria-nova/ui/field"
import { Input } from "@/styles/aria-nova/ui/input"
import { Label } from "@/styles/aria-nova/ui/label"

export function DialogDemo() {
  const { t } = useTranslations()

  return (
    <DialogTrigger>
      <form>
        <Button variant="outline">{t("examples.openDialog")}</Button>
        <Dialog className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{t("examples.editProfile")}</DialogTitle>
            <DialogDescription>
              {t("examples.profileDescription")}</DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <Field>
              <Label htmlFor="name-1">{t("examples.name")}</Label>
              <Input id="name-1" name="name" defaultValue="Pedro Duarte" />
            </Field>
            <Field>
              <Label htmlFor="username-1">{t("examples.username")}</Label>
              <Input id="username-1" name="username" defaultValue="@peduarte" />
            </Field>
          </FieldGroup>
          <DialogFooter>
            <DialogClose variant="outline">{t("examples.cancel")}</DialogClose>
            <Button type="submit">{t("examples.saveChanges")}</Button>
          </DialogFooter>
        </Dialog>
      </form>
    </DialogTrigger>
  )
}
