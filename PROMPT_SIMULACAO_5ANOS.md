# Prompt de Estruturação: Sistema Tokenômico Completo Pavão com Simulação Multiagente de 5 Anos

## 📋 CONTEXTO E ESCOPO

Desenvolver um **sistema tokenômico e de governança completo** para o projeto Pavão, integrando-se ao código existente em `c:\Projects\Pavao\poder da comunidade`. O sistema deve simular **5 anos de operação** com múltiplos agentes autônomos operando de forma realista e rastreando KPIs de comportamento.

---

## 🎯 OBJETIVOS FINAIS

1. ✅ Banco de dados estruturado de moradores e comerciantes
2. ✅ Carteiras Web3 associadas a cada ator
3. ✅ NFT Pavão como identidade digital
4. ✅ Sistema de votação com Token Voz (VOZ)
5. ✅ Token de Governança (PAV) com ICO e mercado simulado
6. ✅ Simulação de 5 anos com dinâmica econômica emergente
7. ✅ Agentes autônomos com comportamentos realistas
8. ✅ Dashboard de KPIs e análises históricas

---

## 📐 ARQUITETURA DO SISTEMA

### Camada 1: Dados e Entidades
**Banco de Dados (Drizzle ORM - Expandir Schema Existente)**

```
Entidades Principais:
├── residents (moradores)
│   ├── id, name, email, walletAddress
│   ├── nftPavaoId, joinDate, profile_type
│   ├── reputation_score, activity_level
│   └── created_at, updated_at
│
├── merchants (comerciantes)
│   ├── id, name, CNPJEmail, walletAddress
│   ├── nftPavaoId, category, joinDate
│   ├── reputation_score, transaction_volume
│   └── created_at, updated_at
│
├── nft_pavao (NFT Digital)
│   ├── tokenId, owner_address, metadata_uri
│   ├── creation_date, tier (resident/merchant/founder)
│   └── attributes (participation_score, voting_power)
│
├── voz_tokens (Token de Voz)
│   ├── holder_address, balance, earned_date
│   ├── source (participation, voting, governance)
│   └── burn_transactions (quando usado em votação)
│
├── pav_tokens (Token PAV)
│   ├── holder_address, balance, acquisition_type
│   ├── acquisition_date, acquisition_price_usd
│   └── cost_basis (para simulação de ganho/perda)
│
├── projects (Projetos Propostos)
│   ├── id, title, description, proposer_address
│   ├── status (draft, voting, approved, rejected, completed)
│   ├── required_voz_tokens, allocation_pav
│   ├── voting_start, voting_end
│   └── final_votes_yes, final_votes_no, priority_ranking
│
├── voting_records (Registro de Votação)
│   ├── project_id, voter_address, voz_tokens_used
│   ├── vote (yes/no), timestamp
│   └── transaction_hash
│
├── market_simulation (Simulação de Mercado PAV)
│   ├── round_id (período de simulação)
│   ├── timestamp, price_usd, supply_circulating
│   ├── volume_traded, liquidity_pools
│   └── market_cap
│
├── agent_behaviors (Log de Comportamentos de Agentes)
│   ├── agent_id, round_id, action_type
│   ├── action_detail (json), outcome
│   ├── timestamp, kpi_impact
│   └── decision_rationale
│
├── ecosystem_state (Estado da Economia a Cada Round)
│   ├── round_id, timestamp
│   ├── total_voz_issued, total_pav_in_circulation
│   ├── total_participation_score
│   ├── resource_pool_balance, resource_allocation_log
│   ├── inflation_rate, velocity_of_money
│   └── governance_participation_rate
│
└── kpi_snapshots (KPIs Periódicos)
    ├── round_id, kpi_category, metric_name, metric_value
    └── agent_segment (moradores, merchants, whale_investors, etc)
```

### Camada 2: Contratos Inteligentes (Sugestão)

**Requisitos:**
- Smart contracts para minting de NFT Pavão
- Smart contracts para VOZ (mintagem, queimadura em votação)
- Smart contracts para PAV (ICO, swap, liquidez)
- Oracle de preço para simulação de mercado

