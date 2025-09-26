import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Removido CardDescription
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
  Search, // Removido Filter
  DollarSign,
  Loader2
} from "lucide-react";
import { useImoveis } from "@/hooks/use-imoveis";
// import { Imovel } from "@/types/imovel"; // Removido pois o tipo é usado indiretamente pelo hook

export default function Imoveis() {
  const navigate = useNavigate();
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroStatus, setFiltroStatus] = useState("todos");
  const [busca, setBusca] = useState("");

  const { data: imoveis, isLoading, isError, error } = useImoveis();

  const imoveisFiltrados = imoveis?.filter(imovel => {
    const correspondeTexto = imovel.titulo.toLowerCase().includes(busca.toLowerCase()) ||
                            imovel.endereco.toLowerCase().includes(busca.toLowerCase());
    const correspondeTipo = filtroTipo === "todos" || imovel.tipo === filtroTipo;
    const correspondeStatus = filtroStatus === "todos" || imovel.status === filtroStatus;
    
    return correspondeTexto && correspondeTipo && correspondeStatus;
  }) || [];

  const estatisticas = {
    totalImoveis: imoveis?.length || 0,
    valorTotalPortfolio: imoveis?.filter(i => i.status === 'venda').reduce((acc, i) => acc + i.preco, 0) || 0,
    receitaMensalAluguel: imoveis?.filter(i => i.status === 'aluguel').reduce((acc, i) => acc + i.preco, 0) || 0,
    taxaOcupacao: 85.5, // Mocked for now
    tempoMedioVenda: 42, // Mocked for now
    rentabilidadeMedia: 0.92 // Mocked for now
  };

  const formatarPreco = (preco: number) => { // Removido 'status' pois não é usado na função
    return new Intl.NumberFormat('pt-BR', { 
      style: 'currency', 
      currency: 'BRL',
      minimumFractionDigits: 0
    }).format(preco);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando imóveis...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
        <Building2 className="h-12 w-12 text-destructive mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar imóveis</h2>
        <p className="text-muted-foreground mb-4">{error?.message || "Ocorreu um erro inesperado."}</p>
        <Button onClick={() => window.location.reload()}>Tentar novamente</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Gestão de Imóveis</h1>
          <p className="text-muted-foreground">
            Catálogo completo de propriedades com análises de mercado
          </p>
        </div>

        {/* Estatísticas Gerais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Imóveis</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticas.totalImoveis}</div>
              <p className="text-xs text-muted-foreground">
                Portfólio ativo
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Valor Total (Vendas)</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatarPreco(estatisticas.valorTotalPortfolio)}
              </div>
              <p className="text-xs text-muted-foreground">
                Portfolio em vendas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Mensal</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatarPreco(estatisticas.receitaMensalAluguel)}
              </div>
              <p className="text-xs text-muted-foreground">
                Receita de aluguéis
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Ocupação</CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{estatisticas.taxaOcupacao}%</div>
              <p className="text-xs text-muted-foreground">
                Imóveis ocupados
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filtros */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filtros</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar por título ou endereço..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={filtroTipo} onValueChange={setFiltroTipo}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Tipo de Imóvel" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os Tipos</SelectItem>
                  <SelectItem value="apartamento">Apartamento</SelectItem>
                  <SelectItem value="casa">Casa</SelectItem>
                  <SelectItem value="loft">Loft</SelectItem>
                  <SelectItem value="cobertura">Cobertura</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                  <SelectItem value="kitnet">Kitnet</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filtroStatus} onValueChange={setFiltroStatus}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos os Status</SelectItem>
                  <SelectItem value="venda">Venda</SelectItem>
                  <SelectItem value="aluguel">Aluguel</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Lista de Imóveis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {imoveisFiltrados.map((imovel) => (
          <Card key={imovel.id} className="overflow-hidden hover:shadow-lg transition-shadow hover:scale-[1.01]"> {/* Adicionado hover:scale-[1.01] */}
            <div className="aspect-video bg-muted relative">
              <img 
                src={imovel.image_url || "/placeholder.svg"} 
                alt={imovel.titulo}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3 flex gap-2">
                <Badge variant={imovel.status === 'venda' ? 'default' : 'secondary'}>
                  {imovel.status === 'venda' ? 'Venda' : 'Aluguel'}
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
                  {formatarPreco(imovel.preco)}
                  {imovel.status === 'aluguel' && <span className="text-sm font-normal">/mês</span>}
                </div>
                <div className="text-sm text-muted-foreground">
                  {formatarPreco(imovel.valor_m2)}/m²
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
                  <span className="text-muted-foreground">Visitas:</span>
                  <span className="ml-1 font-medium">{imovel.visitas}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Interessados:</span>
                  <span className="ml-1 font-medium">{imovel.interessados}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Online:</span>
                  <span className="ml-1 font-medium">{imovel.dias_online} dias</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Rentabilidade:</span>
                  <span className="ml-1 font-medium text-success">{imovel.rentabilidade}%</span>
                </div>
              </div>

              {(imovel.condominio > 0 || imovel.iptu > 0) && (
                <div className="text-xs text-muted-foreground border-t pt-2">
                  {imovel.condominio > 0 && (
                    <div>Condomínio: {formatarPreco(imovel.condominio)}</div>
                  )}
                  <div>IPTU: {formatarPreco(imovel.iptu)}</div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => navigate(`/imovel/${imovel.id}`)}
                >
                  Ver Detalhes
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
            <h3 className="text-lg font-semibold mb-2">Nenhum imóvel encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros ou termos de busca
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}