import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ClientFiltersProps {
  filters: {
    status: string;
    cidade: string;
    tipologia: string;
    faixaRenda: string;
    origem: string;
    timeframe: string;
  };
  onFilterChange: (key: string, value: string) => void;
}

export function ClientFilters({ filters, onFilterChange }: ClientFiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label htmlFor="status">Status do Lead</Label>
        <Select
          value={filters.status}
          onValueChange={(value) => onFilterChange("status", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todos os status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="novo">Novo</SelectItem>
            <SelectItem value="qualificado">Qualificado</SelectItem>
            <SelectItem value="visita">Visita Agendada</SelectItem>
            <SelectItem value="proposta">Proposta Enviada</SelectItem>
            <SelectItem value="ganho">Ganho</SelectItem>
            <SelectItem value="perdido">Perdido</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="cidade">Cidade</Label>
        <Select
          value={filters.cidade}
          onValueChange={(value) => onFilterChange("cidade", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todas as cidades" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="sao-paulo">São Paulo</SelectItem>
            <SelectItem value="rio-janeiro">Rio de Janeiro</SelectItem>
            <SelectItem value="belo-horizonte">Belo Horizonte</SelectItem>
            <SelectItem value="curitiba">Curitiba</SelectItem>
            <SelectItem value="porto-alegre">Porto Alegre</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="tipologia">Tipologia</Label>
        <Select
          value={filters.tipologia}
          onValueChange={(value) => onFilterChange("tipologia", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todas as tipologias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="studio">Studio</SelectItem>
            <SelectItem value="1-quarto">1 Quarto</SelectItem>
            <SelectItem value="2-quartos">2 Quartos</SelectItem>
            <SelectItem value="3-quartos">3 Quartos</SelectItem>
            <SelectItem value="4-quartos">4+ Quartos</SelectItem>
            <SelectItem value="casa">Casa</SelectItem>
            <SelectItem value="cobertura">Cobertura</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="faixaRenda">Faixa de Renda</Label>
        <Select
          value={filters.faixaRenda}
          onValueChange={(value) => onFilterChange("faixaRenda", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todas as faixas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="ate-5k">Até R$ 5.000</SelectItem>
            <SelectItem value="5k-10k">R$ 5.000 - R$ 10.000</SelectItem>
            <SelectItem value="10k-20k">R$ 10.000 - R$ 20.000</SelectItem>
            <SelectItem value="20k-50k">R$ 20.000 - R$ 50.000</SelectItem>
            <SelectItem value="acima-50k">Acima de R$ 50.000</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="origem">Canal de Origem</Label>
        <Select
          value={filters.origem}
          onValueChange={(value) => onFilterChange("origem", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todos os canais" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="meta">Meta Ads</SelectItem>
            <SelectItem value="google">Google Ads</SelectItem>
            <SelectItem value="instagram">Instagram</SelectItem>
            <SelectItem value="tiktok">TikTok</SelectItem>
            <SelectItem value="olx">OLX</SelectItem>
            <SelectItem value="site">Site Direto</SelectItem>
            <SelectItem value="indicacao">Indicação</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="timeframe">Prazo de Compra</Label>
        <Select
          value={filters.timeframe}
          onValueChange={(value) => onFilterChange("timeframe", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Todos os prazos" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="imediato">Imediato</SelectItem>
            <SelectItem value="3-meses">Até 3 meses</SelectItem>
            <SelectItem value="6-meses">3-6 meses</SelectItem>
            <SelectItem value="mais-6">Mais de 6 meses</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}