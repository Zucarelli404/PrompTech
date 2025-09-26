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
import { useRelatorios } from "@/hooks/use-relatorios";
import { Relatorio } from "@/types/relatorio";
import { useRelatoriosQuickStats } from "@/hooks/use-relatorios-quick-stats";
import { useMemo } from "react";
import { useTranslation } from "react-i18next"; // Importar useTranslation

const Relatorios = () => {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const { data: relatorios, isLoading: isLoadingRelatorios, isError: isErrorRelatorios, error: errorRelatorios } = useRelatorios();
  const { data: quickStatsData, isLoading: isLoadingQuickStats, isError: isErrorQuickStats, error: errorQuickStats } = useRelatoriosQuickStats();

  const allLoading = isLoadingRelatorios || isLoadingQuickStats;
  const anyError = isErrorRelatorios || isErrorQuickStats;
  const errorMessage = errorRelatorios?.message || errorQuickStats?.message || t("unexpected_error_occurred");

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
      icon: iconMap[stat.icon_name || ''] || FileText,
      color: stat.color,
    }));
  }, [quickStatsData]);

  if (allLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <p className="ml-2 text-muted-foreground">{t("loading_reports")}</p>
      </div>
    );
  }

  if (anyError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-center text-destructive">
        <FileText className="h-12 w-12 mb-4" />
        <h2 className="text-2xl font-bold mb-2">{t("error_loading_reports")}</h2>
        <p className="text-muted-foreground mb-4">{errorMessage}</p>
        <Button onClick={() => window.location.reload()}>{t("try_again")}</Button>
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
          <h1 className="text-3xl font-bold text-foreground">{t("reports_page")}</h1>
          <p className="text-muted-foreground mt-2">
            {t("generate_schedule_custom_reports")}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4 mr-2" />
            {t("filters")}
          </Button>
          <Button className="flex items-center gap-2">
            <FileText className="h-4 w-4 mr-2" />
            {t("new_report")}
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
          <TabsTrigger value="templates" className="transition-colors hover:text-primary">{t("templates")}</TabsTrigger>
          <TabsTrigger value="scheduled" className="transition-colors hover:text-primary">{t("scheduled")}</TabsTrigger>
          <TabsTrigger value="custom" className="transition-colors hover:text-primary">{t("custom")}</TabsTrigger>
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
                        {t("generate")}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">{t("type")}:</span>
                      <div className="font-medium">{template.type}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">{t("frequency")}:</span>
                      <div className="font-medium">{template.frequency}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">{t("last_generated")}</span>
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
                        {t("next_run")} {formatDateTime(report.next_run)}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={report.status === "Ativo" ? "default" : "secondary"}>
                        {report.status}
                      </Badge>
                      <Button size="sm" variant="outline">
                        {t("edit")}
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm">
                      <span className="text-muted-foreground">{t("recipients")}:</span>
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
              <CardTitle>{t("generate_custom_report")}</CardTitle>
              <CardDescription>
                {t("configure_tailored_report")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("report_type")}</label>
                  <Select>
                    <SelectTrigger className="transition-all duration-200 hover:border-primary">
                      <SelectValue placeholder={t("select_type")} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">{t("sales_reports")}</SelectItem>
                      <SelectItem value="marketing">{t("marketing_reports")}</SelectItem>
                      <SelectItem value="properties">{t("properties_reports")}</SelectItem>
                      <SelectItem value="financial">{t("financial_reports")}</SelectItem>
                      <SelectItem value="clients">{t("clients_reports")}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t("period")}</label>
                  <DatePickerWithRange />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("metrics_to_include")}</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    t("sales_made"),
                    t("leads_generated"),
                    t("conversion_rate"),
                    t("average_ticket_value"),
                    t("roi_by_channel"),
                    t("salesperson_performance"),
                    t("market_analysis"),
                    t("customer_satisfaction")
                  ].map((metric) => (
                    <label key={metric} className="flex items-center space-x-2 transition-colors hover:text-primary">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <span className="text-sm">{metric}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">{t("export_format")}</label>
                <Select>
                  <SelectTrigger className="w-full transition-all duration-200 hover:border-primary">
                    <SelectValue placeholder={t("select_format")} />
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
                    {t("generate_report")}
                  </Button>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {t("send_by_email")}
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