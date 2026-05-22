import { getTranslations } from 'next-intl/server';

interface ServiceCardProps {
    service: {
        id: string;
        icon: React.ComponentType<any>;
        key?: string;
    };
}

export default async function ServiceCard({ service }: ServiceCardProps) {
    const tItems = await getTranslations('services.items');
    const Icon = service.icon;

    return (
        <div
            className="group relative bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-border/30 hover:border-primary/20"
        >
            <div className="flex items-start gap-4">
                <div className="shrink-0">
                    <Icon className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2">
                        {tItems(`${service.id}.title` as any)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                        {tItems(`${service.id}.description` as any)}
                    </p>
                </div>
            </div>
        </div>
    );
}
