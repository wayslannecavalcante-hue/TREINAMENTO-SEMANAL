import { 
  Key, 
  Target, 
  Fuel, 
  Award, 
  BookOpen, 
  Tv, 
  Ticket, 
  CarFront, 
  ClipboardList, 
  Clock, 
  Users,
  Trophy
} from 'lucide-react';
import { ReactNode } from 'react';

export type SlideLayout = 'intro' | 'split' | 'outro';

export interface ActionItem {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface SlideData {
  id: string;
  layout: SlideLayout;
  title: string;
  subtitle?: string;
  content?: string;
  items?: ActionItem[];
}

export const slides: SlideData[] = [
  {
    id: 'intro',
    layout: 'intro',
    title: 'A COPA É O NOSSO CAMPO, AS VENDAS SÃO O NOSSO JOGO!',
    subtitle: 'Neste mês, nosso único objetivo é: TRAZER O CLIENTE PARA A LOJA FÍSICA.',
    content: 'A Copa do Mundo é um evento gigantesco que só acontece de 4 em 4 anos. A emoção das pessoas está à flor da pele! NÃO podemos deixar uma oportunidade dessa magnitude passar em branco. O foco absoluto desta campanha não é a venda isolada no WhatsApp, mas sim criar um ambiente tão atrativo que o cliente sinta a "obrigação" e a curiosidade de vir até a loja. Confira nossas 10 ações para lotar o pátio!',
  },
  {
    id: 'slide-1',
    layout: 'split',
    title: 'Trocas Imediatas e Emoção',
    subtitle: 'Aceleradores para conversão presencial no calor do momento.',
    items: [
      {
        title: 'Ação "Vira o Jogo" (Troca de Chaves)',
        description: 'Campanha de urgência focada no orgulho: O cliente entra dirigindo o seu carro velho na loja e sai de lá com o modelo novo ANTES do próximo jogo do Brasil. Acelera o fechamento!',
        icon: <Key className="w-8 h-8" />
      },
      {
        title: 'Desafio do Pênalti no Showroom',
        description: 'Todo cliente que fizer um test-drive presencialmente ganha 3 chances de cobrar um pênalti em um golzinho montado no pátio contra o gerente. Acertou? Ganha bônus exclusivos na compra.',
        icon: <Target className="w-8 h-8" />
      }
    ]
  },
  {
    id: 'slide-2',
    layout: 'split',
    title: 'Atraindo o Fluxo Frio',
    subtitle: 'Argumentos implacáveis para o vendedor usar no convite presencial.',
    items: [
      {
        title: 'Voucher Combustível da Seleção',
        description: 'Distribuição agressiva de cupons de R$ 50 ou R$ 100 em combustível, limitados exclusivamente às primeiras [X] pessoas que agendarem e comparecerem fisicamente para um test-drive na semana.',
        icon: <Fuel className="w-8 h-8" />
      },
      {
        title: 'Avaliação "Camisa 10"',
        description: 'Garantia de supervalorização tabelada acima da média de mercado. O diferencial: só se aplica a qualquer carro usado que for trazido para avaliação FÍSICA em nossa loja durante o mês.',
        icon: <Award className="w-8 h-8" />
      }
    ]
  },
  {
    id: 'slide-3',
    layout: 'split',
    title: 'Família na Loja & Captação de Leads',
    subtitle: 'Eventos para quebrar o "gelo" e trazer quem ainda não estava focado em comprar.',
    items: [
      {
        title: 'Ponto Oficial de Figurinhas',
        description: 'Aos finais de semana, nosso showroom se transforma! Seremos ponto de troca oficial de figurinhas do álbum da Copa. Traz a família inteira, num ambiente sem pressão direta, onde podemos abordar e mostrar nossos modelos (como porta-malas espaçosos para pais).',
        icon: <BookOpen className="w-8 h-8" />
      },
      {
        title: 'Super Sorteio "Partiu Final"',
        description: 'Para inflar o banco de dados e as visitas: Todo cliente que visitar o showroom presencialmente e preencher a ficha de cadastro ganha um cupom para concorrer a uma TV de alta resolução ou Alexa!',
        icon: <Tv className="w-8 h-8" />
      }
    ]
  },
  {
    id: 'slide-4',
    layout: 'split',
    title: 'Curiosidade e Engajamento da Base',
    subtitle: 'Nostalgia e mistério trabalhando em favor do nosso caixa.',
    items: [
      {
        title: 'O Ingresso Premiado',
        description: 'Enviaremos para nossa base de ex-clientes um convite idêntico a um "Ingresso de Jogo". Isso desperta interesse imediato. Ele garante uma condição SECRETA que só é revelada se apresentarem o ingresso pessoalmente na recepção.',
        icon: <Ticket className="w-8 h-8" />
      },
      {
        title: 'Carro Mascote da Rodada',
        description: 'A cada semana, elegemos no pátio o "Mascote". Um veículo muito desejado que recebe um desconto violentamente agressivo. Porém, o detalhe: esse valor NÃO vai para a internet. O cliente é forçado a vir na loja para "descobrir".',
        icon: <CarFront className="w-8 h-8" />
      }
    ]
  },
  {
    id: 'slide-5',
    layout: 'split',
    title: 'Urgência e Fechamento Instantâneo',
    subtitle: 'Acabando com a objeção do "Vou pensar melhor até a semana que vem".',
    items: [
      {
        title: 'Bolão Interno de Clientes',
        description: 'Criamos um painel visual gigante no pátio. Quem faz uma visita deixa seu palpite de placa do jogo do Brasil. Quem acertar recebe prêmios automotivos (brindes/manutenção) na semana seguinte. Gera recorrência no showroom!',
        icon: <ClipboardList className="w-8 h-8" />
      },
      {
        title: 'Feirão "Prorrogação"',
        description: 'Plantão extendido nas vésperas dos jogos decisivos. Taxas ultra especiais de financiamento que entram em "contagem regressiva" real e terminam EXATAMENTE na hora do apito inicial do jogo. Senso máximo de escassez.',
        icon: <Clock className="w-8 h-8" />
      }
    ]
  },
  {
    id: 'outro',
    layout: 'outro',
    title: 'O Jogo Ganha-se no Campo!',
    subtitle: 'Usem essas 10 ferramentas de ataque. Chamem os clientes para a "festa"!',
    content: 'A publicidade atrai a atenção na internet, mas o test-drive e a emoção de entrar em um modelo zero só acontecem AQUI. Nossa meta é fechar gol a cada visita. Peguem o telefone, enviem os ingressos pelo zap, e lotem nosso showroom. Boa partida para nós!',
  }
];