**Tecnologias:**
- Solidity (Ethereum/EVM) ou Ink! (Substrate)
- Integração com o contrato existente em `contracts/PavaoContracts.sol`

### Camada 3: Backend Simulador (Node.js/Express - Expandir Servidor Existente)

**Novos Routers/Endpoints:**

```
POST   /api/simulate/initialize-ecosystem    # Criar dados iniciais
POST   /api/simulate/run-round                # Executar uma rodada (semana)
GET    /api/simulate/state/:round_id          # Estado do sistema numa rodada
GET    /api/simulate/kpis/summary             # Dashboard de KPIs
GET    /api/simulate/agent-behaviors/:agentId # Histórico de comportamentos
POST   /api/governance/create-project         # Criar proposta
POST   /api/governance/vote                   # Votar num projeto
GET    /api/governance/projects               # Listar projetos

POST   /api/market/trade                      # Simular trade de PAV
GET    /api/market/price-history              # Histórico de preços
GET    /api/market/orderbook                  # Book de preços

POST   /api/residents/register                # Onboarding de morador
POST   /api/merchants/register                # Onboarding de comerciante
GET    /api/portfolio/:walletAddress          # Portfolio completo

GET    /api/analytics/5year-report            # Relatório final de 5 anos
```

### Camada 4: Agentes Autônomos (Sistema Multiagente)

**Tipos de Agentes:**

1. **Residentes Ativos** (40% da população)
   - Participam em votações regularmente
   - Variam: conservadores, progressistas, especuladores
   - Comportamento: votam em projetos de infraestrutura, segurança, educação
   - VOZ: ganham por participação

2. **Residentes Passivos** (40% da população)
   - Participação mínima
   - Comportamento: ocasionalmente votam, acumulam VOZ

3. **Comerciantes** (15% da população)
   - Agentes de renda
   - Comportamento: votam em projetos que aumentem visibilidade, tráfego
   - VOZ: ganham por transações

4. **Speculadores/Investidores** (3% da população)
   - Entram pós-ICO do PAV
   - Comportamento: compram/vendem para lucro, não votam necessariamente
   - Dinâmica: pump and dump, whale manipulation

5. **Governança (1% da população)**
   - Fundadores, team
   - Comportamento: alocam recursos, ajustam parâmetros
   - Poder: veto limite, alocação de tesouro

6. **Oracle/Simulador de Mercado Externo**
   - Simula entrada de capital externo
   - Simula ciclos de bull/bear market
   - Introduz volatilidade baseada em eventos

**Comportamentos Programáveis por Agente:**
- Propensão a votar
- Tipo de voto preferido (projetos de infraestrutura vs. sociais vs. econômicos)
- Estratégia de holding/trading PAV
- Sensibilidade a preço (stop loss, take profit)
- Resposta a mudanças de governança

---

## 🔄 FLUXO DE SIMULAÇÃO (5 Anos = 260 Rodadas de Semanas)

### FASE 1: Inicialização (Semanas 1-4)

```
Semana 1:
├── Gerar população (1000 residentes + 200 comerciantes)
├── Mint NFTs Pavão para cada ator
├── Alocação inicial de reputação/score
└── Setup de carteiras e identidades

Semana 2-3:
├── Lançamento do Token VOZ
│  ├── Distribuição inicial (50% reserva, 50% earned)
│  ├── Setupmint rules (1 VOZ por participação + pontos)
│  └── Burn mechanism (usa VOZ para votar)
│
├── Criação de primeiros projetos (10-15)
│  ├── Infraestrutura (rua, praça, energia)
│  ├── Social (educação, saúde, cultura)
│  └── Econômico (marketplace, turismo)
│
└── Setup de votação dos primeiros projetos

Semana 4:
└── Apuração e alocação de recursos aos 3 vencedores
```

### FASE 2: Crescimento Econômico (Semanas 5-52)

