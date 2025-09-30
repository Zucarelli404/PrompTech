import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, PlusCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "@/context/SessionContext";
import { useTranslation } from "react-i18next";

interface PropertyFormProps {
  onSuccess?: () => void;
}

export function PropertyForm({ onSuccess }: PropertyFormProps) {
  const { t } = useTranslation('common');
  const { user, companyId } = useSession();
  const queryClient = useQueryClient();

  const formSchema = z.object({
    titulo: z.string().min(1, t("title_required")),
    preco: z.coerce.number().min(0, t("price_positive")),
    area: z.coerce.number().min(1, t("area_required")),
    quartos: z.coerce.number().min(0, t("bedrooms_invalid")).optional(),
    banheiros: z.coerce.number().min(0, t("bathrooms_invalid")).optional(),
    vagas: z.coerce.number().min(0, t("parking_spaces_invalid")).optional(),
    endereco: z.string().min(1, t("address_required")),
    bairro: z.string().min(1, t("neighborhood_required")),
    cidade: z.string().min(1, t("city_required")),
    tipo: z.enum(["apartamento", "casa", "loft", "cobertura", "comercial", "kitnet"], {
      required_error: t("property_type_required"),
    }),
    status: z.enum(["venda", "aluguel"], {
      required_error: t("status_required"),
    }),
    categoria: z.string().min(1, t("category_required")),
    image_url: z.string().url(t("image_url_invalid")).optional().or(z.literal("")),
    descricao: z.string().min(1, t("description_required")),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      titulo: "",
      preco: 0,
      area: 0,
      quartos: 0,
      banheiros: 0,
      vagas: 0,
      endereco: "",
      bairro: "",
      cidade: "",
      tipo: "apartamento",
      status: "venda",
      categoria: "",
      image_url: "",
      descricao: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    if (!user?.id || !companyId) {
      toast.error(t("you_need_to_be_logged_in_to_add_property"));
      return;
    }

    try {
      const { data, error } = await supabase
        .from("imoveis")
        .insert({
          ...values,
          user_id: user.id,
          company_id: companyId,
          valor_m2: values.preco / values.area,
          visitas: 0,
          interessados: 0,
          dias_online: 0,
          rentabilidade: 0, // Pode ser calculado posteriormente
          condominio: 0, // Valores padrão
          iptu: 0, // Valores padrão
          financiamento_entrada: values.preco * 0.2, // Exemplo: 20% de entrada
          financiamento_parcelas_60x: (values.preco * 0.8) / 60, // Exemplo
          financiamento_parcelas_120x: (values.preco * 0.8) / 120, // Exemplo
          financiamento_renda_minima: values.preco * 0.3, // Exemplo: 30% do valor do imóvel
          caracteristicas: [], // Pode ser adicionado em um passo posterior
        })
        .select()
        .single();

      if (error) {
        throw error;
      }

      toast.success(t("property_added_successfully", { title: data.titulo }));
      queryClient.invalidateQueries({ queryKey: ['imoveis', companyId] });
      form.reset();
      onSuccess?.();
    } catch (error: any) {
      toast.error(t("error_adding_property", { message: error.message }));
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="titulo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("property_title")}</FormLabel>
              <FormControl>
                <Input placeholder={t("property_title_placeholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="preco"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("price")}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="500000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="area"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("area_m2")}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="120" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="quartos"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("bedrooms")}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="3" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="banheiros"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("bathrooms")}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="vagas"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("parking_spaces")}</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="endereco"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("address")}</FormLabel>
              <FormControl>
                <Input placeholder={t("address_placeholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="bairro"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("neighborhood")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("neighborhood_placeholder")} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="cidade"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("city")}</FormLabel>
                <FormControl>
                  <Input placeholder={t("city_placeholder")} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="tipo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("property_type")}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t("select_property_type")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="apartamento">{t("apartment")}</SelectItem>
                    <SelectItem value="casa">{t("house")}</SelectItem>
                    <SelectItem value="loft">{t("loft")}</SelectItem>
                    <SelectItem value="cobertura">{t("penthouse")}</SelectItem>
                    <SelectItem value="comercial">{t("commercial")}</SelectItem>
                    <SelectItem value="kitnet">{t("studio")}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t("status")}</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder={t("select_status")} />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="venda">{t("sale")}</SelectItem>
                    <SelectItem value="aluguel">{t("rent")}</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="categoria"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("category")}</FormLabel>
              <FormControl>
                <Input placeholder={t("category_placeholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("image_url")}</FormLabel>
              <FormControl>
                <Input placeholder={t("image_url_placeholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="descricao"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("description")}</FormLabel>
              <FormControl>
                <Textarea placeholder={t("description_placeholder")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <PlusCircle className="h-4 w-4 mr-2" />
          )}
          {t("add_property")}
        </Button>
      </form>
    </Form>
  );
}