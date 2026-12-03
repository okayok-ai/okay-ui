"use client"

import { useTranslations } from "@/lib/i18n/use-translations"
import { Button } from "@/styles/radix-nova/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/styles/radix-nova/ui/dialog"
import { Field, FieldGroup } from "@/styles/radix-nova/ui/field"
import { Input } from "@/styles/radix-nova/ui/input"
import { Label } from "@/styles/radix-nova/ui/label"

export function DialogDemo() {
  const { t } = useTranslations()

  return (
    <Dialog>
      <form>
        <DialogTrigger asChild>
          <Button variant="outline">{t("examples.openDialog")}</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-sm">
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
            <DialogClose asChild>
              <Button variant="outline">{t("examples.cancel")}</Button>
            </DialogClose>
            <Button type="submit">{t("examples.saveChanges")}</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
