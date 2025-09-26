import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DatePickerWithRange } from "@/components/ui/date-picker";
import { 
  Download, 
  FileText, 
  Mail, 
  Calendar,
  Users, 
  Building2,
  DollarSign,
  Clock,
  Filter,
  Loader2
} from "lucide-react";
import { useRelatorios } from "@/hooks/use-relatorios"; // Importando o hook useRelatorios
import { Relatorio } from "@/types/relatorio"; // Importando o tipo Relatorio
import { useRelatoriosQuickStats } from "@/hooks/use-relatorios-quick-stats"; // Importando o novo hook
import { useMemo } from "react"; // Importar useMemo

const Relatorios = () => {
  const { data: relatorios, isLoading: isLoadingRelatorios, isError: isErrorRelatorios, error: errorRelatorios } = useRelatorios();
  const { data: quickStatsData, isLoading: isLoadingQuickStats, isError: isErrorQuickStats, error: errorQuickStats } = useRelatoriosQuickStats();

  const allLoading = isLoadingRelatorios || isLoadingQuickStats;
  const anyError = isErrorRelatorios || isErrorQuickStats;
  const errorMessage = errorRelatorios?.message || errorQuickStats?.message || "Ocorreu um erro inesperado ao carregar os relatórios.";

  // Filtrar relatórios para templates e agendados
  const reportTemplates = useMemo(() => {
    return relatorios?.filter(r => r.type !== 'Geral' && r.type !== 'Mercado' && r.type !== 'Executivo') || [];
  }, [relatorios]);

  const scheduledReports = useMemo(() => {
    return relatorios?.filter(r => r.type === 'Geral' || r.type === 'Mercado' || r.type === 'Executivo') || [];
  }, [relatorios]);

  const mappedQuickReports = useMemo(() => {
    if (!quickStatsData) return [];
    const iconMap: { [key: string]: React.ElementType } = {
      DollarSign: DollarSign,
      Users: Users,
      Calendar: Calendar,
      Building2: Building2,
    };
    return quickStatsData.map(stat => ({
      name: stat.name,
      value: stat.value,
      icon: iconMap[stat.icon_name || ''] || FileText, // Fallback para FileText
      color: stat.color,
    }));
  }, [quickStatsData]);

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">Carregando relatórios...</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-destructive">
        <FileText className="h-12 w-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Erro ao carregar relatórios</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>Tentar novamente</Button>
      </div>
    );
  }

  const formatDate = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const formatDateTime = (dateString: string | undefined) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
          <p className="text-muted-foreground mt-2">
            Gere e agende relatórios personalizados para sua equipe
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filtros
          </Button>
          <Button className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Novo Relatório
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        {mappedQuickReports.map((report, index) => (
          <Card key={index} className="transition-all duration-200 hover:scale-[1.01]">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {report.name}
              </CardTitle>
              <report.icon className={`h-4 w-4 ${report.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{report.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="templates" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="templates" className="transition-colors hover:text-primary">Modelos</TabsTrigger>
          <TabsTrigger value="scheduled" className="transition-colors hover:text-primary">Agendados</TabsTrigger>
          <TabsTrigger value="custom" className="transition-colors hover:text-primary">Personalizado</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="space-y-6">
          <div className="grid gap-4">
            {reportTemplates.map((template: Relatorio) => (
              <Card key={template.id} className="transition-all duration-200 hover:scale-[1.005]">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{template.name}</CardTitle>
                      <CardDescription>{template.description}</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={template.status === "Ativo" ? "default" : "secondary"}>
                        {template.status}
                      </Badge>
                      <Button size="sm" className="flex items-center gap-1">
                        <Download className="h-3 w-3" />
                        Gerar
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Tipo:</span>
                      <div className="font-medium">{template.type}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Frequência:</span>
                      <div className="font-medium">{template.frequency}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Última geração:</span>
                      <div className="font-medium">{formatDate(template.last_generated)}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-6">
          <div className="grid gap-4">
            {scheduledReports.map((report: Relatorio) => (
              <Card key={report.id} className="transition-all duration-200 hover:scale-[1.005]">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{report.name}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        Próxima execução: {formatDateTime(report.next_run)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={report.status === "Ativo" ? "default" : "secondary"}>
                        {report.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        Editar
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Destinatários:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {report.recipients?.map((email, emailIndex) => (
                        <Badge key={emailIndex} variant="outline" className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {email}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="custom" className="space-y-6">
          <Card className="transition-all duration-200 hover:scale-[1.005]">
            <CardHeader>
              <CardTitle>Gerar Relatório Personalizado</CardTitle>
              <CardDescription>
                Configure um relatório sob medida com os dados que você precisa
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tipo de Relatório</label>
                  <Select>
                    <SelectTrigger className="transition-all duration-200 hover:border-primary">
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">Vendas</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="properties">Imóveis</SelectItem>
                      <SelectItem value="financial">Financeiro</SelectItem>
                      <SelectItem value="clients">Clientes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Período</label>
                  <DatePickerWithRange />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Métricas a Incluir</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "Vendas Realizadas",
                    "Leads Gerados",
                    "Taxa de Conversão",
                    "Ticket Médio",
                    "ROI por Canal",
                    "Performance de Vendedores",
                    "Análise de Mercado",
                    "Satisfação do Cliente"
                  ].map((metric) => (
                    <label key={metric} className="flex items-center space-x-2 transition-colors hover:text-primary">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">{metric}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Formato de Exportação</label>
                <Select>
                  <SelectTrigger className="w-full transition-all duration-200 hover:border-primary">
                    <SelectValue placeholder="Selecione o formato" />
                  </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel (.xlsx)</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="powerpoint">PowerPoint (.pptx)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Gerar Relatório
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Enviar por Email
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  };

export default Relatorios;