```
Cada Semana:
├── Geração Automática de VOZ
│  ├── +1 VOZ por residente ativo (participação)
│  ├── +2 VOZ por comerciante (atividade econômica)
│  └── +Bônus por reputação/comportamento
│
├── Proposição de Novos Projetos (5-10 semanais)
│  ├── Variação de categorias
│  ├── Requisitos de VOZ variável
│  └── Período de votação: 2 semanas
│
├── Ciclo de Votação
│  ├── Simulação de participação (agentes votam)
│  ├── Cálculo de resultado
│  └── Registro de burn de VOZ
│
├── Alocação de Recursos (PAV)
│  ├── Pool de recursos = entrada de capital
│  ├── Distribuição segundo votação
│  ├── Alocação para tesouro (20%)
│  └── Fee para protocol (5%)
│
├── Dinâmica Econômica
│  ├── Comerciantes registram transações
│  ├── VOZ usados em economia local
│  ├── Impressão de dados de atividade
│  └── Atualização de reputação
│
└── Simulação de Mercado PAV (Semanas 5+, pós-ICO)
   ├── Entrada gradual de especuladores
   ├── Flutuação de preço (±5% a ±50% por semana)
   ├── Ordem book simulado
   ├── Histórico de preços
   └── KPIs: Volume, Liquidity, Market Cap
```

### FASE 3: ICO e Mercado PAV (Semana 13)

```
Semana 13 - Lançamento do PAV:

├── ICO Parameters:
│  ├── Total Supply: 10M PAV
│  ├── ICO Allocation: 30% (3M PAV)
│  ├── Price: US$ 0.10 por PAV
│  ├── Vesting: 3 meses linear
│  ├── Team/Treasury: 40% (locked 2 anos)
│  └── Community Rewards: 30% (earned)
│
├── ICO Execution:
│  ├── Whitelist: residentes + early adopters
│  ├── Hard cap: US$ 300k
│  ├── Soft cap: US$ 100k
│  ├── Duração: 2 semanas (Semanas 13-14)
│  └── Distribuição: Semanas 15-27
│
└── Pós-ICO:
   ├── Ativação de swap pool e trading
   ├── Agentes especuladores entram
   ├── Preço começar a flutuar
   └── Alocação de recursos começa (retirado do tesouro)
```

### FASE 4: Dinâmica Estável (Semanas 27-260)

```
Ciclo Repetido a Cada 4 Semanas (13 rodadas por ano):

Round Actions:
├── Ciclos de votação (2-3 projects por semana)
├── Execução de projetos aprovados
├── Alocação contínua de recursos
├── Flutuações de preço de PAV (baseadas em agentes)
├── Updates de reputação
├── KPI snapshots semanais
├── Comportamentos emergentes dos agentes
│
└── Eventos Exógenos (Monthly):
   ├── Entrada de novos residentes (churn: -2%, entrada: +3%)
   ├── Ciclos de bull/bear (30% chance, duração: 4-26 semanas)
   ├── Notícias positivas/negativas (boosts/dumps de 5-20%)
   ├── Votações de governance (ajustes de parâmetros)
   └── Auditorias e relatórios públicos
```

---

## 📊 KPIs A RASTREAR

### Nível 1: Eco-Sistema Geral

```
├── Crescimento
│  ├── Total Residents (target: 1,500)
│  ├── Total Merchants (target: 300)
│  ├── Total NFTs Minted
│  ├── VOZ Total Emitido
│  └── PAV Circulating Supply
│
├── Participação e Engajamento
│  ├── % Residentes votando por semana (target: 40-60%)
│  ├── % Comerciantes ativos (target: 70-80%)
│  ├── VOZ Média por residente
│  ├── Reputação Média do Ecossistema
│  └── Churn Rate (saída de atores)
│
├── Governança
│  ├── Projetos Propostos por Semana
│  ├── Taxa de Aprovação (%)
│  ├── Tempo Médio de Execução
│  ├── Satisfação c/ Alocação Recursos (encuesta periódica)
│  └── Distribuição de Votação (centralização vs. democracia)
│
├── Economia e Mercado
│  ├── PAV Price (semana 1 → final)
│  ├── Market Cap
│  ├── Volume Traded (semanal)
│  ├── Número de Transações
│  ├── Volatilidade (Sharpe Ratio, Drawdown Máximo)
│  ├── Liquidez (bid-ask spread médio)
│  └── Concentration (Gini coefficient dos holders)
│
├── Sustentabilidade
│  ├── Tesouro Remanescente (vs. alocado)
│  ├── Burn de VOZ vs. Emissão (deflação vs. inflação)
│  ├── Velocity of Money (como VOZ circula)
│  ├── Fee Revenue (acumulado)
│  └── Gastos vs. Receitas
│
└── Saúde da Rede
   ├── Número de nodes (metaphorical: atores únicos)
   ├── Conectividade (quem votou com quem)
   ├── Diversidade de Voto
   └── Resistência a 51% attack
```

