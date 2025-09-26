import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ImovelCharacteristicsCardProps {
  characteristics: string[];
}

export function ImovelCharacteristicsCard({ characteristics }: ImovelCharacteristicsCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Características</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {characteristics?.map((caracteristica, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm">{caracteristica}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}