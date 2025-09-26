import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useImovel } from "@/hooks/use-imoveis";
import { ImovelHeader } from "@/components/imovel-detalhes/ImovelHeader";
import { ImovelMainInfo } from "@/components/imoveis/ImovelMainInfo";
import { ImovelStatsCard } from "@/components/imovel-detalhes/ImovelStatsCard";
import { ImovelDetailsTab } from "@/components/imoveis/ImovelDetailsTab";
import { ImovelCompatibleClientsTab } from "@/components/imoveis/ImovelCompatibleClientsTab";
import { ImovelFinancingTab } from "@/components/imoveis/ImovelFinancingTab";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function ImovelDetalhes() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [abaSelecionada, setAbaSelecionada] = useState("detalhes");

  const { data: imovel, isLoading, isError, error } = useImovel(id || "");

  const formatarPreco = (preco: number, status: string) => {
    const formatted = new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
    return status === 'aluguel' ? `${formatted}/mês` : formatted;
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_property_details")}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_property")}</h2>
        <p className="text-muted-foreground mb-4">{error?.message || t("unexpected_error_occurred")}</p>
        <Button onClick={() => navigate("/imoveis")}>{t("back_to_properties")}</Button>
      </div>
    );
  }

  if (!imovel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("property_not_found")}</h2>
        <Button onClick={() => navigate("/imoveis")}>{t("back_to_properties")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ImovelHeader />

      <ImovelMainInfo imovel={imovel} />
      
      <ImovelStatsCard imovel={imovel} />

      {/* Tabs de Conteúdo */}
      <Tabs value={abaSelecionada} onValueChange={setAbaSelecionada}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="detalhes">{t("property_details")}</TabsTrigger>
          <TabsTrigger value="clientes">
            {t("compatible_clients")}
          </TabsTrigger>
          <TabsTrigger value="financiamento">{t("financing")}</TabsTrigger>
        </TabsList>

        <TabsContent value="detalhes">
          <ImovelDetailsTab imovel={imovel} />
        </TabsContent>

        <TabsContent value="clientes">
          <ImovelCompatibleClientsTab imovel={imovel} />
        </TabsContent>

        <TabsContent value="financiamento">
          <ImovelFinancingTab imovel={imovel} formatarPreco={formatarPreco} />
        </TabsContent>
      </Tabs>
    </div>
  );
}