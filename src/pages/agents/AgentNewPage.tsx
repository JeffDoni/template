import MainCard from 'components/MainCard';
import AgentQuickCreate from 'sections/agents/AgentQuickCreate';

export default function AgentNewPage() {
  return (
    <MainCard title="Novo agente" contentSX={{ p: { xs: 2, md: 3 } }}>
      <AgentQuickCreate />
    </MainCard>
  );
}
