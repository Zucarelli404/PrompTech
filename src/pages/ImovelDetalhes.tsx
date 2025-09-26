import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, Loader2 } from "lucide-react";
import { useImovel } from "@/hooks/use-imoveis";
import { Button } from "@/components/ui/button";

// Importando os novos componentes
import { ImovelHeader } from "@/components/imoveis/ImovelHeader";
import { ImovelMainInfo } from "@/components/imoveis/ImovelMainInfo";
import { ImovelOverviewCard } from "@/components/imoveis/ImovelOverviewCard";
import { ImovelStatsCard } from "@/components/imoveis/ImovelStatsCard";
import { ImovelDescriptionCard } from "@/components/imoveis/ImovelDescriptionCard";
import { ImovelCharacteristicsCard } from "@/components/imoveis/ImovelCharacteristicsCard";
import { ImovelCompatibleClients } from "@/components/imoveis/ImovelCompatibleClients";
import { ImovelFinancingDetails } from "@/components/imoveis/ImovelFinancingDetails";
import { ImovelRentalDetails } from "@/components/imoveis/ImovelRentalDetails";

export default function ImovelDetalhes() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [abaSelecionada, setAbaSelecionada] = useState("detalhes");

  const { data: imovel, isLoading, isError, error } = useImovel(id || "");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando detalhes do imóvel...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar imóvel</h2>
        <p className="text-muted-foreground mb-4">{error?.message || "Ocorreu um erro inesperado."}</p>
        <Button onClick={() => navigate("/imoveis")}>Voltar para Imóveis</Button>
      </div>
    );
  }

  if (!imovel) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Building2 className="h-12 w-12 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-bold mb-2">Imóvel não encontrado</h2>
        <Button onClick={() => navigate("/imoveis")}>Voltar para Imóveis</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ImovelHeader imovelId={imovel.id} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ImovelMainInfo imovel={imovel} />
        </div>

        <div className="space-y-4">
          <ImovelOverviewCard imovel={imovel} />
          <ImovelStatsCard imovel={imovel} />
        </div>
      </div>

      <Tabs value={abaSelecionada} onValueChange={setAbaSelecionada}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="detalhes">Detalhes</TabsTrigger>
          <TabsTrigger value="clientes">
            Clientes Compatíveis
            {/* A contagem de clientes será feita dentro de ImovelCompatibleClients */}
          </TabsTrigger>
          <TabsTrigger value="financiamento">Financiamento</TabsTrigger>
        </TabsList>

        <TabsContent value="detalhes" className="space-y-6">
          <ImovelDescriptionCard description={imovel.descricao} />
          <ImovelCharacteristicsCard characteristics={imovel.caracteristicas || []} />
        </TabsContent>

        <TabsContent value="clientes" className="space-y-6">
          <ImovelCompatibleClients imovel={imovel} />
        </TabsContent>

        <TabsContent value="financiamento" className="space-y-6">
          {imovel.status === 'venda' ? (
            <ImovelFinancingDetails imovel={imovel} />
          ) : (
            <ImovelRentalDetails imovel={imovel} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}