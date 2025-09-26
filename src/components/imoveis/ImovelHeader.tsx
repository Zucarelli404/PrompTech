import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ImovelHeaderProps {
  // title: string; // Not directly used in this header, but good to have for context if needed
}

export function ImovelHeader({}: ImovelHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between">
      <Button 
        variant="ghost" 
        onClick={() => navigate("/imoveis")}
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para Imóveis
      </Button>
      <div className="flex gap-2">
        <Button variant="outline" size="sm">
          <Share2 className="h-4 w-4 mr-2" />
          Compartilhar
        </Button>
        <Button variant="outline" size="sm">
          <Heart className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}