import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Building2, 
  MapPin, 
  Bath, 
  Bed, 
  Car, 
  TrendingUp, 
  Eye,
  Heart,
  Search,
  DollarSign,
  Loader2,
  PlusCircle
} from "lucide-react";
import { useImoveis } from "@/hooks/use-imoveis";
import { useImoveisSummaryStats } from "@/hooks/use-imoveis-summary-stats";
import { formatarPreco } from "@/lib/utils";
import { useMemo } from "react";
import { useTranslation } from "react-i18next"; // Importar useTranslation
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { PropertyForm } from "@/components/imoveis/PropertyForm";

export default function Imoveis() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const navigate = useNavigate();
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [busca, setBusca] = useState("");
  const [isAddPropertyDialogOpen, setIsAddPropertyDialogOpen] = useState(false);

  const { data: imoveis, isLoading: isLoadingImoveis, isError: isErrorImoveis, error: errorImoveis } = useImoveis();
  const { data: summaryStats, isLoading: isLoadingSummaryStats, isError: isErrorSummaryStats, error: errorSummaryStats } = useImoveisSummaryStats();

  const allLoading = isLoadingImoveis || isLoadingSummaryStats;
  const anyError = isErrorImoveis || isErrorSummaryStats;
  const errorMessage = errorImoveis?.message || errorSummaryStats?.message || t("unexpected_error_loading_dashboard");

  const imoveisFiltrados = useMemo(() => {
    return imoveis?.filter(imovel => {
      const correspondeTexto = imovel.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                              imovel.endereco.toLowerCase().includes(busca.toLowerCase());
      const correspondeTipo = filtroTipo === "todos" || imovel.tipo === filtroTipo;
      const correspondeStatus = filtroStatus === "todos" || imovel.status === filtroStatus;
      
      return correspondeTexto && correspondeTipo && correspondeStatus;
    }) || [];
  }, [imoveis, busca, filtroTipo, filtroStatus]);

  const estatisticas = {
    totalImoveis: summaryStats?.total_imoveis || 0,
    valorTotalPortfolio: summaryStats?.valor_total_portfolio || 0,
    receitaMensalAluguel: summaryStats?.receita_mensal_aluguel || 0,
    taxaOcupacao: summaryStats?.taxa_ocupacao || 0,
    tempoMedioVenda: summaryStats?.tempo_medio_venda || 0,
    rentabilidadeMedia: summaryStats?.rentabilidade_media || 0
  };

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_properties")}</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_properties")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">{t("properties")}</h1>
            <p className="text-muted-foreground">
              {t("property_catalog")}
            </p>
          </div>
          <Dialog open={isAddPropertyDialogOpen} onOpenChange={setIsAddPropertyDialogOpen}>
            <DialogTrigger asChild>
              <Button className="flex items-center gap-2">
                <PlusCircle className="h-4 w-4" />
                {t("add_new_property")}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{t("add_new_property")}</DialogTitle>
                <DialogDescription>
                  {t("fill_details_add_new_property")}
                </DialogDescription>
              </DialogHeader>
              <PropertyForm onSuccess={() => setIsAddPropertyDialogOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("total_properties")}</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticas.totalImoveis}</div>
              <p className="text-xs text-muted-foreground">
                {t("active_portfolio")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("total_value_sales")}</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatarPreco(estatisticas.valorTotalPortfolio, 'venda')}
              </div>
              <p className="text-xs text-muted-foreground">
                {t("sales_portfolio")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("monthly_revenue")}</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatarPreco(estatisticas.receitaMensalAluguel, 'aluguel')}
              </div>
              <p className="text-xs text-muted-foreground">
                {t("rental_revenue")}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{t("occupancy_rate")}</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticas.taxaOcupacao}%</div>
              <p className="text-xs text-muted-foreground">
                {t("occupied_properties")}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t("filters")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("search_by_title_address")}
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filtroTipo} onValueChange={setFiltroTipo}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder={t("property_type")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">{t("all_types")}</SelectItem>
                  <SelectItem value="apartamento">{t("apartment")}</SelectItem>
                  <SelectItem value="casa">{t("house")}</SelectItem>
                  <SelectItem value="loft">{t("loft")}</SelectItem>
                  <SelectItem value="cobertura">{t("penthouse")}</SelectItem>
                  <SelectItem value="comercial">{t("commercial")}</SelectItem>
                  <SelectItem value="kitnet">{t("studio")}</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder={t("status")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">{t("all_statuses")}</SelectItem>
                  <SelectItem value="venda">{t("sale")}</SelectItem>
                  <SelectItem value="aluguel">{t("rent")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Imóveis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {imoveisFiltrados.map((imovel) => (
          <Card key={imovel.id} className="overflow-hidden hover:shadow-lg transition-shadow hover:scale-[1.01]">
            <div className="aspect-video bg-muted relative">
              <img 
                src={imovel.image_url || "/placeholder.svg"} 
                alt={imovel.titulo}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex gap-2">
                <Badge variant={imovel.status === 'venda' ? 'default' : 'secondary'}>
                  {imovel.status === 'venda' ? t("sale") : t("rent")}
                </Badge>
                <Badge variant="outline" className="bg-background/80">
                  {imovel.categoria}
                </Badge>
              </div>
              <div className="absolute bottom-3 left-3">
                <Badge variant="secondary" className="bg-background/90">
                  {imovel.area}m²
                </Badge>
              </div>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg line-clamp-1">{imovel.titulo}</CardTitle>
                <Button variant="ghost" size="sm" className="p-1">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="line-clamp-1">{imovel.endereco}</span>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="text-2xl font-bold text-primary">
                  {formatarPreco(imovel.preco, imovel.status)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatarPreco(imovel.valor_m2, imovel.status)}/m²
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div className="flex items-center gap-4">
                  {imovel.quartos > 0 && (
                    <div className="flex items-center gap-1">
                      <Bed className="h-4 w-4" />
                      <span>{imovel.quartos}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Bath className="h-4 w-4" />
                    <span>{imovel.banheiros}</span>
                  </div>
                  {imovel.vagas > 0 && (
                    <div className="flex items-center gap-1">
                      <Car className="h-4 w-4" />
                      <span>{imovel.vagas}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">{t("visits")}</span>
                  <span className="ml-1 font-medium">{imovel.visitas}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("interested")}</span>
                  <span className="ml-1 font-medium">{imovel.interessados}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("online_for")}</span>
                  <span className="ml-1 font-medium">{imovel.dias_online} {t("days")}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{t("profitability")}</span>
                  <span className="ml-1 font-medium text-success">{imovel.rentabilidade}%</span>
                </div>
              </div>

              {(imovel.condominio > 0 || imovel.iptu > 0) && (
                <div className="text-xs text-muted-foreground border-t pt-2">
                  {imovel.condominio > 0 && (
                    <div>{t("condominium")} {formatarPreco(imovel.condominio, 'aluguel')}</div>
                  )}
                  <div>{t("iptu")} {formatarPreco(imovel.iptu, 'aluguel')}</div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => navigate(`/imovel/${imovel.id}`)}
                >
                  {t("property_details")}
                </Button>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {imoveisFiltrados.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Building2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">{t("no_properties_found")}</h3>
            <p className="text-muted-foreground">
              {t("adjust_filters_search_terms")}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}