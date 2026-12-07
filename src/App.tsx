// @ts-nocheck
import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import {
  Wallet,
  TrendingUp,
  ShieldCheck,
  Plus,
  Trash2,
  RotateCcw,
  Search,
  Filter,
  Target,
  AlertTriangle,
  Copy,
  Check,
  Edit3,
  Eye,
  EyeOff,
  Calendar,
  CreditCard,
  Building2,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  X,
  UploadCloud,
  FileText,
  Image as ImageIcon,
  ClipboardPaste,
  Loader2,
  Download,
  FolderUp,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

// ============================================================================
// CONFIGURAÇÕES, ORIGENS, CATEGORIAS E CONSTANTES DO CFO PESSOAL
// ============================================================================

const STORAGE_KEYS = {
  TRANSACTIONS: 'cfo_pessoal_tx_v2',
  GOALS: 'cfo_pessoal_goals_v2',
  DEMO_MODE: 'cfo_pessoal_demo_v2',
};

const AVAILABLE_MONTHS = [
  'Todos os Meses',
  'Novembro/2026',
  'Dezembro/2026',
  'Janeiro/2027',
  'Fevereiro/2027',
];

const IMPORT_ORIGIN_OPTIONS = [
  'Detectar Automaticamente',
  'Nubank (Cartão)',
  'Nubank (Conta)',
  'Itaú (Conta)',
  'Itaú (Cartão)',
  'Banco Inter',
  'Bradesco',
  'Santander',
  'C6 Bank',
  'Banco do Brasil',
  'Outro Banco/Cartão',
];

const CATEGORIES = [
  'Todas',
  'Entradas',
  'Essenciais Fixos',
  'Essenciais Variáveis',
  'Estilo de Vida',
  'Dívidas e Parcelamentos',
  'Metas e Projetos',
];

const ALL_EDITABLE_CATEGORIES = [
  'Entradas',
  'Essenciais Fixos',
  'Essenciais Variáveis',
  'Estilo de Vida',
  'Dívidas e Parcelamentos',
  'Metas e Projetos',
  'Ignorar - Pagamento Fatura',
  'Ignorar - Transferência Interna',
];

const CATEGORY_COLORS = {
  'Entradas': '#10b981', // Emerald 500
  'Essenciais Fixos': '#3b82f6', // Blue 500
  'Essenciais Variáveis': '#06b6d4', // Cyan 500
  'Estilo de Vida': '#f59e0b', // Amber 500
  'Dívidas e Parcelamentos': '#ef4444', // Red 500
  'Metas e Projetos': '#8b5cf6', // Violet 500
  'Ignorar - Pagamento Fatura': '#64748b',
  'Ignorar - Transferência Interna': '#64748b',
};

const ORIGIN_BADGE_STYLES = {
  'Nubank (Cartão)': 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  'Nubank (Conta)': 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
  'Itaú (Conta)': 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  'Itaú (Cartão)': 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  'Banco Inter': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  'Bradesco': 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  'Santander': 'bg-red-500/15 text-red-300 border-red-500/30',
  'C6 Bank': 'bg-slate-500/20 text-slate-200 border-slate-500/40',
  'Banco do Brasil': 'bg-yellow-500/15 text-yellow-300 border-yellow-500/30',
};

// ============================================================================
// BASE DE DADOS DEMO REALISTA (DEZEMBRO/2026) - 19 LANÇAMENTOS AUDITADOS
// ============================================================================
const INITIAL_DEMO_TRANSACTIONS = [
  {
    id: 'tx-1',
    monthRef: 'Dezembro/2026',
    date: '2026-12-01',
    cleanName: 'Salário Mensal CLT',
    rawDescription: 'TED SALARIO EMPRESA TECH SA',
    origin: 'Itaú (Conta)',
    category: 'Entradas',
    subcategory: 'Salário',
    amount: 9200.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-2',
    monthRef: 'Dezembro/2026',
    date: '2026-12-05',
    cleanName: '2ª Parcela 13º + Bônus Fim de Ano',
    rawDescription: 'CRED 13 SALARIO / PLR',
    origin: 'Itaú (Conta)',
    category: 'Entradas',
    subcategory: 'Renda Extra',
    amount: 3450.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-3',
    monthRef: 'Dezembro/2026',
    date: '2026-12-02',
    cleanName: 'QuintoAndar Aluguel + Condomínio',
    rawDescription: 'DEB AUT QUINTOANDAR SERVICOS',
    origin: 'Itaú (Conta)',
    category: 'Essenciais Fixos',
    subcategory: 'Moradia',
    amount: 2650.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-4',
    monthRef: 'Dezembro/2026',
    date: '2026-12-03',
    cleanName: 'Energia Elétrica + Fibra Internet',
    rawDescription: 'PAG BOLETO NEOENERGIA / VIVO FIBRA',
    origin: 'Itaú (Conta)',
    category: 'Essenciais Fixos',
    subcategory: 'Contas Casa',
    amount: 415.8,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-5',
    monthRef: 'Dezembro/2026',
    date: '2026-12-04',
    cleanName: 'Plano de Saúde Unimed',
    rawDescription: 'UNIMED NACIONAL COOP',
    origin: 'Itaú (Cartão)',
    category: 'Essenciais Fixos',
    subcategory: 'Saúde/Planos',
    amount: 589.9,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-6',
    monthRef: 'Dezembro/2026',
    date: '2026-12-04',
    cleanName: 'Assaí Atacadista (Compra do Mês)',
    rawDescription: 'SENDAS DISTRIBUIDORA ASSAI LJ42',
    origin: 'Nubank (Cartão)',
    category: 'Essenciais Variáveis',
    subcategory: 'Supermercado/Feira',
    amount: 942.5,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-7',
    monthRef: 'Dezembro/2026',
    date: '2026-12-06',
    cleanName: 'Posto Shell Combustível',
    rawDescription: 'AUTO POSTO AVENIDA LTDA',
    origin: 'Nubank (Cartão)',
    category: 'Essenciais Variáveis',
    subcategory: 'Transporte/Combustível',
    amount: 310.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-8',
    monthRef: 'Dezembro/2026',
    date: '2026-12-06',
    cleanName: 'Uber Viagens Urbanas',
    rawDescription: 'UBER *UBER *TRIP HELP.UBER.COM',
    origin: 'Nubank (Cartão)',
    category: 'Essenciais Variáveis',
    subcategory: 'Transporte/Uber',
    amount: 148.4,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-9',
    monthRef: 'Dezembro/2026',
    date: '2026-12-05',
    cleanName: 'Drogasil Farmácia',
    rawDescription: 'RAIA DROGASIL SA FL 0192',
    origin: 'Itaú (Cartão)',
    category: 'Essenciais Variáveis',
    subcategory: 'Farmácia',
    amount: 176.2,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-10',
    monthRef: 'Dezembro/2026',
    date: '2026-12-05',
    cleanName: 'iFood Delivery (6 pedidos)',
    rawDescription: 'IFD*IFOOD.COM.BR AGENCIA DE REST',
    origin: 'Nubank (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Restaurantes/iFood',
    amount: 564.9,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-11',
    monthRef: 'Dezembro/2026',
    date: '2026-12-06',
    cleanName: 'Outback Confraternização',
    rawDescription: 'PAG*OUTBACKSTEAKHOUSE',
    origin: 'Itaú (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Bares/Passeios',
    amount: 342.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-12',
    monthRef: 'Dezembro/2026',
    date: '2026-12-03',
    cleanName: 'Netflix + Spotify + Amazon Prime',
    rawDescription: 'DLOCAL*NETFLIX / SPOTIFYBR / AMAZONPRIME',
    origin: 'Nubank (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Streaming/Assinaturas',
    amount: 109.7,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-13',
    monthRef: 'Dezembro/2026',
    date: '2026-12-04',
    cleanName: 'Mercado Livre (Notebook / Monitor)',
    rawDescription: 'MP *MERCADOLIVRE PARC 02/06',
    origin: 'Nubank (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Compras/Eletrônicos',
    amount: 480.0,
    installmentCurrent: 2,
    installmentTotal: 6,
    ambiguous: false,
  },
  {
    id: 'tx-14',
    monthRef: 'Dezembro/2026',
    date: '2026-12-05',
    cleanName: 'Zara Presentes de Natal',
    rawDescription: 'ZARA BRASIL LTDA PARC 01/03',
    origin: 'Itaú (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Compras/Vestuário',
    amount: 290.0,
    installmentCurrent: 1,
    installmentTotal: 3,
    ambiguous: false,
  },
  {
    id: 'tx-15',
    monthRef: 'Dezembro/2026',
    date: '2026-12-07',
    cleanName: 'Acordo Parcelamento Cartão Antigo',
    rawDescription: 'ACORDO CREDITO PARC 04/08',
    origin: 'Itaú (Conta)',
    category: 'Dívidas e Parcelamentos',
    subcategory: 'Acordos/Empréstimos',
    amount: 450.0,
    installmentCurrent: 4,
    installmentTotal: 8,
    ambiguous: false,
  },
  {
    id: 'tx-16',
    monthRef: 'Dezembro/2026',
    date: '2026-12-06',
    cleanName: 'CDB Liquidez Diária (Reserva)',
    rawDescription: 'APLICACAO CDB DI 102% INTER',
    origin: 'Banco Inter',
    category: 'Metas e Projetos',
    subcategory: 'Reserva de Emergência',
    amount: 1500.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-17',
    monthRef: 'Dezembro/2026',
    date: '2026-12-07',
    cleanName: 'Caixinha Viagem Férias 2027',
    rawDescription: 'APLIC RDB CAIXINHA VIAGEM',
    origin: 'Nubank (Conta)',
    category: 'Metas e Projetos',
    subcategory: 'Viagens',
    amount: 600.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-18',
    monthRef: 'Dezembro/2026',
    date: '2026-12-05',
    cleanName: 'Pagamento Fatura Cartão Nubank',
    rawDescription: 'PAGTO BOLETO NU PAGAMENTOS SA',
    origin: 'Itaú (Conta)',
    category: 'Ignorar - Pagamento Fatura',
    subcategory: 'Anti-Duplicidade Fatura',
    amount: 2555.5,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
  {
    id: 'tx-19',
    monthRef: 'Dezembro/2026',
    date: '2026-12-06',
    cleanName: 'Pix Mesma Titularidade (Itaú -> Inter)',
    rawDescription: 'PIX TRANSF PROPRIA TITULARIDADE',
    origin: 'Itaú (Conta)',
    category: 'Ignorar - Transferência Interna',
    subcategory: 'Transferência Entre Contas',
    amount: 1500.0,
    installmentCurrent: null,
    installmentTotal: null,
    ambiguous: false,
  },
];

const INITIAL_GOALS = [
  {
    id: 'goal-1',
    title: 'Reserva de Emergência (6 meses)',
    current: 16500,
    target: 25000,
    color: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'goal-2',
    title: 'Quitação de Dívidas / Acordos',
    current: 1800,
    target: 3600,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'goal-3',
    title: 'Projeto Viagem de Férias',
    current: 3200,
    target: 6000,
    color: 'from-violet-500 to-fuchsia-400',
  },
  {
    id: 'goal-4',
    title: 'Meta de Sobra Mensal no Azul',
    current: 3080.6,
    target: 2500,
    color: 'from-amber-500 to-yellow-400',
  },
];

const SAMPLE_PASTE_TEXT = `02/12/2026 MP *MERCADOLIVRE PARC 03/06 R$ 320,00
03/12/2026 IFD*IFOOD.COM.BR R$ 89,90
04/12/2026 PAGAMENTO FATURA CARTAO NUBANK R$ 1.840,00
05/12/2026 PIX ENVIADO JOAO SILVA R$ 150,00
06/12/2026 DROGARIA SAO PAULO R$ 94,50`;

// ============================================================================
// UTILITÁRIOS DE FORMATAÇÃO, PARSERS LOCAIS E INTEGRAÇÃO GEMINI API
// ============================================================================

const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);

const formatDateBR = (isoDate) => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0].slice(2)}`;
};

const isIgnoredCategory = (cat) => Boolean(cat && cat.startsWith('Ignorar'));

const inferMonthRefFromISO = (isoDate, fallback = 'Dezembro/2026') => {
  if (!isoDate || !isoDate.includes('-')) return fallback;
  const [y, m] = isoDate.split('-');
  const monthNames = {
    '01': 'Janeiro',
    '02': 'Fevereiro',
    '03': 'Março',
    '04': 'Abril',
    '05': 'Maio',
    '06': 'Junho',
    '07': 'Julho',
    '08': 'Agosto',
    '09': 'Setembro',
    '10': 'Outubro',
    '11': 'Novembro',
    '12': 'Dezembro',
  };
  return monthNames[m] ? `${monthNames[m]}/${y}` : fallback;
};

// Leitor de arquivo para Base64 ou Texto
const fileToBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const fileToText = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsText(file, 'UTF-8');
  });

// Pré-parser rápido de OFX em texto legível para auditoria/IA
const extractOfxSummaryText = (ofxContent) => {
  const blocks = ofxContent.split(/<STMTTRN>/i).slice(1);
  if (blocks.length === 0) return ofxContent.slice(0, 25000);

  return blocks
    .map((block) => {
      const dt = (block.match(/<DTPOSTED>(\d{8})/i) || [])[1] || '';
      const amt = (block.match(/<TRNAMT>([-\d.,]+)/i) || [])[1] || '';
      const memo =
        (block.match(/<MEMO>([^<\r\n]+)/i) || [])[1] ||
        (block.match(/<NAME>([^<\r\n]+)/i) || [])[1] ||
        '';
      const formattedDate = dt
        ? `${dt.slice(0, 4)}-${dt.slice(4, 6)}-${dt.slice(6, 8)}`
        : '';
      return `${formattedDate} | ${memo.trim()} | ${amt}`;
    })
    .join('\n');
};

// Chamada à API Gemini com Exponential Backoff e JSON Schema Estruturado
async function extractTransactionsWithGemini({
  parts,
  originHint,
  monthHint,
}) {
  const apiKey = '';
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const systemPrompt = `Você é um CFO Pessoal e Auditor de Dados Financeiros Brasileiro.
Sua tarefa é extrair TODOS os lançamentos financeiros reais dos extratos (CSV, OFX, PDF), imagens/prints de faturas ou comprovantes enviados.

