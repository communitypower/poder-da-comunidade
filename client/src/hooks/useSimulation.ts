import { trpc } from "@/lib/trpc";

// Simulation hooks
export const useInitializeEcosystem = () => {
  return trpc.simulate.initializeEcosystem.useMutation();
};

export const useRunRound = () => {
  return trpc.simulate.runRound.useMutation();
};

export const useRunBatch = () => {
  return trpc.simulate.runBatch.useMutation();
};

export const useRunAll = () => {
  return trpc.simulate.runAll.useMutation();
};

export const useGetSimulationStatus = () => {
  return trpc.simulate.getStatus.useQuery();
};

// Governance hooks
export const useCreateProject = () => {
  return trpc.governance.createProject.useMutation();
};

export const useGetProjects = () => {
  return trpc.governance.getProjects.useQuery();
};

export const useVote = () => {
  return trpc.governance.vote.useMutation();
};

// Market hooks
export const useGetMarketData = () => {
  return trpc.market.getData.useQuery();
};

export const useTrade = () => {
  return trpc.market.trade.useMutation();
};

// Analytics hooks
export const useGetKPIs = () => {
  return trpc.analytics.getKPIs.useQuery();
};

export const useGetAgentPortfolio = (agentId: string) => {
  return trpc.analytics.getAgentPortfolio.useQuery({ agentId });
};

export const useGetFiveYearReport = () => {
  return trpc.analytics.getFiveYearReport.useQuery();
};

// Events hooks
export const useGetEvents = () => {
  return trpc.events.getEvents.useQuery({ limit: 50 });
};

export const useGetEventTypes = () => {
  return trpc.events.getEventTypes.useQuery();
};

// Agents hooks
export const useGetAllAgents = (limit = 100, offset = 0) => {
  return trpc.agents.getAllAgents.useQuery({ limit, offset });
};

export const useGetAgentDetails = (agentId: string) => {
  return trpc.agents.getAgentDetails.useQuery({ agentId });
};

export const useGetAgentStats = () => {
  return trpc.agents.getAgentStats.useQuery();
};

// Export hooks
export const useExportEcosystemCsv = () => {
  return trpc.export.ecosystemCsv.useQuery();
};

export const useExportMarketCsv = () => {
  return trpc.export.marketCsv.useQuery();
};

export const useExportAgentsCsv = () => {
  return trpc.export.agentsCsv.useQuery();
};

export const useExportProjectsCsv = () => {
  return trpc.export.projectsCsv.useQuery();
};

export const useExportFullJson = () => {
  return trpc.export.fullJson.useQuery();
};

export const useExportReportData = () => {
  return trpc.export.reportData.useQuery();
};