### Nível 2: KPIs por Segmento de Agente

```
Para cada tipo de agente (residentes ativos/passivos, comerciantes, etc):

├── Comportamento Financeiro
│  ├── Saldo médio de VOZ
│  ├── Saldo médio de PAV
│  ├── Gain/Loss % em PAV (holders especuladores)
│  ├── Turnover de carteira (trading frequency)
│  └── Max Drawdown experimentado
│
├── Participação Governança
│  ├── Frequência de voto (% de propostas votadas)
│  ├── Taxa de sucesso de suas propostas
│  ├── Influência detectada (suas votações afetam resultado?)
│  └── Consenso vs. Dissensão
│
├── Reputação
│  ├── Score inicial vs. final
│  ├── Fatores que afetaram (votou? propôs? participou projetos?)
│  └── Peers reputation dado pelo agente
│
└── Bem-estar Econômico
   ├── Gain/Loss acumulado em USD (valor VOZ + PAV)
   ├── Índice de Gini do grupo
   └── Satisfação com direção do projeto (encuesta)
```

### Nível 3: Análise de Redes Sociais/Governança

```
├── Gráfico de Votação
│  ├── Quem votou junto quem (clustering)
│  ├── Detecção de cartéis
│  └── Influenciadores identificados
│
├── Propostas
│  ├── Distribuição de tipos (infra/social/econ)
│  ├── TTM (time to market) por tipo
│  ├── Taxa de sucesso por proponente tipo
│  └── Correlação: Preço PAV vs. Aprovações
│
└── Eventos
   ├── Quando houve "regime changes" (volatilidade shifts)
   ├── Impacto de eventos governança em preço
   └── Respostas do mercado a notícias
```

---

## 🚀 FASES DE IMPLEMENTAÇÃO

### **Sprint 1 (Semanas 1-2): Setup de BD e Schema**
- [ ] Expandir Drizzle schema conforme acima
- [ ] Criar migrations e seeders
- [ ] Setup de índices e relacionamentos
- [ ] Testes de performance com dados sintéticos

### **Sprint 2 (Semanas 3-4): APIs Base e Geração de Dados**
- [ ] Implementar endpoints `/api/simulate/initialize-ecosystem`
- [ ] Gerador de população sintética (1000+ residentes)
- [ ] Mint NFTs Pavão (integração com contrato existente)
- [ ] Endpoints de portfolio e wallet

### **Sprint 3 (Semanas 5-6): Sistema de VOZ e Votação**
- [ ] Smart contract de VOZ (minting, burning)
- [ ] Backend de votação e apuração
- [ ] Propostas de projetos (CRUD)
- [ ] Simulação de primeiro ciclo de votação

### **Sprint 4 (Semanas 7-8): Sistema de Agentes**
- [ ] Framework de agentes autônomos
- [ ] Programação de comportamentos por tipo de agente
- [ ] Engine de simulação por rodada
- [ ] Logger de comportamentos (agent_behaviors table)

### **Sprint 5 (Semanas 9-10): ICO e Mercado PAV**
- [ ] Smart contract PAV e ICO
- [ ] Backend de ICO (vendas, vesting, distribuição)
- [ ] Order book simulado e mecanismo de trading
- [ ] Simulador de preço (feeds sintéticos com volatilidade)

### **Sprint 6 (Semanas 11-12): KPIs e Dashboard**
- [ ] Engine de cálculo de KPIs (todas as categorias acima)
- [ ] Snapshots periódicos em `kpi_snapshots` table
- [ ] Frontend dashboard (React, Recharts para gráficos)
- [ ] Endpoints de análise `/api/analytics/*`