REGRAS OBRIGATÓRIAS:
1. ZERO INVENÇÃO: Extraia apenas transações reais presentes no documento/imagem/texto.
2. LIMPEZA DE NOMES: Em "cleanName", traduza códigos sujos de maquininha para nomes claros (ex: "MP *MERCADOLIVRE" -> "Mercado Livre", "IFD*IFOOD" -> "iFood Delivery", "SENDAS DISTRIBUIDORA" -> "Assaí Atacadista"). Mantenha o texto original em "rawDescription".
3. REGRA ANTI-DUPLICIDADE:
   - Pagamentos de fatura de cartão de crédito dentro de extrato de conta corrente (ex: "PAGTO FATURA", "PAGAMENTO CARTAO", "FATURA NUBANK/ITAU") DEVEM receber category = "Ignorar - Pagamento Fatura".
   - Transferências claramente entre contas da mesma titularidade ou resgates/aplicações neutras internas sem fim de meta devem receber category = "Ignorar - Transferência Interna".
4. CATEGORIAS OFICIAIS PERMITIDAS (use EXATAMENTE uma destas strings em "category"):
   - "Entradas" (Salários, Pix recebidos de clientes/terceiros, rendimentos, reembolsos)
   - "Essenciais Fixos" (Aluguel, condomínio, luz, água, internet, plano de saúde, faculdade/escola)
   - "Essenciais Variáveis" (Supermercado, feira, padaria básica, farmácia, combustível, Uber/99, transporte)
   - "Estilo de Vida" (Restaurantes, iFood, bares, lazer, streaming, compras online, roupas, estética)
   - "Dívidas e Parcelamentos" (Empréstimos, acordos bancários, IOF, juros, tarifas)
   - "Metas e Projetos" (Aplicações em CDB/Reserva de Emergência, Caixinhas de viagem, investimentos de objetivos)
   - "Ignorar - Pagamento Fatura"
   - "Ignorar - Transferência Interna"
