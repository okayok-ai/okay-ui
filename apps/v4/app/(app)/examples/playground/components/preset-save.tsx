"use client"

import { useCopy } from "@/lib/i18n/use-copy"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/new-york-v4/ui/dialog"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Label } from "@/registry/new-york-v4/ui/label"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

export function PresetSave() {
  const copyText = useCopy()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">{copyText("Save")}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{copyText("Save preset")}</DialogTitle>
          <DialogDescription>
            {copyText("This will save the current playground state as a preset which you can access later or share with others.")}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-6 py-4">
          <div className="grid gap-3">
            <Label htmlFor="name">{copyText("Name")}</Label>
            <Input id="name" autoFocus />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="description">{copyText("Description")}</Label>
            <Textarea id="description" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">{copyText("Save")}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
