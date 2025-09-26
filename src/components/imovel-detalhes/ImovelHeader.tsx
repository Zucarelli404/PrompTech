import { Button } from "@/components/ui/button";
import { ArrowLeft, Share2, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Importar useTranslation

interface ImovelHeaderProps {
  onShare?: () => void;
  onFavorite?: () => void;
}

export function ImovelHeader({ onShare, onFavorite }: ImovelHeaderProps) {
  const { t } = useTranslation('common'); // Inicializar useTranslation
  const navigate = useNavigate();

  return (
    <div className="flex items-center justify-between">
      <Button 
        variant="ghost" 
        onClick={() => navigate("/imoveis")}
        className="flex items-center gap-2"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("back_to_properties")}
      </Button>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" onClick={onShare}>
          <Share2 className="h-4 w-4 mr-2" />
          {t("share")}
        </Button>
        <Button variant="outline" size="sm" onClick={onFavorite}>
          <Heart className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}