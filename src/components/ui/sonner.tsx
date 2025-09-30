"use client"

import { Toaster as Sonner } from "sonner"

const Toaster = ({ ...props }) => {
  // A propriedade 'theme' do Sonner pode ser controlada por CSS ou por um estado local,
  // mas não diretamente por next-themes se ele não estiver sendo usado.
  // Por padrão, shadcn/ui e Sonner funcionam bem com classes Tailwind para dark mode.
  return (
    <Sonner
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }