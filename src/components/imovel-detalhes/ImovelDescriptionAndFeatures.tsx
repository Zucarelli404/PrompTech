import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Imovel } from "@/types/imovel";

interface ImovelDescriptionAndFeaturesProps {
  imovel: Imovel;
}

export function ImovelDescriptionAndFeatures({ imovel }: ImovelDescriptionAndFeaturesProps) {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Descrição</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {imovel.descricao}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Características</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {imovel.caracteristicas?.map((caracteristica, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-sm">{caracteristica}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
}