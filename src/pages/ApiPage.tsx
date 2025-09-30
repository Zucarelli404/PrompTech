import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, ExternalLink, BookOpen, ChevronRight, Settings, CheckCircle } from "lucide-react";

export default function ApiPage() {
  const supabaseProjectId = "kuklwvzchylgjoodktfn"; // Seu ID de projeto Supabase

  const openExternalLink = (url: string) => {
    window.open(url, "_blank");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">API do Sistema</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie e explore as funcionalidades da API do seu sistema.
          </p>
        </div>
        <Button 
          className="flex items-center gap-2"
          onClick={() => openExternalLink("https://supabase.com/docs/reference/javascript")}
        >
          <ExternalLink className="h-4 w-4" />
          Documentação da API
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5" />
              Endpoints Disponíveis
            </CardTitle>
            <CardDescription>
              Lista de todos os endpoints da API para integração.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Explore os recursos para clientes, imóveis, segmentos e muito mais.
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink("https://supabase.com/docs/reference/javascript")}
            >
              Ver Endpoints <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Guia de Integração
            </CardTitle>
            <CardDescription>
              Passo a passo para integrar sua aplicação com a API.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Exemplos de código e melhores práticas para começar rapidamente.
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink("https://supabase.com/docs/guides/client-libraries")}
            >
              Ler Guia <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Chaves de API
            </CardTitle>
            <CardDescription>
              Gerencie suas chaves de acesso e permissões.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Crie, revogue e monitore o uso das suas chaves de API.
            </p>
            <Button 
              variant="link" 
              className="px-0 mt-2"
              onClick={() => openExternalLink(`https://app.supabase.com/project/${supabaseProjectId}/settings/api`)}
            >
              Gerenciar Chaves <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Status da API</CardTitle>
          <CardDescription>
            Monitore a disponibilidade e o desempenho dos serviços da API.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-success">
              <CheckCircle className="h-5 w-5" />
              <span className="font-medium">Todos os serviços operacionais</span>
            </div>
            <span className="text-sm text-muted-foreground">Última atualização: agora</span>
          </div>
          <Button 
            variant="link" 
            className="px-0 mt-4"
            onClick={() => openExternalLink("https://status.supabase.com/")}
          >
            Ver Status Page <ExternalLink className="h-4 w-4 ml-1" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}