### **Sprint 7 (Semanas 13+): Simulação Completa e Validação**
- [ ] Executar simulação de 260 rodadas (5 anos)
- [ ] Validar emergência de comportamentos realistas
- [ ] Ajustes de parâmetros (inflation rate, PPV % de participação, etc)
- [ ] Gerar relatório final com análises e insights

---

## 🎲 DINÂMICA ECONÔMICA DETALHADA

### VOZ - Token de Voz (Governance)

**Emissão:**
```
Base Semanal por Residente:
├── Participativo: +1 VOZ (se votou em ≥1 proposta)
├── Bônus Reputação: +0.5 a +2 VOZ (conforme score)
├── Bônus Comerciante: +2 VOZ (se fez transações)
└── Bônus de Proposição: +5 VOZ (se propôs projeto aprovado)

Taxa de Emissão Anual:
├── Year 1: 10,000 VOZ/semana
├── Year 2: 9,000 VOZ/semana
├── Year 3-5: 8,000 VOZ/semana
└── Deflation: burn de VOZ ao votar (5-20 VOZ por voto)
```

**Burn Mechanism:**
```
Ao votar em proposta:
├── Residente Comum: -5 VOZ
├── Residente c/ score alto (>80): -3 VOZ (desconto loyal)
├── Residente c/ score baixo (<30): -10 VOZ (throttle)
└── Comerciante: -2 VOZ (importância econômica)

Burn total semanal = 500-1000 VOZ (equilibra emissão)
```

**Valor de Mercado:**
```
VOZ ≠ tradeable. É soulbound (não vende).
Funciona como "reputation token" + votação.
Pode ser "alugado" (delegation) para agentes confiáveis.
```

---

### PAV - Token Econômico (Utility + Value)

**Emissão e Distribuição:**

```
Total Supply: 10M PAV

Alocação:
├── ICO (30%): 3M PAV @ US$0.10 = US$300k hard cap
├── Community Rewards (30%): 3M PAV earned ao longo de 5 anos
├── Team/Treasury (20%): 2M PAV locked 2 anos
├── Ecosystem Incentives (15%): 1.5M PAV (para projetos aprovados)
└── Liquidity Pool (5%): 500k PAV (Uniswap/DEX)
```

**Preço e Mercado:**

```
Semana 0: Sem PAV
Semana 13-14: ICO @ US$0.10
Semana 15+: Trading começa

Simulação de Preço:
├── Fatores Fundamentais (40%):
│  ├── TVL (total value locked na governance)
│  ├── VOZ em circulação / PAV supply
│  ├── Velocidade de aprovação de projetos
│  └── Usuários ativos
│
├── Fatores Técnicos (30%):
│  ├── Moving averages (SMA 20, 50)
│  ├── Suporte/Resistência
│  ├── Volume
│  └── Volatilidade história
│
├── Fatores Comportamentais (20%):
│  ├── Sentimento de agentes (bullish/bearish)
│  ├── Whale movements (detecção)
│  ├── Media positiva/negativa (sintética)
│  └── Seasonality (crescimento vs. bear)
│
└── Fatores Exógenos (10%):
   ├── Entrada de novos capital externo
   ├── saída de DeFi yield (mercados concorrentes)
   ├── Eventos de governança
   └── Risco sistêmico global
```

**Dinâmica de Agente Especulador:**

```
Estratégia RSI:
├── Se RSI < 30: BUY 20-50% portfolio
├── Se RSI > 70: SELL 30-60% portfolio
├── HODL no meio

Gerenciamento de Risco:
├── Stop Loss: -15% do entry price
├── Take Profit: +50% do entry price
├── Max position size: 30% do portfólio

Rebalanceamento:
└── Semanal: ajusta posição baseado em P&L
```

**Alocação de Recursos:**

