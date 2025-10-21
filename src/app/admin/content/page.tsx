import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ContentPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Gestionar Anuncios en la App</CardTitle>
          <CardDescription>
            Crea y gestiona creatividades y textos para mostrar en la aplicación.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="promo-title">Título del Anuncio</Label>
            <Input id="promo-title" placeholder="Ej: ¡Viaja con 20% de descuento!" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="promo-text">Texto del Anuncio</Label>
            <Textarea id="promo-text" placeholder="Describe la promoción..." />
          </div>
           <div className="space-y-2">
            <Label htmlFor="promo-image">Imagen (Opcional)</Label>
            <Input id="promo-image" type="file" />
          </div>
          <Button>Publicar Anuncio</Button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Mensajes de WhatsApp</CardTitle>
          <CardDescription>
            Configura plantillas para notificaciones automáticas por WhatsApp.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="wa-template">Plantilla de Confirmación de Viaje</Label>
                <Textarea id="wa-template" defaultValue="Hola {userName}, tu viaje ha sido confirmado. El conductor {driverName} llegará en {eta} minutos en un {carModel}." />
            </div>
            <Button>Guardar Plantilla</Button>
        </CardContent>
      </Card>
    </div>
  );
}
