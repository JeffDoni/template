import type { Agent } from 'types/agents';

/** Resposta mockada para simular o agente no front (sem chamada real de modelo). */
export function mockAgentReply(agent: Agent, userMessage: string): string {
  const raw = userMessage.trim();
  if (!raw) return 'Escreva uma mensagem para começarmos.';

  const t = raw.toLowerCase();
  const bundle = `${agent.instructions}\n${agent.description}`.toLowerCase();
  const shortIntro = agent.description?.trim().split(/[.!?]\s/)[0] || `Sou o agente **${agent.name}**.`;

  if (/^(oi|ol[áa]|opa|eae|hey|hi)\b|^bom dia\b|^boa tarde\b|^boa noite\b/.test(t)) {
    return `${shortIntro} Em que posso te ajudar agora?`;
  }

  if (/obrigad|valeu|thanks/.test(t)) {
    return 'Por nada! Se precisar de mais alguma coisa, é só chamar.';
  }

  if (/sped|efd|ecd|ecf|declara[cç]/i.test(raw) || (bundle.includes('sped') && /obriga|entrega|prazo/i.test(t))) {
    return (
      '**[simulação]** Sobre obrigações acessórias e SPED: o cenário depende do fato gerador, do regime e do período. ' +
      'Em produção eu cruzaria isso com a base legal vigente e com os blocos corretos. ' +
      'Pode dizer se a dúvida é ICMS/IPI, PIS/COFINS, ECD ou ECF, e o estado da empresa?'
    );
  }

  if (/nota fiscal|nfe|nf-e|cupom|sat/i.test(raw)) {
    return (
      '**[simulação]** Para NF-e e documentos fiscais, preciso de contexto: operação interestadual ou interna, ' +
      'regime (Simples, presumido, real) e se há benefício fiscal. O que exatamente você precisa decidir?'
    );
  }

  if (/cliente|onboard|document|cnpj|contrato social/i.test(raw) || bundle.includes('onboarding')) {
    return (
      '**[simulação]** Para onboarding de clientes, costumo seguir um checklist: documentos societários, ' +
      'inscrições, procurações e alinhamento de contas a pagar/receber. Qual etapa está travando hoje?'
    );
  }

  if (/modelo|gpt|qual voc/i.test(t)) {
    return `Estou configurado (mock) com o perfil **${agent.name}**. O modelo associado nesta demonstração é apenas ilustrativo.`;
  }

  const excerpt =
    agent.instructions?.trim().slice(0, 280) || agent.description?.trim().slice(0, 280) || 'sem instruções longas cadastradas.';
  const hint = raw.length > 220 ? `${raw.slice(0, 220)}…` : raw;

  return [
    `Sobre: _“${hint}”_`,
    '',
    `Seguindo o papel de **${agent.name}**, eu priorizaria: ${excerpt}${(agent.instructions?.length ?? 0) > 280 ? '…' : ''}`,
    '',
    'Isso é apenas uma **simulação** no navegador. Para respostas definitivas, valide com o time contábil e com a legislação aplicável ao seu caso.'
  ].join('\n');
}