```
Quando projeto é aprovado:
├── 1. Remover PAV do tesouro (ecosystem fund)
├── 2. Lock durante execução (8 semanas típico)
├── 3. Liberar ao término se objetivos atingidos
├── 4. Restante volta ao tesouro

Regra:
├── Projetos aprovados alocam até 10k PAV cada
├── Max 50k PAV alocado por semana (evita esgotamento)
├── Min tesouro: 200k PAV nunca alocados
└── Fee: 5% da alocação para protocol
```

---

## 💾 ESTRUTURA DE DADOS (Exemplo Completo)

### Tabela: `agent_behaviors`

```json
{
  "id": 1001,
  "agent_id": "RES-0042",
  "round_id": 52,
  "week": 52,
  "timestamp": "2026-01-20T14:30:00Z",
  "action_type": "vote",
  "action_detail": {
    "project_id": "PROJ-126",
    "vote": "yes",
    "voz_tokens_burned": 5,
    "reasoning": "infrastructure_preference"
  },
  "outcome": "success",
  "kpi_impact": {
    "participation_score": +2,
    "reputation_change": +1,
    "voz_balance_after": 145
  },
  "decision_rationale": "Responded to RSI + VOZ balance > 100"
}
```

### Tabela: `kpi_snapshots`

```json
[
  {
    "round_id": 52,
    "week": 52,
    "timestamp": "2026-01-21T00:00:00Z",
    "kpi_category": "participation",
    "metric_name": "resident_voting_rate",
    "metric_value": 0.464,
    "agent_segment": "all_residents"
  },
  {
    "round_id": 52,
    "week": 52,
    "kpi_category": "market",
    "metric_name": "pav_price_usd",
    "metric_value": 0.287,
    "agent_segment": null
  },
  {
    "round_id": 52,
    "week": 52,
    "kpi_category": "governance",
    "metric_name": "projects_approved_week",
    "metric_value": 3,
    "agent_segment": null
  }
]
```

---

## 🎬 EXEMPLO DE EXECUÇÃO: UMA SEMANA

```
SIMULAÇÃO: Semana 52 (13 meses = pós-ICO, Y2)

10:00 - START ROUND
├─ Carregar estado anterior (week 51)
├─ VOZ emissão
│  ├─ +10,000 VOZ base semanal
│  ├─ +5% bonus agentes c/ score >70
│  └─ Total: 10,500 novos VOZ
├─ Saída/Entrada de Agentes
│  ├─ -15 residentes (churn 1.5%)
│  ├─ +20 residentes (crescimento)
│  ├─ +2 comerciantes
│  └─ Population: 1,047 residentes, 224 comerciantes

11:00 - PROPOSIÇÃO DE PROJETOS
├─ 6 residentes propõem novos projetos
│  ├─ "Parque Infantil Centro" (social, 5k PAV)
│  ├─ "Melhoria Iluminação Rua Y" (infra, 8k PAV)
│  ├─ "Workshop Empreendedorismo" (social, 3k PAV)
│  ├─ "Reforma Mercado Municipal" (infra, 12k PAV)
│  ├─ "Apoio MicroEmpresa" (economico, 6k PAV)
│  └─ "Festival de Rua" (cultural, 2k PAV)
│
├─ Setup Votação:
│  ├─ Voting period: +14 dias (até semana 54)
│  ├─ Requisitos VOZ: variável
│  └─ Quórum: ≥30% de residentes votam

14:00 - TRADING DE PAV
├─ Agentes especuladores agem:
│  ├─ Whale agent (10% supply) vende 1M PAV
│  ├─ Preço cai: US$0.282 → US$0.268 (-5%)
│  ├─ Volume: 2M PAV traded
│  ├─ Spread: 0.5%
│  └─ Event: "Big dump" registrado
├─ Resposta de agentes:
│  ├─ Retail investidores: panic sell (10%)
│  ├─ Long-term holders: hold (80%)
│  ├─ Oportunistas: buy dip (10%)
│  └─ Preço estabiliza em US$0.270

16:00 - VOTAÇÃO CONTÍNUA
├─ In-progress (votação de semanas anteriores):
│  ├─ "Creche Zona Sul" (vota até semana 51)
│  │  ├─ Votes: sim: 480, não: 120
│  │  ├─ Taxa: 53.3% (aprovada)
│  │  ├─ VOZ queimado: 600 * 5 VOZ avg = 3,000 VOZ
│  │  └─ Alocação: 7k PAV (reservado)
│  │
│  └─ "Novo Portal Web3" (vota até semana 52)
│     ├─ Votes em tempo real: sim: 320, não: 180
│     └─ Ainda 7 dias de votação

18:00 - EXECUÇÃO DE PROJETOS
├─ Projetos em execução:
│  ├─ "Reforma Praça Central" (iniciado semana 46)
│  │  ├─ Status: 75% completo
│  │  ├─ Gastos: 4.2k PAV / 5k alocado
│  │  ├─ Timeline: +2 semanas
│  │  └─ Alert: Custo overrun +10% (negociação de preços)
│  │
│  └─ "Educação Digital" (iniciado semana 48)
│     ├─ Status: 50% completo
│     ├─ Feedback: "Ótimo impacto" (survey 4.2/5)
│     └─ Budget: no-go preocupações

20:00 - KPI SNAPSHOTS
├─ Calcular e store todos KPIs:
│  ├─ participation_voting_rate: 48.2%
│  ├─ pav_price: US$0.270
│  ├─ pav_market_cap: US$2.7M
│  ├─ voz_total_supply: 467,200
│  ├─ voz_burned_week: 3,150
│  ├─ avg_reputation: 61.3
│  ├─ project_approval_rate: 65.5% (3/52 approved)
│  ├─ treasury_balance: 380k PAV
│  ├─ gini_wealth: 0.42 (moderadamente concentrado)
│  ├─ whale_concentration: 8.2% (top 5 holders)
│  ├─ agent_churn: 1.8%
│  └─ satisfaction_index: 72/100 (encuesta trimestral)

22:00 - END ROUND
├─ Log completo salvo na DB
├─ Triggers para eventos de interesse (preço extremo, aprovação inesperada)
├─ Próxima semana agendata
└─ Pronto para semana 53
```

