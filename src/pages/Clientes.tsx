import { useState } from "react";
import { Search, Filter, Download, MessageCircle } from "lucide-react"; 
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ClientFilters } from "@/components/clients/ClientFilters";
import { ClientList } from "@/components/clients/ClientList";
import { useTranslation } from "react-i18next"; // Importar useTranslation

export default function Clientes() {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: "all",
    cidade: "all",
    tipologia: "all",
    faixaRenda: "all",
    origem: "all",
    timeframe: "all",
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: "all",
      cidade: "all",
      tipologia: "all",
      faixaRenda: "all",
      origem: "all",
      timeframe: "all",
    });
    setSearchTerm("");
  };

  const activeFiltersCount = Object.values(filters).filter(
    (value) => value !== "all"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{t("clients")}</h1>
          <p className="text-muted-foreground">
            {t("lead_client_management")}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            {t("export")}
          </Button>
          <Button variant="outline" size="sm">
            <MessageCircle className="h-4 w-4 mr-2" />
            {t("whatsapp_campaigns")}
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="transition-all duration-200 hover:scale-[1.005]">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("search_by_name_email_phone")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="relative"
            >
              <Filter className="h-4 w-4 mr-2" />
              {t("filters")}
              {activeFiltersCount > 0 && (
                <Badge
                  variant="secondary"
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center"
                >
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
            {activeFiltersCount > 0 && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                {t("clear")}
              </Button>
            )}
          </div>
        </CardHeader>

        {showFilters && (
          <CardContent className="pt-0">
            <ClientFilters filters={filters} onFilterChange={handleFilterChange} />
          </CardContent>
        )}
      </Card>

      <ClientList searchTerm={searchTerm} filters={filters} />
    </div>
  );
}