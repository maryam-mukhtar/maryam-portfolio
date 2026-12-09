import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Project {
    number: string;
    title: string;
    type: string;
    year: string;
    description: string;
    contribution: string;
    features: string[];
    technologies: string[];
    images: {
        src: string;
        alt: string;
    }[];
}

@Component({
    selector: 'app-project-details',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './project-details.component.html',
    styleUrl: './project-details.component.scss'
})
export class ProjectDetailsComponent {

    project?: Project;
    selectedImageIndex: number | null = null;

    private readonly projects: Record<string, Project> = {

        dashboard: {
            number: '01',
            title: 'Dashboard Direzionale',
            type: 'FULL STACK WEB APPLICATION',
            year: '2026',

            description:
                'Progettazione e sviluppo di una dashboard personalizzabile per il gestionale web di un’azienda. L’applicazione consente di monitorare indicatori economici e operativi attraverso widget interattivi e grafici.',

            contribution:
                'Ho lavorato allo sviluppo full-stack, realizzando componenti Angular, servizi frontend, endpoint backend e viste SQL Server. Mi sono occupata anche della verifica dei dati e dell’ottimizzazione delle query.',

            features: [
                'Visualizzazione di KPI e statistiche aziendali.',
                'Card dedicate a fatturato, ordini, produzione, ritardi e CRM.',
                'Aggiunta, rimozione e riordino dei widget tramite drag and drop.',
                'Pulsanti di accesso rapido personalizzabili.',
                'Layout responsive con griglia adattiva.',
                'Gestione degli errori indipendente per ogni card.'
            ],

            technologies: [
                'Angular 17',
                'TypeScript',
                'Angular CDK',
                'Kendo UI',
                'RxJS',
                'SCSS',
                'ASP.NET Core',
                'Entity Framework Core',
                'SQL Server',
                'AutoMapper',
                'MediatR'
            ],

            images: [
                {
                    src: '/assets/images/dashboard-sito.png',
                    alt: 'Dashboard direzionale aziendale'
                },
                {
                    src: '/assets/images/dashboard-add-button.png',
                    alt: 'Selezione dei widget'
                },
                {
                    src: '/assets/images/dashboard-widget.png',
                    alt: 'Menu di selezione dei widget'
                },
                {
                    src: '/assets/images/dashboard-mobile.png',
                    alt: 'Dashboard in versione mobile'
                }
            ]
        },

        warehouse: {
            number: '02',
            title: 'Warehouse Management',
            type: 'FULL STACK WEB APPLICATION',
            year: '2026',

            description:
                'Sviluppo di un modulo per la gestione digitale del magazzino, integrato nel portale aziendale. La soluzione permette di gestire le ubicazioni, ricercare prodotti e organizzare le operazioni di movimentazione della merce.',

            contribution:
                'Ho contribuito allo sviluppo del modulo, lavorando sulle interfacce frontend e sull’integrazione con i servizi backend e il database.',

            features: [
                'Visualizzazione grafica delle aree e delle ubicazioni di magazzino.',
                'Ricerca dei prodotti tramite codice e descrizione.',
                'Gestione delle operazioni di carico e scarico.',
                'Gestione delle quantità dei prodotti.',
                'Movimentazione di più prodotti tramite lettore barcode.',
                'Aggiornamento dei dati relativi alle movimentazioni.'
            ],

            technologies: [
                'Angular',
                'Kendo UI',
                'C#',
                '.NET',
                'REST API',
                'Entity Framework Core',
                'SQL Server',
                'Git'
            ],

            images: [
                {
                    src: '/assets/images/warehouse-2.png',
                    alt: 'Interfaccia del sistema di gestione magazzino'
                }
            ]
        },

        messaging: {
            number: '03',
            title: 'Sistema di Messaggistica',
            type: 'WEB APPLICATION FEATURE',
            year: '2026',

            description:
                'Un sistema di messaggistica integrato in una piattaforma gestionale, progettato per facilitare le comunicazioni tra amministrazione e inquilini e gestire le risposte alle segnalazioni di manutenzione.',

            contribution:
                'Ho lavorato allo sviluppo della funzionalità, realizzando l’interfaccia di conversazione con Angular e integrando il frontend con i servizi backend sviluppati in .NET per l’invio e il recupero dei messaggi.',

            features: [
                'Visualizzazione dello storico delle conversazioni.',
                'Invio di risposte associate alle segnalazioni.',
                'Distinzione visiva tra messaggi dell’inquilino e dell’amministrazione.',
                'Visualizzazione di date e orari dei messaggi.',
                'Aggiornamento automatico della conversazione dopo l’invio di un messaggio.',
                'Integrazione con API REST per la gestione dei messaggi.'
            ],

            technologies: [
                'Angular',
                'TypeScript',
                'C#',
                '.NET',
                'REST API'
            ],

            images: [
                {
                    src: '/assets/images/message-chat.png',
                    alt: 'Sistema di messaggistica per la gestione delle segnalazioni'
                }
            ]
        }

    };

    constructor(private route: ActivatedRoute) {
        const slug = this.route.snapshot.paramMap.get('slug');

        if (slug) {
            this.project = this.projects[slug];
        }
    }

    // Apre l'immagine selezionata
    openImage(index: number): void {
        this.selectedImageIndex = index;
    }

    // Chiude la galleria
    closeImage(): void {
        this.selectedImageIndex = null;
    }

    // Passa all'immagine successiva
    nextImage(): void {
        if (!this.project || this.selectedImageIndex === null) {
            return;
        }

        this.selectedImageIndex =
            (this.selectedImageIndex + 1) % this.project.images.length;
    }

    // Torna all'immagine precedente
    previousImage(): void {
        if (!this.project || this.selectedImageIndex === null) {
            return;
        }

        this.selectedImageIndex =
            (this.selectedImageIndex - 1 + this.project.images.length)
            % this.project.images.length;
    }
}