---

## 🔍 VALIDAÇÕES E EMERGÊNCIAS ESPERADAS

### Cenários a Observar:

1. **Flash Crashes**: Se whale vende, preço cai >20%, pode trigger stop losses em cascata
2. **Governança Bloqueada**: Se participação cai <20%, sistema perde legitimidade
3. **Inflação de VOZ**: Se emissão > burn, VOZ perde poder, votação sofre
4. **Treasury Depletion**: Se gasta rápido demais, projetos param
5. **Concentração de Poder**: Se few agentes controlam votação
6. **Satisfação**: Pode cair se projetos não entregam ou agentes sentem "unfair"
7. **Atração de Whale**: Entrada de grande capital pode mudar dinâmica
8. **Ciclos de Hype**: Volatilidade > real value fundamentals

### Indicadores de Saúde:

```
🟢 SAUDÁVEL:
├─ Participação votação 50-70%
├─ Aprovação de projetos 50-70%
├─ Volatilidade PAV 5-20% semana
├─ Gini <0.5
├─ Churn <3% mês
└─ Satisfação >70/100

🟡 AVISO:
├─ Participação 30-50% ou >80%
├─ Aprovação <40% ou >80%
├─ Volatilidade >30% ou <2%
├─ Gini >0.6
├─ Churn 3-5%
└─ Satisfação 50-70

🔴 CRÍTICO:
├─ Participação <30%
├─ Aprovação <20%
├─ Volatilidade >50%
├─ Gini >0.75
├─ Churn >5%
└─ Satisfação <50
```

---

## 📈 DELIVERABLES FINAIS

