import { Component } from '@angular/core';

interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss'
})
export class ExperienceComponent {
  experiences: Experience[] = [
    {
      role: 'Suporte Técnico',
      company: 'Operador Nacional de Registro de Títulos e Documentos',
      period: '2022 - 2026',
      responsibilities: [
        'Atendimento via chat online a clientes e cartórios usuários da plataforma da empresa',
        'Organização de planilhas com informações sobre atendimentos pendentes e ligações a serem feitas',
        'Comunicação e atribuição de demandas aos setores responsáveis pelo tratamento dos chamados abertos',
        'Acesso remoto e configuração de certificados ICP-Brasil para assinatura de documentos'
      ]
    },
    {
      role: 'Estágio Técnico em Informática',
      company: 'Escola Técnica de Brasília',
      period: 'Maio 2022 - Agosto 2022',
      responsibilities: [
        'Manutenção preventiva e corretiva dos computadores da escola',
        'Organização da estrutura do cabeamento de rede',
        'Configuração do servidor e inserção dos computadores no domínio'
      ]
    }
  ];
}