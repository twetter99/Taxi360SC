'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { mockUser } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Camera } from 'lucide-react';

export default function ProfilePage() {
    const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');
    const userInitials = mockUser.name.split(' ').map(n => n[0]).join('');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Información Personal</CardTitle>
                    <CardDescription>Actualiza tu foto y detalles personales aquí.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <Avatar className="h-24 w-24 border-4 border-background ring-2 ring-primary">
                                {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={mockUser.name} data-ai-hint={userAvatar.imageHint} />}
                                <AvatarFallback className="text-3xl">{userInitials}</AvatarFallback>
                            </Avatar>
                            <Button size="icon" variant="outline" className="absolute bottom-0 right-0 rounded-full h-8 w-8">
                                <Camera className="h-4 w-4"/>
                                <span className="sr-only">Cambiar foto</span>
                            </Button>
                        </div>
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold">{mockUser.name}</h2>
                            <p className="text-muted-foreground">{mockUser.email}</p>
                        </div>
                    </div>
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="name">Nombre Completo</Label>
                            <Input id="name" defaultValue={mockUser.name} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Correo Electrónico</Label>
                            <Input id="email" type="email" defaultValue={mockUser.email} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="dni">DNI/NIE</Label>
                            <Input id="dni" defaultValue={mockUser.dni} />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="phone">Número de Teléfono</Label>
                            <Input id="phone" defaultValue="+34 600 123 456" />
                        </div>
                        <div className="md:col-span-2 flex justify-end">
                            <Button>Guardar Cambios</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