```
Semana 260 (fim de ano 5):

Relatório Executivo (5year-report):
├─ Resumo de KPIs (início vs. fim)
├─ Evolução do Preço PAV (gráfico)
├─ Distribuição de Riqueza (Gini evolution)
├─ Participação em Governança (% semana)
├─ Projetos Executados (número e tipo)
├─ Agente Behavior Insights
│  ├─ Tipos de agentes que tiveram mais sucesso
│  ├─ Correlações entre comportamento e P&L
│  └─ Emergências inesperadas
├─ Recomendações de Governance Adjustments
│  ├─ Parâmetros que funcionaram bem
│  ├─ Parâmetros que falharam
│  └─ Ajustes para próximas fases
└─ Conclusão: Viabilidade do Ecosystem

Dashboards Interativos:
├─ Time series de todos KPIs (Recharts)
├─ Gráficos de Rede de Votação (D3.js)
├─ Heatmaps de Comportamento de Agentes
├─ Comparação de Cenários (simulação contrafactual)
└─ Exportação: CSV, JSON, PDF para stakeholders

Dados Públicos (blockchain/IPFS):
├─ Snapshot de estado final
├─ Merkle tree de todos os agentes
├─ Hashes de decisões (imutável)
└─ Certificados NFT para "participantes do experimento"
```

---

## 🛠️ STACK TÉCNICO (Recomendado)

```
Backend Expansion:
├─ Node.js + Express (já existe)
├─ Drizzle ORM (já existe)
├─ MySQL (já existe)
├─ TypeScript (já existe)
├─ tRPC (já existe, expandir routers)
├─ Zod (já existe, para validações)
└─ Bull (job queue para simulação async)

Frontend:
├─ React 19+ (já existe)
├─ TanStack Query (já existe)
├─ Recharts (gráficos KPIs)
├─ D3.js (redes de votação)
├─ Tailwind (já existe)
└─ Zustand (state management simulations)

Smart Contracts:
├─ Solidity (EVM)
├─ Hardhat/Truffle (testing)
├─ OpenZeppelin (templates)
└─ Integração com contrato existente

Simulação:
├─ Agentes: Node.js nativos (class-based)
├─ Ou: Python (se usar libraries como Mesa ou AnyLogic)
└─ Worker threads para paralelização

Data & Analytics:
├─ MySQL (histórico)
├─ Grafana (monitoring)
└─ Python (post-analysis com pandas, numpy)
```

---

## ✅ CHECKLIST DE IMPLEMENTAÇÃO

- [ ] **BD Schema expandido** (todas entidades acima)
- [ ] **Seeders de população** (1000+ agentes sintéticos)
- [ ] **NFT Pavão** (contrato + minting)
- [ ] **VOZ sistema** (contrato + emissão/queima)
- [ ] **Votação end-to-end** (proposta → votação → apuração)
- [ ] **PAV contrato e ICO** (contrato + fase de vendas)
- [ ] **Trading engine** (order book simulado)
- [ ] **Agentes autônomos** (6 tipos com comportamentos)
- [ ] **Simulação de 260 rounds** (5 anos)
- [ ] **KPI engine** (cálculo de todas métricas)
- [ ] **Dashboards React** (visualizações)
- [ ] **5-year report** (análise final)
- [ ] **Validação de números** (faz sentido economicamente?)
- [ ] **Tratamento de edge cases** (crashes, volatilidade extrema)
- [ ] **Documentação** (design docs, API docs, user guide)
- [ ] **Testes** (unit, integration, simulation validation)

---

## 📝 PRÓXIMOS PASSOS

1. **Revisar este prompt** com stakeholders (alinhamento?)
2. **Refinar parâmetros** (emissão VOZ, preços ICO, alocações)
3. **Priorizar sprints** (qual é MVP?)
4. **Alocar recursos** (dev, data eng, smart contract dev)
5. **Setup CI/CD** (testes automatizados da simulação)
6. **Definir success metrics** (o que significa "sucesso" da simulação?)

---

## 🎯 OBJETIVO FINAL

Criar um **sistema de governança tokenômico realista e emergente** que demonstre:
- ✅ Como comunidades podem auto-organizar-se com economia cripto
- ✅ Dinâmicas realistas de mercado (não utópico)
- ✅ Importância de desenho de incentivos corretos
- ✅ Riscos de concentração e manipulação
- ✅ Trajeto de 5 anos de crescimento (ou contração) orgânico

**Este é um experimento científico em economias digitais e governança descentralizada.**

---

**Versão:** 1.0  
**Data:** 2026-04-04  
**Status:** Aprovado para Implementação
