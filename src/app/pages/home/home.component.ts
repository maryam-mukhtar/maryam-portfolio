import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {

    menuOpen = false;

    toggleMenu(): void {
        this.menuOpen = !this.menuOpen;
    }

    readonly skillGroups = [
        {
            title: 'Frontend Development',
            description: 'Sviluppo di interfacce web moderne e responsive.',
            technologies: [
                'Angular',
                'TypeScript',
                'JavaScript',
                'HTML5',
                'CSS3',
                'SCSS',
                'Kendo UI'
            ]
        },
        {
            title: 'Backend Development',
            description: 'Sviluppo di applicazioni e servizi backend.',
            technologies: [
                'C#',
                '.NET',
                'ASP.NET Core',
                'Entity Framework',
                'REST API'
            ]
        },
        {
            title: 'Database',
            description: 'Gestione e interrogazione dei dati.',
            technologies: ['SQL Server']
        },
        {
            title: 'Cloud & Microsoft Azure',
            description: 'Creazione e configurazione di risorse e servizi cloud.',
            technologies: [
                'Azure Web Apps',
                'Azure Static Web Apps',
                'Azure Key Vault',
                'Azure Blob Storage',
                'Database su Azure'
            ]
        },
        {
            title: 'DevOps & Tools',
            description: 'Gestione del codice, collaborazione e processi CI/CD.',
            technologies: [
                'Azure Repos',
                'Azure Boards',
                'Azure Pipelines',
                'Git'
            ]
        }
    ];

    readonly projects = [
        {
            slug: 'dashboard',
            number: '01',
            title: 'Dashboard Direzionale',
            type: 'Full Stack Web Application',
            year: '2026',
            description: 'Dashboard aziendale personalizzabile per monitorare KPI, statistiche e indicatori economici e operativi attraverso widget interattivi.',
            image: 'assets/images/dashboard-sito.png',
            tags: ['Angular', 'TypeScript', 'ASP.NET Core', 'SQL Server']
        },
        {
            slug: 'warehouse',
            number: '02',
            title: 'Warehouse Management',
            type: 'Full Stack Web Application',
            year: '2026',
            description: 'Modulo per la gestione digitale del magazzino, con visualizzazione delle ubicazioni, ricerca prodotti e gestione delle movimentazioni.',
            image: 'assets/images/warehouse-1.png',
            tags: ['Angular', 'Kendo UI', 'C#', '.NET', 'SQL Server']
        },
        {
            slug: 'messaging',
            number: '03',
            title: 'Sistema di Messaggistica',
            type: 'Web Application Feature',
            year: '2026',
            description: 'Funzionalità di messaggistica per gestire le comunicazioni tra amministrazione e inquilini all’interno di un gestionale.',
            image: 'assets/images/message-chat.png',
            tags: ['Angular', 'TypeScript', 'C#', '.NET', 'REST API']
        }

    ];

    scrollToSection(sectionId: string): void {
        this.menuOpen = false;

        document.getElementById(sectionId)?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}