5. VALOR POSITIVO: O campo "amount" deve ser SEMPRE um número positivo (ex: 149.90). A distinção entre entrada e saída vem de "category" ("Entradas" = entrada; demais = saída). Em faturas de cartão de crédito, compras são saídas (NÃO marque compras como Entradas mesmo que o valor apareça positivo na fatura). Estornos/créditos na fatura podem ser "Entradas" ou ignorados se forem pagamento da fatura anterior ("Ignorar - Pagamento Fatura").
6. PARCELAS: Se houver indicação de parcelamento (ex: "02/06", "Parc 2/6", "3 de 10"), preencha installmentCurrent = 2 e installmentTotal = 6. Caso contrário, retorne 0 em ambos.
7. AUDITORIA / DÚVIDA: Se um lançamento for um Pix para pessoa física sem contexto claro ou estiver parcialmente cortado/ambíguo, marque "ambiguous": true e explique brevemente em "ambiguityNote" (ex: "Pix para pessoa física sem descrição do motivo").
8. ORIGEM E DATA: Se o usuário indicou o banco "${originHint}" (e não for "Detectar Automaticamente"), use "${originHint}" em "origin". Caso contrário, detecte o banco/cartão pelo layout/texto (ex: "Nubank (Cartão)", "Itaú (Conta)", "Banco Inter", etc.). Formate "date" em YYYY-MM-DD usando o ano de "${monthHint}" caso o print mostre apenas dia/mês (ex: "05 DEZ" -> "2026-12-05").`;

  const payload = {
    contents: [
      {
        role: 'user',
        parts,
      },
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }],
    },
    generationConfig: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          detectedOrigin: { type: 'STRING' },
          transactions: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                date: { type: 'STRING' },
                cleanName: { type: 'STRING' },
                rawDescription: { type: 'STRING' },
                origin: { type: 'STRING' },
                category: { type: 'STRING' },
                subcategory: { type: 'STRING' },
                amount: { type: 'NUMBER' },
                installmentCurrent: { type: 'INTEGER' },
                installmentTotal: { type: 'INTEGER' },
                ambiguous: { type: 'BOOLEAN' },
                ambiguityNote: { type: 'STRING' },
              },
              required: [
                'date',
                'cleanName',
                'rawDescription',
                'origin',
                'category',
                'subcategory',
                'amount',
                'ambiguous',
              ],
            },
          },
        },
        required: ['transactions'],
      },
    },
  };

  const delays = [1000, 2000, 4000];
  let lastError = null;

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      const rawJson = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawJson) {
        throw new Error('Resposta vazia da IA.');
      }

      return JSON.parse(rawJson);
    } catch (err) {
      lastError = err;
      if (attempt < delays.length) {
        await new Promise((r) => setTimeout(r, delays[attempt]));
      }
    }
  }

  throw lastError || new Error('Não foi possível processar os arquivos agora.');
}

// Fallback local caso o usuário importe um CSV simples e ocorra falha de rede
function fallbackLocalCsvParse(text, originHint, monthHint) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) return [];

  const results = [];
  const sep = lines[0].includes(';') ? ';' : ',';

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(sep).map((c) => c.replace(/^"|"$/g, '').trim());
    if (cols.length < 2) continue;

    // Procura data e valor nas colunas
    const dateCol =
      cols.find((c) => /^\d{4}-\d{2}-\d{2}$/.test(c)) ||
      cols.find((c) => /^\d{2}\/\d{2}\/\d{4}$/.test(c)) ||
      '2026-12-07';

    let isoDate = dateCol;
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateCol)) {
      const [d, m, y] = dateCol.split('/');
      isoDate = `${y}-${m}-${d}`;
    }

    const numCol = [...cols]
      .reverse()
      .find((c) => /^-?\d+([.,]\d{1,2})?$/.test(c.replace(/\.(?=\d{3})/g, '')));
    if (!numCol) continue;

    const parsedVal = parseFloat(
      numCol.replace(/\.(?=\d{3})/g, '').replace(',', '.')
    );
    if (isNaN(parsedVal) || parsedVal === 0) continue;

    const descCol =
      cols.find((c) => c !== dateCol && c !== numCol && c.length > 2) ||
      'Lançamento CSV';

    const upper = descCol.toUpperCase();
    let category = parsedVal > 0 && upper.includes('SALARIO') ? 'Entradas' : 'Estilo de Vida';
    if (upper.includes('FATURA') || upper.includes('PAGAMENTO CARTAO')) {
      category = 'Ignorar - Pagamento Fatura';
    } else if (upper.includes('MERCADO') || upper.includes('ASSAI') || upper.includes('UBER')) {
      category = 'Essenciais Variáveis';
    } else if (upper.includes('ALUGUEL') || upper.includes('UNIMED') || upper.includes('ENERGIA')) {
      category = 'Essenciais Fixos';
    }

    results.push({
      id: `local-${Date.now()}-${i}`,
      monthRef: inferMonthRefFromISO(isoDate, monthHint),
      date: isoDate,
      cleanName: descCol,
      rawDescription: descCol,
      origin:
        originHint === 'Detectar Automaticamente'
          ? 'Importado CSV'
          : originHint,
      category,
      subcategory: 'Importado CSV',
      amount: Math.abs(parsedVal),
      installmentCurrent: null,
      installmentTotal: null,
      ambiguous: false,
      ambiguityNote: '',
    });
  }
  return results;
}

// ============================================================================
// COMPONENTE PRINCIPAL DO PLANEJADOR CFO PESSOAL
// ============================================================================
export default function App() {
  // Inicialização com Persistência LocalStorage
  const [isDemoMode, setIsDemoMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DEMO_MODE);
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [transactions, setTransactions] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
      return saved ? JSON.parse(saved) : INITIAL_DEMO_TRANSACTIONS;
    } catch {
      return INITIAL_DEMO_TRANSACTIONS;
    }
  });

  const [goals, setGoals] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GOALS);
      return saved ? JSON.parse(saved) : INITIAL_GOALS;
    } catch {
      return INITIAL_GOALS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.TRANSACTIONS,
        JSON.stringify(transactions)
      );
      localStorage.setItem(STORAGE_KEYS.GOALS, JSON.stringify(goals));
      localStorage.setItem(STORAGE_KEYS.DEMO_MODE, JSON.stringify(isDemoMode));
    } catch {
      // Silencioso caso storage esteja bloqueado
    }
  }, [transactions, goals, isDemoMode]);

  // Estados de Filtro Principal
  const [selectedMonth, setSelectedMonth] = useState('Dezembro/2026');
  const [selectedOrigin, setSelectedOrigin] = useState('Todos');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [showIgnored, setShowIgnored] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Estados da Central de Importação Direta no Topo
  const [isImporterExpanded, setIsImporterExpanded] = useState(true);
  const [importTab, setImportTab] = useState('files'); // 'files' | 'paste' | 'manual'
  const [importOrigin, setImportOrigin] = useState('Detectar Automaticamente');
  const [importMonth, setImportMonth] = useState('Dezembro/2026');
  const [isDragging, setIsDragging] = useState(false);
  const [queuedFiles, setQueuedFiles] = useState([]);
  const [pastedText, setPastedText] = useState('');
  const [isProcessingImport, setIsProcessingImport] = useState(false);
  const [importStatusMsg, setImportStatusMsg] = useState('');
  const [importErrorMsg, setImportErrorMsg] = useState('');

  // Estado da Auditoria Rápida Pré-Confirmação
  const [stagedTransactions, setStagedTransactions] = useState([]);
  const [replaceDemoOnConfirm, setReplaceDemoOnConfirm] = useState(true);

  // Refs de Inputs de Arquivo
  const fileInputRef = useRef(null);
  const backupInputRef = useRef(null);

  // Gráficos & Edições
  const [barChartTab, setBarChartTab] = useState('top5');
  const [editingGoalId, setEditingGoalId] = useState(null);
  const [goalForm, setGoalForm] = useState({ title: '', current: 0, target: 0 });
  const [isAddingGoal, setIsAddingGoal] = useState(false);
  const [newGoalForm, setNewGoalForm] = useState({
    title: '',
    current: '',
    target: '',
  });
  const [editingTxId, setEditingTxId] = useState(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Formulário Lançamento Manual Rápido
  const [newTx, setNewTx] = useState({
    date: '2026-12-07',
    cleanName: '',
    rawDescription: '',
    origin: 'Nubank (Cartão)',
    category: 'Estilo de Vida',
    subcategory: 'Geral',
    amount: '',
    installmentCurrent: '',
    installmentTotal: '',
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Origens dinâmicas baseadas nos lançamentos existentes + padrões
  const dynamicOrigins = useMemo(() => {
    const base = new Set([
      'Todos',
      'Nubank (Cartão)',
      'Nubank (Conta)',
      'Itaú (Conta)',
      'Itaú (Cartão)',
      'Banco Inter',
    ]);
    transactions.forEach((t) => {
      if (t.origin) base.add(t.origin);
    });
    return Array.from(base);
  }, [transactions]);

  // Meses dinâmicos baseados nos lançamentos + opções padrão
  const dynamicMonths = useMemo(() => {
    const set = new Set(AVAILABLE_MONTHS);
    transactions.forEach((t) => {
      if (t.monthRef) set.add(t.monthRef);
    });
    return Array.from(set);
  }, [transactions]);

  // ==========================================================================
  // LÓGICA DE FILTRAGEM E CÁLCULO DE KPIS (EXCLUINDO ANTI-DUPLICIDADE)
  // ==========================================================================
  const filteredByContext = useMemo(() => {
    return transactions.filter((tx) => {
      const txMonth = tx.monthRef || inferMonthRefFromISO(tx.date);
      const matchMonth =
        selectedMonth === 'Todos os Meses' || txMonth === selectedMonth;
      const matchOrigin =
        selectedOrigin === 'Todos' || tx.origin === selectedOrigin;
      const ignored = isIgnoredCategory(tx.category);

      if (ignored) {
        return matchMonth && matchOrigin;
      }

      const matchCategory =
        selectedCategory === 'Todas' || tx.category === selectedCategory;

      return matchMonth && matchOrigin && matchCategory;
    });
  }, [transactions, selectedMonth, selectedOrigin, selectedCategory]);

  const metrics = useMemo(() => {
    let totalIncomes = 0;
    let totalRealOutflows = 0;
    let totalPureExpenses = 0;
    let totalGoalsInvested = 0;
    let ignoredCount = 0;
    let ignoredAmount = 0;
    let futureCommitment = 0;

    filteredByContext.forEach((tx) => {
      if (isIgnoredCategory(tx.category)) {
        ignoredCount += 1;
        ignoredAmount += tx.amount;
        return;
      }

      if (tx.category === 'Entradas') {
        totalIncomes += tx.amount;
      } else {
        totalRealOutflows += tx.amount;
        if (tx.category === 'Metas e Projetos') {
          totalGoalsInvested += tx.amount;
        } else {
          totalPureExpenses += tx.amount;
        }
      }

      if (
        tx.installmentCurrent &&
        tx.installmentTotal &&
        tx.installmentTotal > tx.installmentCurrent
      ) {
        const remainingParcels = tx.installmentTotal - tx.installmentCurrent;
        futureCommitment += remainingParcels * tx.amount;
      }
    });

    const netBalance = totalIncomes - totalRealOutflows;
    const totalSavedWealth = netBalance + totalGoalsInvested;
    const savingsRate =
      totalIncomes > 0 ? (totalSavedWealth / totalIncomes) * 100 : 0;

    return {
      totalIncomes,
      totalRealOutflows,
      totalPureExpenses,
      totalGoalsInvested,
      netBalance,
      totalSavedWealth,
      savingsRate,
      ignoredCount,
      ignoredAmount,
      futureCommitment,
    };
  }, [filteredByContext]);

  // ==========================================================================
  // DADOS PARA GRÁFICOS (RECHARTS) & RAIO-X DO CFO
  // ==========================================================================
  const donutData = useMemo(() => {
    const map = {};
    filteredByContext.forEach((tx) => {
      if (tx.category === 'Entradas' || isIgnoredCategory(tx.category)) return;
      map[tx.category] = (map[tx.category] || 0) + tx.amount;
    });

    const total = Object.values(map).reduce((acc, v) => acc + v, 0);
    return Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
        percentage: total > 0 ? ((value / total) * 100).toFixed(1) : '0.0',
        color: CATEGORY_COLORS[name] || '#94a3b8',
      }))
      .sort((a, b) => b.value - a.value);
  }, [filteredByContext]);

  const barData = useMemo(() => {
    const validOutflows = filteredByContext.filter(
      (tx) => tx.category !== 'Entradas' && !isIgnoredCategory(tx.category)
    );

    if (barChartTab === 'top5') {
      return [...validOutflows]
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5)
        .map((tx) => ({
          name:
            tx.cleanName.length > 20
              ? tx.cleanName.slice(0, 19) + '…'
              : tx.cleanName,
          fullName: tx.cleanName,
          valor: tx.amount,
        }));
    } else {
      const originMap = {};
      validOutflows.forEach((tx) => {
        originMap[tx.origin] = (originMap[tx.origin] || 0) + tx.amount;
      });
      return Object.entries(originMap)
        .map(([name, valor]) => ({
          name: name.replace(' (Cartão)', ' 💳').replace(' (Conta)', ' 🏦'),
          fullName: name,
          valor,
        }))
        .sort((a, b) => b.valor - a.valor);
    }
  }, [filteredByContext, barChartTab]);

  const financialDrains = useMemo(() => {
    const expenseItems = filteredByContext.filter(
      (tx) =>
        tx.category !== 'Entradas' &&
        tx.category !== 'Metas e Projetos' &&
        !isIgnoredCategory(tx.category)
    );

    const bySubcat = {};
    expenseItems.forEach((tx) => {
      const key = `${tx.subcategory} (${tx.category})`;
      bySubcat[key] = {
        label: tx.subcategory || tx.cleanName,
        category: tx.category,
        total: (bySubcat[key]?.total || 0) + tx.amount,
      };
    });

    const sortedDrains = Object.values(bySubcat)
      .sort((a, b) => b.total - a.total)
      .slice(0, 3);

    const lifestyleExpenses = expenseItems
      .filter((tx) => tx.category === 'Estilo de Vida')
      .reduce((acc, tx) => acc + tx.amount, 0);

    return {
      top3: sortedDrains,
      lifestyleTotal: lifestyleExpenses,
      suggestedCut: lifestyleExpenses * 0.25,
    };
  }, [filteredByContext]);

  const tableTransactions = useMemo(() => {
    return transactions
      .filter((tx) => {
        const txMonth = tx.monthRef || inferMonthRefFromISO(tx.date);
        const matchMonth =
          selectedMonth === 'Todos os Meses' || txMonth === selectedMonth;

        const ignored = isIgnoredCategory(tx.category);
        if (ignored && !showIgnored) return false;

        const matchOrigin =
          selectedOrigin === 'Todos' || tx.origin === selectedOrigin;

        const matchCategory =
          selectedCategory === 'Todas' ||
          (ignored ? showIgnored : tx.category === selectedCategory);

        const term = searchTerm.trim().toLowerCase();
        const matchSearch =
          !term ||
          tx.cleanName.toLowerCase().includes(term) ||
          tx.rawDescription.toLowerCase().includes(term) ||
          (tx.subcategory || '').toLowerCase().includes(term) ||
          tx.category.toLowerCase().includes(term) ||
          tx.origin.toLowerCase().includes(term);

        return matchMonth && matchOrigin && matchCategory && matchSearch;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [
    transactions,
    selectedMonth,
    selectedOrigin,
    selectedCategory,
    showIgnored,
    searchTerm,
  ]);

  // ==========================================================================
  // FLUXO DE IMPORTAÇÃO DIRETA (CSV, OFX, PDF, PRINTS PNG/JPG/WEBP E TEXTO)
  // ==========================================================================
  const handleFilesSelected = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    const incoming = Array.from(fileList);
    setQueuedFiles((prev) => [...prev, ...incoming]);
    setImportErrorMsg('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) {
      handleFilesSelected(e.dataTransfer.files);
    }
  };

  const removeQueuedFile = (idx) => {
    setQueuedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const processDirectImport = async () => {
    setImportErrorMsg('');
    setIsProcessingImport(true);

    try {
      const parts = [];
      let rawCsvFallbackText = '';

      if (importTab === 'files') {
        if (queuedFiles.length === 0) {
          setImportErrorMsg(
            'Selecione ou arraste ao menos 1 extrato (CSV, OFX, PDF) ou print (PNG, JPG, WEBP).'
          );
          setIsProcessingImport(false);
          return;
        }

        setImportStatusMsg(
          `Lendo ${queuedFiles.length} arquivo(s) e aplicando IA Multimodal + Anti-Duplicidade...`
        );

        parts.push({
          text: `Extraia e audite os lançamentos destes arquivos. Mês de referência sugerido: ${importMonth}. Banco/Cartão selecionado pelo usuário: ${importOrigin}.`,
        });

        for (const file of queuedFiles) {
          const lower = file.name.toLowerCase();
          if (
            lower.endsWith('.csv') ||
            lower.endsWith('.txt') ||
            file.type === 'text/csv'
          ) {
            const txt = await fileToText(file);
            rawCsvFallbackText += '\n' + txt;
            parts.push({
              text: `\n--- ARQUIVO CSV (${file.name}) ---\n${txt.slice(
                0,
                40000
              )}`,
            });
          } else if (lower.endsWith('.ofx')) {
            const ofxTxt = await fileToText(file);
            const cleanedOfx = extractOfxSummaryText(ofxTxt);
            parts.push({
              text: `\n--- ARQUIVO OFX (${file.name}) ---\n${cleanedOfx.slice(
                0,
                40000
              )}`,
            });
          } else if (
            file.type.startsWith('image/') ||
            lower.endsWith('.png') ||
            lower.endsWith('.jpg') ||
            lower.endsWith('.jpeg') ||
            lower.endsWith('.webp') ||
            lower.endsWith('.pdf') ||
            file.type === 'application/pdf'
          ) {
            const b64 = await fileToBase64(file);
            const mimeType =
              file.type ||
              (lower.endsWith('.pdf') ? 'application/pdf' : 'image/png');
            parts.push({
              text: `Arquivo visual anexado: ${file.name}`,
            });
            parts.push({
              inlineData: {
                mimeType,
                data: b64,
              },
            });
          } else {
            const genericText = await fileToText(file);
            parts.push({
              text: `\n--- ARQUIVO (${file.name}) ---\n${genericText.slice(
                0,
                30000
              )}`,
            });
          }
        }
      } else if (importTab === 'paste') {
        if (!pastedText.trim()) {
          setImportErrorMsg(
            'Cole as linhas do seu extrato ou fatura antes de processar.'
          );
          setIsProcessingImport(false);
          return;
        }

        setImportStatusMsg(
          'Analisando texto colado, limpando nomes de maquininha e categorizando...'
        );
        parts.push({
          text: `Extraia todos os lançamentos financeiros do texto colado abaixo.\nMês de referência: ${importMonth}\nOrigem informada: ${importOrigin}\n\nTEXTO DO EXTRATO/FATURA:\n${pastedText}`,
        });
      }

      let normalized = [];

      try {
        const aiResult = await extractTransactionsWithGemini({
          parts,
          originHint: importOrigin,
          monthHint: importMonth,
        });

        const rawList = aiResult?.transactions || [];
        normalized = rawList.map((item, idx) => {
          const validCategory = ALL_EDITABLE_CATEGORIES.includes(item.category)
            ? item.category
            : 'Estilo de Vida';

          const finalOrigin =
            importOrigin !== 'Detectar Automaticamente'
              ? importOrigin
              : item.origin || aiResult?.detectedOrigin || 'Banco Importado';

          return {
            id: `imp-${Date.now()}-${idx}`,
            selected: true,
            monthRef: importMonth,
            date: item.date || '2026-12-07',
            cleanName: item.cleanName || item.rawDescription || 'Lançamento',
            rawDescription: item.rawDescription || item.cleanName || '',
            origin: finalOrigin,
            category: validCategory,
            subcategory: item.subcategory || 'Geral',
            amount: Math.abs(Number(item.amount) || 0),
            installmentCurrent:
              item.installmentCurrent > 0 ? item.installmentCurrent : null,
            installmentTotal:
              item.installmentTotal > 1 ? item.installmentTotal : null,
            ambiguous: Boolean(item.ambiguous),
            ambiguityNote: item.ambiguityNote || '',
          };
        });
      } catch (aiErr) {
        if (rawCsvFallbackText.trim()) {
          normalized = fallbackLocalCsvParse(
            rawCsvFallbackText,
            importOrigin,
            importMonth
          ).map((t) => ({ ...t, selected: true }));
        } else {
          throw aiErr;
        }
      }

      if (normalized.length === 0) {
        setImportErrorMsg(
          'Nenhum lançamento financeiro foi identificado. Verifique se o print/arquivo está legível.'
        );
      } else {
        setStagedTransactions(normalized);
        setReplaceDemoOnConfirm(isDemoMode);
        setQueuedFiles([]);
        if (importTab === 'paste') setPastedText('');
      }
    } catch (err) {
      setImportErrorMsg(
        'Não foi possível concluir a leitura automática deste arquivo. Tente novamente ou use CSV/Texto colado.'
      );
    } finally {
      setIsProcessingImport(false);
      setImportStatusMsg('');
    }
  };

  // Confirmação da Auditoria Pré-Importação
  const handleConfirmStagedImport = () => {
    const approved = stagedTransactions
      .filter((t) => t.selected && t.amount > 0)
      .map(({ selected, ...rest }) => rest);

    if (approved.length === 0) {
      setStagedTransactions([]);
      return;
    }

    if (isDemoMode && replaceDemoOnConfirm) {
      setTransactions(approved);
      setIsDemoMode(false);
    } else {
      setTransactions((prev) => [...approved, ...prev]);
      setIsDemoMode(false);
    }

    setSelectedMonth(importMonth);
    setSelectedOrigin('Todos');
    setSelectedCategory('Todas');
    setStagedTransactions([]);
    showToast(
      `${approved.length} lançamento(s) auditado(s) e consolidado(s) no seu painel!`
    );
  };

  const updateStagedItem = (id, patch) => {
    setStagedTransactions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  // ==========================================================================
  // DEMAIS HANDLERS (LIMPAR DEMO, BACKUP JSON/CSV, METAS, MANUAL)
  // ==========================================================================
  const handleClearDemo = () => {
    setTransactions([]);
    setStagedTransactions([]);
    setIsDemoMode(false);
    setSelectedOrigin('Todos');
    setSelectedCategory('Todas');
    setIsImporterExpanded(true);
    showToast('Dados de exemplo removidos! Pronto para importar seus extratos.');
  };

  const handleRestoreDemo = () => {
    setTransactions(INITIAL_DEMO_TRANSACTIONS);
    setGoals(INITIAL_GOALS);
    setIsDemoMode(true);
    setSelectedMonth('Dezembro/2026');
    setSelectedOrigin('Todos');
    setSelectedCategory('Todas');
    showToast('Modo Demonstração (Dezembro/2026) restaurado.');
  };

  const handleAddManualTransaction = (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(String(newTx.amount).replace(',', '.'));
    if (!newTx.cleanName || isNaN(numericAmount) || numericAmount <= 0) return;

    const created = {
      id: `tx-${Date.now()}`,
      monthRef: importMonth,
      date: newTx.date || '2026-12-07',
      cleanName: newTx.cleanName.trim(),
      rawDescription:
        newTx.rawDescription.trim() || newTx.cleanName.trim().toUpperCase(),
      origin: newTx.origin,
      category: newTx.category,
      subcategory: newTx.subcategory.trim() || 'Geral',
      amount: numericAmount,
      installmentCurrent: newTx.installmentCurrent
        ? parseInt(newTx.installmentCurrent, 10)
        : null,
      installmentTotal: newTx.installmentTotal
        ? parseInt(newTx.installmentTotal, 10)
        : null,
      ambiguous: false,
    };

    if (isDemoMode) {
      setTransactions((prev) => [created, ...prev]);
    } else {
      setTransactions((prev) => [created, ...prev]);
    }

    setNewTx({
      ...newTx,
      cleanName: '',
      rawDescription: '',
      amount: '',
      installmentCurrent: '',
      installmentTotal: '',
    });
    setSelectedMonth(importMonth);
    showToast('Lançamento adicionado com sucesso!');
  };

  const handleExportBackupJSON = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      isDemoMode,
      transactions,
      goals,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cfo-pessoal-backup-${new Date()
      .toISOString()
      .slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportCSV = () => {
    const header =
      'MesRef;Data;Estabelecimento;DescricaoOriginal;Origem;Categoria;Subcategoria;Valor;ParcelaAtual;TotalParcelas\n';
    const rows = transactions
      .map((t) =>
        [
          t.monthRef || '',
          t.date,
          `"${(t.cleanName || '').replace(/"/g, '""')}"`,
          `"${(t.rawDescription || '').replace(/"/g, '""')}"`,
          `"${t.origin || ''}"`,
          `"${t.category || ''}"`,
          `"${t.subcategory || ''}"`,
          String(t.amount).replace('.', ','),
          t.installmentCurrent || '',
          t.installmentTotal || '',
        ].join(';')
      )
      .join('\n');

    const blob = new Blob(['\uFEFF' + header + rows], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cfo-pessoal-lancamentos.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackupJSON = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const txt = await fileToText(file);
      const parsed = JSON.parse(txt);
      if (Array.isArray(parsed.transactions)) {
        setTransactions(parsed.transactions);
        if (Array.isArray(parsed.goals)) setGoals(parsed.goals);
        setIsDemoMode(Boolean(parsed.isDemoMode));
        showToast('Backup JSON restaurado com sucesso!');
      }
    } catch {
      showToast('Arquivo de backup JSON inválido.');
    }
    e.target.value = '';
  };

  const handleDeleteTx = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleUpdateTxCategory = (id, newCategory) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, category: newCategory, ambiguous: false } : t
      )
    );
    setEditingTxId(null);
  };

  const startEditingGoal = (goal) => {
    setEditingGoalId(goal.id);
    setGoalForm({
      title: goal.title,
      current: goal.current,
      target: goal.target,
    });
  };

  const saveGoalEdit = (id) => {
    setGoals((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              title: goalForm.title.trim() || g.title,
              current: Math.max(0, Number(goalForm.current) || 0),
              target: Math.max(1, Number(goalForm.target) || 1),
            }
          : g
      )
    );
    setEditingGoalId(null);
  };

  const handleCreateGoal = (e) => {
    e.preventDefault();
    if (!newGoalForm.title.trim()) return;
    const created = {
      id: `goal-${Date.now()}`,
      title: newGoalForm.title.trim(),
      current: Math.max(0, Number(newGoalForm.current) || 0),
      target: Math.max(1, Number(newGoalForm.target) || 1000),
      color: 'from-cyan-500 to-emerald-400',
    };
    setGoals((prev) => [...prev, created]);
    setNewGoalForm({ title: '', current: '', target: '' });
    setIsAddingGoal(false);
  };

  const handleDeleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    setEditingGoalId(null);
  };

  const shortMonthLabel = selectedMonth
    .replace('Dezembro/', 'Dez/')
    .replace('Novembro/', 'Nov/')
    .replace('Janeiro/', 'Jan/')
    .replace('Fevereiro/', 'Fev/');

  const annualHistoryLine = `${shortMonthLabel} | Entradas: ${formatBRL(
    metrics.totalIncomes
  )} | Saídas: ${formatBRL(metrics.totalRealOutflows)} | Saldo: ${formatBRL(
    metrics.netBalance
  )} | Poupança: ${metrics.savingsRate.toFixed(1)}%`;

  const handleCopyHistoryLine = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(annualHistoryLine);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    }
  };

  const isPositiveBalance = metrics.netBalance >= 0;

  // Contadores da Auditoria Pré-Confirmação
  const stagedStats = useMemo(() => {
    const selected = stagedTransactions.filter((t) => t.selected);
    const ignored = selected.filter((t) => isIgnoredCategory(t.category));
    const ambiguous = selected.filter((t) => t.ambiguous);
    return {
      total: stagedTransactions.length,
      selectedCount: selected.length,
      ignoredCount: ignored.length,
      ambiguousCount: ambiguous.length,
    };
  }, [stagedTransactions]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 pb-16">
      {/* TOAST DE FEEDBACK */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-semibold text-xs sm:text-sm shadow-2xl shadow-emerald-500/20">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* INPUT OCULTO PARA RESTAURAR BACKUP JSON */}
      <input
        ref={backupInputRef}
        type="file"
        accept=".json"
        onChange={handleImportBackupJSON}
        className="hidden"
      />

      {/* ====================================================================
          1. CABEÇALHO EXECUTIVO COM BOTÃO DE DESTAQUE DE IMPORTAÇÃO DIRETA
         ==================================================================== */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3.5">
            {/* Identidade */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30">
                  <Wallet className="w-5 h-5 text-emerald-400" />
                </div>
                <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-white">
                  CFO Pessoal <span className="text-slate-600">•</span>{' '}
                  Planejador Multi-Bancos
                </h1>

                {isDemoMode ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    Modo Demonstração
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Seus Dados Reais (Salvo no Navegador)
                  </span>
                )}
              </div>
            </div>

            {/* Ações Principais no Cabeçalho */}
            <div className="flex flex-wrap items-center gap-2">
              {/* Seletor de Mês */}
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3 py-2">
                <Calendar className="w-4 h-4 text-cyan-400 mr-2" />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="bg-transparent text-xs sm:text-sm font-semibold text-slate-200 focus:outline-none cursor-pointer"
                >
                  {dynamicMonths.map((m) => (
                    <option key={m} value={m} className="bg-slate-900">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              {/* BOTÃO DE DESTAQUE: IMPORTAR EXTRATOS / PRINTS */}
              <button
                onClick={() => {
                  setIsImporterExpanded((prev) => !prev);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-500 to-cyan-400 hover:from-emerald-400 hover:to-cyan-300 text-slate-950 transition shadow-lg shadow-emerald-500/20 cursor-pointer"
              >
                <UploadCloud className="w-4 h-4" />
                Importar Extratos / Prints
                {isImporterExpanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              {/* Limpar Exemplo / Começar do Zero */}
              <button
                onClick={handleClearDemo}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-rose-300 border border-slate-800 transition cursor-pointer"
                title="Apagar dados de exemplo para usar somente seus dados reais"
              >
                <Trash2 className="w-3.5 h-3.5 text-rose-400" />
                {isDemoMode ? 'Limpar Exemplo (Zerar)' : 'Zerar Tudo'}
              </button>

              {!isDemoMode && (
                <button
                  onClick={handleRestoreDemo}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                  Ver Demo
                </button>
              )}

              {/* Backup JSON & Exportar CSV */}
              <div className="inline-flex items-center rounded-xl bg-slate-900 border border-slate-800 p-0.5">
                <button
                  onClick={handleExportCSV}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  title="Exportar planilha CSV"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-400" />
                  CSV
                </button>
                <button
                  onClick={handleExportBackupJSON}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  title="Baixar Backup Completo JSON"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  Backup
                </button>
                <button
                  onClick={() => backupInputRef.current?.click()}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                  title="Importar Backup JSON salvo anteriormente"
                >
                  <FolderUp className="w-3.5 h-3.5 text-violet-400" />
                  Restaurar
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 space-y-6">
        {/* AVISO CLARO DE MODO DEMONSTRAÇÃO */}
        {isDemoMode && (
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-start sm:items-center gap-2.5 text-xs sm:text-sm text-amber-200">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong>Modo Demonstração (Dezembro/2026):</strong> Clique em{' '}
                <strong>"Limpar Exemplo (Zerar)"</strong> ou arraste seus
                arquivos na{' '}
                <strong>Central de Importação Direta abaixo</strong> para
                carregar seus extratos e prints reais.
              </span>
            </div>
            <button
              onClick={handleClearDemo}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 shrink-0 self-start sm:self-auto cursor-pointer"
            >
              Começar do Zero Agora
            </button>
          </div>
        )}

        {/* ====================================================================
            CENTRAL DE IMPORTAÇÃO DIRETA NO PLANEJADOR (DESTAQUE NO TOPO)
           ==================================================================== */}
        {isImporterExpanded && (
          <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/30 shadow-xl overflow-hidden">
            {/* Barra Superior da Central */}
            <div className="p-4 sm:p-5 border-b border-slate-800/90 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white flex flex-wrap items-center gap-2">
                    Central de Importação Direta no Planejador
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      IA Multimodal Gemini + Leitor CSV/OFX
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Envie PDFs, CSVs, OFX ou Prints de Faturas/Pix (PNG, JPG,
                    WEBP). A IA limpa nomes de maquininha, detecta parcelas e
                    aplica blindagem anti-duplicidade automaticamente.
                  </p>
                </div>
              </div>

              {/* Seletores de Origem e Mês de Referência para a Importação */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5">
                  <label className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Banco / Cartão de Origem
                  </label>
                  <select
                    value={importOrigin}
                    onChange={(e) => setImportOrigin(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-emerald-300 focus:outline-none cursor-pointer"
                  >
                    {IMPORT_ORIGIN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-slate-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5">
                  <label className="block text-[10px] uppercase tracking-wider text-slate-400">
                    Mês/Ano de Referência
                  </label>
                  <select
                    value={importMonth}
                    onChange={(e) => setImportMonth(e.target.value)}
                    className="bg-transparent text-xs font-semibold text-cyan-300 focus:outline-none cursor-pointer"
                  >
                    {AVAILABLE_MONTHS.filter((m) => m !== 'Todos os Meses').map(
                      (m) => (
                        <option key={m} value={m} className="bg-slate-900">
                          {m}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
            </div>

            {/* Abas de Método de Importação */}
            <div className="px-4 sm:px-5 pt-3 border-b border-slate-800/80 flex flex-wrap gap-2 bg-slate-950/40">
              <button
                onClick={() => setImportTab('files')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold border-b-2 transition cursor-pointer ${
                  importTab === 'files'
                    ? 'border-emerald-400 text-emerald-300 bg-slate-900/90'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                1. Arquivos & Prints (CSV, OFX, PDF, PNG/JPG)
              </button>

              <button
                onClick={() => setImportTab('paste')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold border-b-2 transition cursor-pointer ${
                  importTab === 'paste'
                    ? 'border-cyan-400 text-cyan-300 bg-slate-900/90'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <ClipboardPaste className="w-4 h-4" />
                2. Colar Texto do Extrato / Fatura
              </button>

              <button
                onClick={() => setImportTab('manual')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold border-b-2 transition cursor-pointer ${
                  importTab === 'manual'
                    ? 'border-violet-400 text-violet-300 bg-slate-900/90'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <Plus className="w-4 h-4" />
                3. Lançamento Manual Rápido
              </button>
            </div>

            {/* Conteúdo da Aba Selecionada */}
            <div className="p-4 sm:p-5">
              {/* ABA 1: DRAG & DROP DE ARQUIVOS E PRINTS */}
              {importTab === 'files' && (
                <div className="space-y-4">
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".csv,.ofx,.pdf,.png,.jpg,.jpeg,.webp,.txt"
                    onChange={(e) => {
                      handleFilesSelected(e.target.files);
                      e.target.value = '';
                    }}
                    className="hidden"
                  />

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition cursor-pointer ${
                      isDragging
                        ? 'border-emerald-400 bg-emerald-500/10'
                        : 'border-slate-700 hover:border-emerald-500/60 bg-slate-950/50 hover:bg-slate-950/80'
                    }`}
                  >
                    <div className="mx-auto w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-3">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <p className="text-sm sm:text-base font-bold text-white">
                      Arraste e solte seus Extratos ou Prints aqui, ou clique
                      para selecionar
                    </p>
                    <p className="text-xs text-slate-400 mt-1 max-w-2xl mx-auto">
                      Aceita múltiplos arquivos de uma só vez:{' '}
                      <strong className="text-slate-300">
                        CSV e OFX
                      </strong>{' '}
                      (Nubank, Itaú, Inter, Bradesco, Santander, C6, BB),{' '}
                      <strong className="text-slate-300">Faturas em PDF</strong>{' '}
                      e{' '}
                      <strong className="text-slate-300">
                        Prints de Tela (PNG, JPG, WEBP)
                      </strong>{' '}
                      de faturas abertas ou comprovantes Pix.
                    </p>
                  </div>

                  {/* Lista de Arquivos na Fila */}
                  {queuedFiles.length > 0 && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {queuedFiles.map((f, idx) => (
                          <div
                            key={`${f.name}-${idx}`}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200"
                          >
                            <FileText className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="max-w-[200px] truncate font-medium">
                              {f.name}
                            </span>
                            <span className="text-slate-500">
                              ({(f.size / 1024).toFixed(0)} KB)
                            </span>
                            <button
                              onClick={() => removeQueuedFile(idx)}
                              className="text-slate-400 hover:text-rose-400 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => setQueuedFiles([])}
                          disabled={isProcessingImport}
                          className="px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                        >
                          Limpar Fila
                        </button>
                        <button
                          onClick={processDirectImport}
                          disabled={isProcessingImport}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition shadow-lg shadow-emerald-500/20 cursor-pointer disabled:opacity-60"
                        >
                          {isProcessingImport ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              Processando com IA do CFO...
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" />
                              Extrair e Auditar {queuedFiles.length} Arquivo(s)
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ABA 2: COLAR TEXTO DO EXTRATO / FATURA */}
              {importTab === 'paste' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      Copie as linhas do aplicativo ou Internet Banking do seu
                      banco e cole abaixo:
                    </span>
                    <button
                      type="button"
                      onClick={() => setPastedText(SAMPLE_PASTE_TEXT)}
                      className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                    >
                      Preencher com exemplo de teste
                    </button>
                  </div>

                  <textarea
                    rows={5}
                    value={pastedText}
                    onChange={(e) => setPastedText(e.target.value)}
                    placeholder={`Exemplo:\n04/12/2026 MP *MERCADOLIVRE PARC 02/06 R$ 480,00\n05/12/2026 PAGTO FATURA CARTAO NUBANK R$ 2.555,50\n06/12/2026 IFD*IFOOD.COM.BR R$ 79,90`}
                    className="w-full rounded-xl bg-slate-950 border border-slate-800 focus:border-cyan-500/60 p-3.5 text-xs sm:text-sm font-mono text-slate-200 placeholder-slate-600 focus:outline-none"
                  />

                  <div className="flex justify-end">
                    <button
                      onClick={processDirectImport}
                      disabled={isProcessingImport}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition cursor-pointer disabled:opacity-60"
                    >
                      {isProcessingImport ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Analisando Lançamentos...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          Processar Texto com 1 Clique
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* ABA 3: LANÇAMENTO MANUAL RÁPIDO */}
              {importTab === 'manual' && (
                <form
                  onSubmit={handleAddManualTransaction}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
                >
                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Data
                    </label>
                    <input
                      type="date"
                      required
                      value={newTx.date}
                      onChange={(e) =>
                        setNewTx({ ...newTx, date: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Estabelecimento / Descrição
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Supermercado, Salário, iFood..."
                      value={newTx.cleanName}
                      onChange={(e) =>
                        setNewTx({ ...newTx, cleanName: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Banco / Cartão
                    </label>
                    <select
                      value={newTx.origin}
                      onChange={(e) =>
                        setNewTx({ ...newTx, origin: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      {IMPORT_ORIGIN_OPTIONS.filter(
                        (o) => o !== 'Detectar Automaticamente'
                      ).map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Categoria
                    </label>
                    <select
                      value={newTx.category}
                      onChange={(e) =>
                        setNewTx({ ...newTx, category: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      {ALL_EDITABLE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Valor (R$)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="150.00"
                      value={newTx.amount}
                      onChange={(e) =>
                        setNewTx({ ...newTx, amount: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="sm:col-span-2 lg:col-span-2">
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Subcategoria
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Moradia, Delivery, Salário..."
                      value={newTx.subcategory}
                      onChange={(e) =>
                        setNewTx({ ...newTx, subcategory: e.target.value })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Parcela Atual (Opc.)
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ex: 2"
                      value={newTx.installmentCurrent}
                      onChange={(e) =>
                        setNewTx({
                          ...newTx,
                          installmentCurrent: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] text-slate-400 mb-1">
                      Total Parcelas (Opc.)
                    </label>
                    <input
                      type="number"
                      min="1"
                      placeholder="Ex: 6"
                      value={newTx.installmentTotal}
                      onChange={(e) =>
                        setNewTx({
                          ...newTx,
                          installmentTotal: e.target.value,
                        })
                      }
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-violet-500 hover:bg-violet-400 text-slate-950 transition cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      Adicionar ao Mês ({importMonth})
                    </button>
                  </div>
                </form>
              )}

              {/* Status de Processamento ou Erro */}
              {isProcessingImport && importStatusMsg && (
                <div className="mt-4 rounded-xl bg-cyan-500/10 border border-cyan-500/30 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-cyan-200">
                  <Loader2 className="w-4 h-4 animate-spin text-cyan-400 shrink-0" />
                  <span>{importStatusMsg}</span>
                </div>
              )}

              {importErrorMsg && (
                <div className="mt-4 rounded-xl bg-rose-500/10 border border-rose-500/30 px-4 py-3 flex items-center justify-between gap-3 text-xs sm:text-sm text-rose-200">
                  <span>{importErrorMsg}</span>
                  <button
                    onClick={() => setImportErrorMsg('')}
                    className="text-rose-300 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* ==============================================================
                  PASSO 1 INTEGRADO: TELA DE AUDITORIA RÁPIDA PRÉ-CONFIRMAÇÃO
                 ============================================================== */}
              {stagedTransactions.length > 0 && (
                <div className="mt-5 rounded-2xl bg-slate-950 border-2 border-cyan-500/50 overflow-hidden shadow-2xl">
                  <div className="p-4 bg-gradient-to-r from-cyan-950/60 to-slate-900 border-b border-slate-800 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-cyan-500 text-slate-950">
                          AUDITORIA RÁPIDA PRÉ-CONFIRMAÇÃO
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-white">
                          {stagedStats.total} lançamento(s) extraídos para{' '}
                          {importMonth}
                        </h3>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1 text-cyan-300">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {stagedStats.ignoredCount} marcados como
                          Anti-Duplicidade
                        </span>
                        {stagedStats.ambiguousCount > 0 && (
                          <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                            <HelpCircle className="w-3.5 h-3.5" />
                            {stagedStats.ambiguousCount} item(ns) com dúvida /
                            Pix ambíguo (destacados em amarelo para revisar)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {isDemoMode && (
                        <label className="inline-flex items-center gap-2 text-xs text-amber-200 bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 rounded-xl cursor-pointer">
                          <input
                            type="checkbox"
                            checked={replaceDemoOnConfirm}
                            onChange={(e) =>
                              setReplaceDemoOnConfirm(e.target.checked)
                            }
                            className="rounded accent-emerald-500"
                          />
                          Substituir dados de exemplo pelos meus dados reais
                        </label>
                      )}

                      <button
                        onClick={() => setStagedTransactions([])}
                        className="px-3 py-2 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
                      >
                        Descartar
                      </button>

                      <button
                        onClick={handleConfirmStagedImport}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20 cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                        Confirmar {stagedStats.selectedCount} Lançamentos
                      </button>
                    </div>
                  </div>

                  <div className="max-h-96 overflow-y-auto divide-y divide-slate-800/80">
                    {stagedTransactions.map((item) => {
                      const ignored = isIgnoredCategory(item.category);
                      return (
                        <div
                          key={item.id}
                          className={`p-3 sm:px-4 flex flex-col lg:flex-row lg:items-center gap-3 text-xs ${
                            item.ambiguous
                              ? 'bg-amber-500/10'
                              : ignored
                              ? 'bg-slate-900/60 opacity-80'
                              : 'bg-slate-950'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 lg:w-5/12">
                            <input
                              type="checkbox"
                              checked={item.selected}
                              onChange={(e) =>
                                updateStagedItem(item.id, {
                                  selected: e.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded accent-emerald-500 cursor-pointer shrink-0"
                            />
                            <span className="font-mono text-slate-400 shrink-0">
                              {formatDateBR(item.date)}
                            </span>
                            <div className="min-w-0 flex-1">
                              <input
                                type="text"
                                value={item.cleanName}
                                onChange={(e) =>
                                  updateStagedItem(item.id, {
                                    cleanName: e.target.value,
                                  })
                                }
                                className="w-full bg-slate-900/90 border border-slate-800 rounded-lg px-2 py-1 text-xs font-semibold text-white"
                              />
                              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                <span className="text-[10px] font-mono text-slate-500 truncate">
                                  {item.rawDescription}
                                </span>
                                {item.installmentCurrent &&
                                  item.installmentTotal && (
                                    <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-bold">
                                      Parc {item.installmentCurrent}/
                                      {item.installmentTotal}
                                    </span>
                                  )}
                                {ignored && (
                                  <span className="px-1.5 py-0.5 rounded bg-cyan-500/15 text-cyan-300 text-[10px] font-semibold">
                                    Blindagem Anti-Duplicidade
                                  </span>
                                )}
                                {item.ambiguous && (
                                  <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-200 text-[10px] font-semibold">
                                    Revisar:{' '}
                                    {item.ambiguityNote ||
                                      'Identifique a categoria deste Pix/Lançamento'}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 lg:w-7/12 justify-between lg:justify-end">
                            <input
                              type="text"
                              value={item.origin}
                              onChange={(e) =>
                                updateStagedItem(item.id, {
                                  origin: e.target.value,
                                })
                              }
                              className="w-32 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs text-slate-200"
                            />

                            <select
                              value={item.category}
                              onChange={(e) =>
                                updateStagedItem(item.id, {
                                  category: e.target.value,
                                  ambiguous: false,
                                })
                              }
                              className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-cyan-300 font-medium"
                            >
                              {ALL_EDITABLE_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>

                            <div className="font-bold text-right w-28 text-slate-100">
                              {formatBRL(item.amount)}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* ====================================================================
            2. CARDS DE KPI PRINCIPAIS (BLINDADOS CONTRA DUPLICIDADE)
           ==================================================================== */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Card 1: Entradas Totais */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between hover:border-emerald-500/30 transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Entradas Totais
              </span>
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-400">
                {formatBRL(metrics.totalIncomes)}
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Salário, renda extra, reembolsos e rendimentos
              </p>
            </div>
          </div>

          {/* Card 2: Saídas Reais Consolidadas */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between hover:border-rose-500/30 transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Saídas Reais Totais
              </span>
              <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
                <ArrowDownRight className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-bold text-rose-400">
                {formatBRL(metrics.totalRealOutflows)}
              </div>
              <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>
                  {metrics.ignoredCount} itens anti-duplicidade ignorados (
                  {formatBRL(metrics.ignoredAmount)})
                </span>
              </p>
            </div>
          </div>

          {/* Card 3: Saldo Líquido + Taxa de Economia */}
          <div
            className={`rounded-2xl p-5 flex flex-col justify-between border transition ${
              isPositiveBalance
                ? 'bg-gradient-to-br from-emerald-950/50 via-slate-900 to-cyan-950/40 border-emerald-500/40'
                : 'bg-gradient-to-br from-rose-950/50 via-slate-900 to-slate-900 border-rose-500/40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Saldo Líquido ({selectedMonth})
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide ${
                  isPositiveBalance
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                }`}
              >
                {isPositiveBalance ? 'NO AZUL' : 'NO VERMELHO'}
              </span>
            </div>
            <div className="mt-3">
              <div
                className={`text-2xl sm:text-3xl font-extrabold ${
                  isPositiveBalance ? 'text-cyan-300' : 'text-rose-400'
                }`}
              >
                {formatBRL(metrics.netBalance)}
              </div>
              <p className="text-xs text-slate-300/90 mt-1.5">
                Taxa de Economia Real:{' '}
                <strong className="text-emerald-300">
                  {metrics.savingsRate.toFixed(1)}%
                </strong>{' '}
                ({formatBRL(metrics.totalSavedWealth)} c/ metas)
              </p>
            </div>
          </div>

          {/* Card 4: Comprometimento Futuro (Parcelas) */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col justify-between hover:border-amber-500/30 transition">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Comprometimento Futuro
              </span>
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3">
              <div className="text-2xl sm:text-3xl font-bold text-amber-300">
                {formatBRL(metrics.futureCommitment)}
              </div>
              <p className="text-xs text-slate-400 mt-1.5">
                Total já comprometido nos próximos meses com parcelas ativas
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            3. FILTROS DINÂMICOS CLICÁVEIS (ORIGEM & CATEGORIAS)
           ==================================================================== */}
        <section className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Filter className="w-4 h-4 text-cyan-400" />
              <span>Filtros Dinâmicos por Banco/Cartão e Categoria</span>
            </div>

            <button
              onClick={() => setShowIgnored((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                showIgnored
                  ? 'bg-slate-800 text-cyan-300 border-cyan-500/40'
                  : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {showIgnored ? (
                <Eye className="w-3.5 h-3.5" />
              ) : (
                <EyeOff className="w-3.5 h-3.5" />
              )}
              Mostrar Ignorados (Anti-Duplicidade)
            </button>
          </div>

          {/* Filtro por Banco / Cartão */}
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> Banco / Cartão:
            </span>
            <div className="flex flex-wrap gap-2">
              {dynamicOrigins.map((origin) => {
                const active = selectedOrigin === origin;
                return (
                  <button
                    key={origin}
                    onClick={() => setSelectedOrigin(origin)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                      active
                        ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-md shadow-cyan-500/10'
                        : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    {origin}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtro pelas 6 Categorias Oficiais */}
          <div className="space-y-1.5">
            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5" /> Categoria Oficial:
            </span>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                const dotColor = CATEGORY_COLORS[cat];
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                      active
                        ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/10'
                        : 'bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    {dotColor && (
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{
                          backgroundColor: active ? '#020617' : dotColor,
                        }}
                      />
                    )}
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ====================================================================
            4. GRÁFICOS INTERATIVOS LADO A LADO (ROSCA + BARRAS)
           ==================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Gráfico de Rosca */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col">
            <div className="mb-4">
              <h2 className="text-base font-bold text-white">
                Distribuição por Categoria Principal
              </h2>
              <p className="text-xs text-slate-400">
                Percentual real das saídas sem duplicar pagamentos de faturas
              </p>
            </div>

            {donutData.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-slate-500">
                Nenhuma saída registrada neste filtro.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-4 flex-1">
                <div className="sm:col-span-6 h-60">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={donutData}
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={86}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {donutData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.color}
                            stroke="transparent"
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        formatter={(value, name, props) => [
                          `${formatBRL(value)} (${props.payload.percentage}%)`,
                          name,
                        ]}
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: '#334155',
                          borderRadius: '12px',
                          color: '#f8fafc',
                          fontSize: '12px',
                        }}
                        itemStyle={{ color: '#f8fafc' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="sm:col-span-6 space-y-2.5">
                  {donutData.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-xs bg-slate-950/60 border border-slate-800/80 rounded-xl px-3 py-2"
                    >
                      <div className="flex items-center gap-2 truncate pr-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="text-slate-200 font-medium truncate">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold text-white">
                          {formatBRL(item.value)}
                        </span>
                        <span className="text-slate-400 ml-1.5">
                          ({item.percentage}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Gráfico de Barras */}
          <div className="rounded-2xl bg-slate-900/90 border border-slate-800 p-5 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div>
                <h2 className="text-base font-bold text-white">
                  Top 5 Gastos vs Comparativo Multi-Bancos
                </h2>
                <p className="text-xs text-slate-400">
                  Alterne entre maiores lançamentos ou concentração por cartão
                </p>
              </div>

              <div className="inline-flex rounded-xl bg-slate-950 p-1 border border-slate-800 self-start">
                <button
                  onClick={() => setBarChartTab('top5')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    barChartTab === 'top5'
                      ? 'bg-slate-800 text-cyan-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Top 5 Gastos
                </button>
                <button
                  onClick={() => setBarChartTab('origins')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    barChartTab === 'origins'
                      ? 'bg-slate-800 text-cyan-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Por Banco / Cartão
                </button>
              </div>
            </div>

            {barData.length === 0 ? (
              <div className="h-64 flex items-center justify-center text-sm text-slate-500">
                Sem dados para exibir no gráfico de barras.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={barData}
                    layout="vertical"
                    margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#1e293b"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      tickFormatter={(v) => `R$${v}`}
                      stroke="#64748b"
                      fontSize={11}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={135}
                      stroke="#cbd5e1"
                      fontSize={11}
                    />
                    <RechartsTooltip
                      formatter={(value) => [formatBRL(value), 'Total']}
                      labelFormatter={(label, payload) =>
                        payload?.[0]?.payload?.fullName || label
                      }
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        borderColor: '#334155',
                        borderRadius: '12px',
                        color: '#f8fafc',
                        fontSize: '12px',
                      }}
                    />
                    <Bar
                      dataKey="valor"
                      fill="#06b6d4"
                      radius={[0, 8, 8, 0]}
                      barSize={22}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </section>

        {/* ====================================================================
            5. RASTREADOR DE METAS (EDITÁVEL + NOVA META) & RAIO-X DO CFO
           ==================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Rastreador de Metas */}
          <div className="lg:col-span-7 rounded-2xl bg-slate-900/90 border border-slate-800 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-emerald-400" />
                <div>
                  <h2 className="text-base font-bold text-white">
                    Rastreador de Metas e Projetos
                  </h2>
                  <p className="text-xs text-slate-400">
                    Clique em qualquer meta para editar valores ou crie uma nova
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsAddingGoal((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Nova Meta
              </button>
            </div>

            {isAddingGoal && (
              <form
                onSubmit={handleCreateGoal}
                className="rounded-xl bg-slate-950 border border-emerald-500/40 p-3.5 grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end"
              >
                <div className="sm:col-span-2">
                  <label className="block text-[10px] text-slate-400 mb-1">
                    Nome da Meta
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Quitar Empréstimo / Trocar Carro"
                    value={newGoalForm.title}
                    onChange={(e) =>
                      setNewGoalForm({ ...newGoalForm, title: e.target.value })
                    }
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">
                    Valor Atual (R$)
                  </label>
                  <input
                    type="number"
                    placeholder="0"
                    value={newGoalForm.current}
                    onChange={(e) =>
                      setNewGoalForm({
                        ...newGoalForm,
                        current: e.target.value,
                      })
                    }
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 mb-1">
                    Alvo Final (R$)
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      required
                      placeholder="5000"
                      value={newGoalForm.target}
                      onChange={(e) =>
                        setNewGoalForm({
                          ...newGoalForm,
                          target: e.target.value,
                        })
                      }
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 cursor-pointer"
                    >
                      OK
                    </button>
                  </div>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {goals.map((goal) => {
                const pct = Math.min(
                  100,
                  Math.round((goal.current / goal.target) * 100)
                );
                const isEditing = editingGoalId === goal.id;

                return (
                  <div
                    key={goal.id}
                    onClick={() => !isEditing && startEditingGoal(goal)}
                    className={`rounded-xl bg-slate-950/70 border p-4 transition ${
                      isEditing
                        ? 'border-cyan-500/60'
                        : 'border-slate-800 hover:border-slate-700 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-slate-200">
                        {goal.title}
                      </span>
                      {!isEditing && (
                        <Edit3 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      )}
                    </div>

                    {isEditing ? (
                      <div
                        className="space-y-2 mt-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <input
                          type="text"
                          value={goalForm.title}
                          onChange={(e) =>
                            setGoalForm({ ...goalForm, title: e.target.value })
                          }
                          className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10px] text-slate-400">
                              Atual (R$)
                            </label>
                            <input
                              type="number"
                              value={goalForm.current}
                              onChange={(e) =>
                                setGoalForm({
                                  ...goalForm,
                                  current: e.target.value,
                                })
                              }
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400">
                              Meta (R$)
                            </label>
                            <input
                              type="number"
                              value={goalForm.target}
                              onChange={(e) =>
                                setGoalForm({
                                  ...goalForm,
                                  target: e.target.value,
                                })
                              }
                              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                            />
                          </div>
                        </div>
                        <div className="flex justify-between items-center pt-1">
                          <button
                            onClick={() => handleDeleteGoal(goal.id)}
                            className="text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
                          >
                            Excluir
                          </button>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setEditingGoalId(null)}
                              className="px-2.5 py-1 rounded-lg text-xs bg-slate-800 text-slate-300 cursor-pointer"
                            >
                              Cancelar
                            </button>
                            <button
                              onClick={() => saveGoalEdit(goal.id)}
                              className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 cursor-pointer"
                            >
                              Salvar
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-baseline justify-between text-xs mb-2">
                          <span className="font-bold text-white">
                            {formatBRL(goal.current)}
                          </span>
                          <span className="text-slate-400">
                            de {formatBRL(goal.target)} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-gradient-to-r ${goal.color} transition-all duration-500`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Diagnóstico Executivo Automático (Raio-X) */}
          <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  <h2 className="text-base font-bold text-white">
                    Diagnóstico Executivo (Raio-X)
                  </h2>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  Passo 2 Automático
                </span>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  3 Maiores Ralos Financeiros ({selectedMonth})
                </span>
                {financialDrains.top3.length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Importe seus lançamentos para ver os maiores ralos do mês.
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {financialDrains.top3.map((drain, idx) => (
                      <div
                        key={drain.label + idx}
                        className="flex items-center justify-between text-xs bg-slate-950/70 border border-slate-800/90 rounded-xl px-3 py-2"
                      >
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-rose-500/15 text-rose-300 font-bold flex items-center justify-center text-[11px]">
                            {idx + 1}º
                          </span>
                          <div>
                            <span className="font-semibold text-slate-200">
                              {drain.label}
                            </span>
                            <span className="text-slate-500 ml-1.5">
                              • {drain.category}
                            </span>
                          </div>
                        </div>
                        <span className="font-bold text-rose-300">
                          {formatBRL(drain.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 p-3.5">
              <div className="text-xs font-bold text-emerald-300 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Plano de Ação Sugerido pelo
                CFO:
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {financialDrains.lifestyleTotal > 0 ? (
                  <>
                    Seus gastos em <strong>Estilo de Vida</strong> somam{' '}
                    <strong>{formatBRL(financialDrains.lifestyleTotal)}</strong>
                    . Reduzir <strong>25%</strong> no próximo mês libera{' '}
                    <strong className="text-emerald-300">
                      +{formatBRL(financialDrains.suggestedCut)}/mês
                    </strong>{' '}
                    para acelerar suas metas ou abater parcelas futuras.
                  </>
                ) : (
                  <>
                    Mantenha seus lançamentos de Estilo de Vida abaixo de 20% da
                    sua renda líquida para sustentar saldo positivo todos os
                    meses.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>

        {/* ====================================================================
            6. TABELA PESQUISÁVEL COMPLETA DE LANÇAMENTOS AUDITADOS
           ==================================================================== */}
        <section className="rounded-2xl bg-slate-900/90 border border-slate-800 overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-white">
                Tabela Auditada de Lançamentos ({tableTransactions.length})
              </h2>
              <p className="text-xs text-slate-400">
                Clique sobre a categoria de qualquer item para reclassificar ou
                marcar como Ignorar (Anti-Duplicidade)
              </p>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar nome limpo, maquininha, banco..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-500/60 rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3.5 px-4">Data</th>
                  <th className="py-3.5 px-4">
                    Estabelecimento Limpo & Descrição Original
                  </th>
                  <th className="py-3.5 px-4">Origem</th>
                  <th className="py-3.5 px-4">Categoria Oficial</th>
                  <th className="py-3.5 px-4">Subcategoria</th>
                  <th className="py-3.5 px-4 text-right">Valor</th>
                  <th className="py-3.5 px-4 text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-xs sm:text-sm">
                {tableTransactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-12 text-center text-slate-400 space-y-3"
                    >
                      <div>
                        Nenhum lançamento neste filtro. Use a{' '}
                        <strong className="text-emerald-300">
                          Central de Importação Direta
                        </strong>{' '}
                        no topo para enviar seus extratos CSV, OFX, PDF ou
                        Prints!
                      </div>
                    </td>
                  </tr>
                ) : (
                  tableTransactions.map((tx) => {
                    const ignored = isIgnoredCategory(tx.category);
                    const income = tx.category === 'Entradas';
                    const hasInstallments =
                      tx.installmentCurrent && tx.installmentTotal;

                    return (
                      <tr
                        key={tx.id}
                        className={`transition ${
                          ignored
                            ? 'bg-slate-950/40 opacity-65 hover:opacity-95'
                            : 'hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-3.5 px-4 whitespace-nowrap font-mono text-xs text-slate-400">
                          {formatDateBR(tx.date)}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-semibold ${
                                ignored
                                  ? 'line-through text-slate-400'
                                  : 'text-slate-100'
                              }`}
                            >
                              {tx.cleanName}
                            </span>

                            {hasInstallments && (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                Parcela{' '}
                                {String(tx.installmentCurrent).padStart(2, '0')}
                                /{String(tx.installmentTotal).padStart(2, '0')}
                              </span>
                            )}

                            {ignored && (
                              <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-800 text-cyan-300 border border-cyan-500/30">
                                Blindagem Anti-Duplicidade
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                            {tx.rawDescription}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                              ORIGIN_BADGE_STYLES[tx.origin] ||
                              'bg-slate-800 text-slate-300 border-slate-700'
                            }`}
                          >
                            {tx.origin}
                          </span>
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {editingTxId === tx.id ? (
                            <select
                              autoFocus
                              value={tx.category}
                              onChange={(e) =>
                                handleUpdateTxCategory(tx.id, e.target.value)
                              }
                              onBlur={() => setEditingTxId(null)}
                              className="bg-slate-950 border border-cyan-500 rounded-lg px-2 py-1 text-xs text-white"
                            >
                              {ALL_EDITABLE_CATEGORIES.map((c) => (
                                <option key={c} value={c}>
                                  {c}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <button
                              onClick={() => setEditingTxId(tx.id)}
                              title="Clique para alterar categoria"
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-950/80 hover:bg-slate-800 border border-slate-800 cursor-pointer transition"
                            >
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor:
                                    CATEGORY_COLORS[tx.category] || '#64748b',
                                }}
                              />
                              <span className="text-slate-200">
                                {tx.category}
                              </span>
                            </button>
                          )}
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-400">
                          {tx.subcategory}
                        </td>

                        <td
                          className={`py-3.5 px-4 whitespace-nowrap text-right font-bold ${
                            ignored
                              ? 'line-through text-slate-500'
                              : income
                              ? 'text-emerald-400'
                              : 'text-slate-100'
                          }`}
                        >
                          {income ? '+ ' : ignored ? '' : '- '}
                          {formatBRL(tx.amount)}
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap text-center">
                          <div className="inline-flex items-center gap-1">
                            <button
                              onClick={() => setEditingTxId(tx.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition cursor-pointer"
                              title="Reclassificar Categoria / Anti-Duplicidade"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteTx(tx.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition cursor-pointer"
                              title="Excluir Lançamento"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ====================================================================
            7. RODAPÉ COM "LINHA DE HISTÓRICO ANUAL" COPIÁVEL EM 1 CLIQUE
           ==================================================================== */}
        <footer className="rounded-2xl bg-slate-900 border border-slate-800 p-5">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Passo 4 • Linha de Histórico Anual Acumulável
              </span>
              <p className="text-xs text-slate-400">
                Copie sua linha mensal consolidada para acompanhar sua evolução
                ao longo do ano.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <code className="px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-mono text-emerald-300 select-all">
                {annualHistoryLine}
              </code>

              <button
                onClick={handleCopyHistoryLine}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition cursor-pointer shrink-0"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar Linha
                  </>
                )}
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}