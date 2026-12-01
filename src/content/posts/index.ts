// Markdown blog posts. Each file's front matter sets its slug and publish date; a post goes live
// automatically at 5pm IST on that date. Add new posts here.
import aiEngineerInterviewQuestions from "./ai-engineer-interview-questions.md";
import howToPrepareForAiEngineerInterview from "./how-to-prepare-for-ai-engineer-interview.md";
import ragInterviewQuestions from "./rag-interview-questions.md";
import llmSystemDesignInterview from "./llm-system-design-interview.md";
import tellMeAboutYourselfSoftwareEngineer from "./tell-me-about-yourself-software-engineer.md";
import starMethodExamplesForEngineers from "./star-method-examples-for-engineers.md";
import aiEngineerResume from "./ai-engineer-resume.md";
import promptInjectionAiAgents from "./prompt-injection-ai-agents.md";
import howToScaleADatabase from "./how-to-scale-a-database.md";
import idempotencyKeysExplained from "./idempotency-keys-explained.md";
import debugRagSystem from "./debug-rag-system.md";
import llmEvalsCatchRegressions from "./llm-evals-catch-regressions.md";
import zeroDowntimeDatabaseMigrations from "./zero-downtime-database-migrations.md";
import rateLimiterSystemDesign from "./rate-limiter-system-design.md";
import cachingStrategiesSystemDesign from "./caching-strategies-system-design.md";
import kafkaVsRabbitmqVsSqs from "./kafka-vs-rabbitmq-vs-sqs.md";
import llmToolCallingAgentDesign from "./llm-tool-calling-agent-design.md";
import sagaPatternDistributedTransactions from "./saga-pattern-distributed-transactions.md";
import reduceLlmLatencyAndCost from "./reduce-llm-latency-and-cost.md";
import databaseIndexingInterviewQuestions from "./database-indexing-interview-questions.md";
import semanticCacheLlm from "./semantic-cache-llm.md";
import flashSaleSystemDesign from "./flash-sale-system-design.md";
import microsoftOutageRetryStorms from "./microsoft-outage-retry-storms.md";
import consistentHashingExplained from "./consistent-hashing-explained.md";
import urlShortenerSystemDesign from "./url-shortener-system-design.md";
import vectorDatabaseInterviewQuestions from "./vector-database-interview-questions.md";
import sqlVsNosqlSystemDesign from "./sql-vs-nosql-system-design.md";
import fineTuningVsRag from "./fine-tuning-vs-rag.md";
import notificationSystemDesign from "./notification-system-design.md";
import greatestWeaknessInterviewAnswer from "./greatest-weakness-interview-answer.md";
import aiInterviewCopilotPricing from "./ai-interview-copilot-pricing.md";
import cluelyPricing from "./cluely-pricing.md";
import resumeBulletPointsExamples from "./resume-bullet-points-examples.md";
import hotKeyProblemRedis from "./hot-key-problem-redis.md";
import cursorPaginationVsOffset from "./cursor-pagination-vs-offset.md";
import llmChatbotMemory from "./llm-chatbot-memory.md";
import websocketsVsSseVsLongPolling from "./websockets-vs-sse-vs-long-polling.md";
import aiAgentInterviewQuestions from "./ai-agent-interview-questions.md";
import chatSystemDesign from "./chat-system-design.md";
import questionsToAskTheInterviewer from "./questions-to-ask-the-interviewer.md";
import distributedLocksExplained from "./distributed-locks-explained.md";
import promptEngineeringInterviewQuestions from "./prompt-engineering-interview-questions.md";
import salaryExpectationsInterviewAnswer from "./salary-expectations-interview-answer.md";
import capTheoremExplained from "./cap-theorem-explained.md";
import transformerInterviewQuestions from "./transformer-interview-questions.md";
import onlineInterviewTips from "./online-interview-tips.md";
import rideHailingSystemDesign from "./ride-hailing-system-design.md";
import mlopsInterviewQuestions from "./mlops-interview-questions.md";
import howToExplainYourProjectInInterview from "./how-to-explain-your-project-in-interview.md";
import loadBalancingAlgorithms from "./load-balancing-algorithms.md";
import aiEngineerVsMlEngineerVsDataScientist from "./ai-engineer-vs-ml-engineer-vs-data-scientist.md";
import followUpEmailAfterInterview from "./follow-up-email-after-interview.md";
import bloomFilterExplained from "./bloom-filter-explained.md";
import generativeAiProjectsForResume from "./generative-ai-projects-for-resume.md";
import stuckInCodingInterview from "./stuck-in-coding-interview.md";
import webCrawlerSystemDesign from "./web-crawler-system-design.md";
import pythonInterviewQuestionsForAiMl from "./python-interview-questions-for-ai-ml.md";
import hrInterviewQuestionsForFreshers from "./hr-interview-questions-for-freshers.md";

// Posts in other languages (front matter `lang`), served at /<lang>/blog/<slug>.
import esComoUsarIaParaPrepararEntrevista from "./es/como-usar-ia-para-preparar-entrevista.md";
import esEntrevistaEnInglesPreguntasYRespuestas from "./es/entrevista-en-ingles-preguntas-y-respuestas.md";
import frEntretienEnAnglaisQuandOnEstNul from "./fr/entretien-en-anglais-quand-on-est-nul.md";
import frEntretienEnAnglaisQuestionsReponses from "./fr/entretien-en-anglais-questions-reponses.md";
import ptEntrevistaEmInglesPerguntasERespostas from "./pt/entrevista-em-ingles-perguntas-e-respostas.md";
import ptIaParaTreinarEntrevistaDeEmprego from "./pt/ia-para-treinar-entrevista-de-emprego.md";
import ukSpivbesidaAnhliiskoiuPytanniaVidpovidi from "./uk/spivbesida-anhliiskoiu-pytannia-vidpovidi.md";
import ukTekhnichnaSpivbesidaQa from "./uk/tekhnichna-spivbesida-qa.md";
import ruSobesedovanieNaAngliyskomVoprosyOtvety from "./ru/sobesedovanie-na-angliyskom-voprosy-otvety.md";
import ruSobesedovaniePythonJuniorVoprosy from "./ru/sobesedovanie-python-junior-voprosy.md";
import azIngilisDilindeMusahibe from "./az/ingilis-dilinde-musahibe.md";
import azIsMusahibesiSuallariVeCavablari from "./az/is-musahibesi-suallari-ve-cavablari.md";

export const markdownSources: string[] = [
  aiEngineerInterviewQuestions,
  howToPrepareForAiEngineerInterview,
  ragInterviewQuestions,
  llmSystemDesignInterview,
  tellMeAboutYourselfSoftwareEngineer,
  starMethodExamplesForEngineers,
  aiEngineerResume,
  promptInjectionAiAgents,
  howToScaleADatabase,
  idempotencyKeysExplained,
  debugRagSystem,
  llmEvalsCatchRegressions,
  zeroDowntimeDatabaseMigrations,
  rateLimiterSystemDesign,
  cachingStrategiesSystemDesign,
  kafkaVsRabbitmqVsSqs,
  llmToolCallingAgentDesign,
  sagaPatternDistributedTransactions,
  reduceLlmLatencyAndCost,
  databaseIndexingInterviewQuestions,
  semanticCacheLlm,
  flashSaleSystemDesign,
  microsoftOutageRetryStorms,
  consistentHashingExplained,
  urlShortenerSystemDesign,
  vectorDatabaseInterviewQuestions,
  sqlVsNosqlSystemDesign,
  fineTuningVsRag,
  notificationSystemDesign,
  greatestWeaknessInterviewAnswer,
  aiInterviewCopilotPricing,
  cluelyPricing,
  resumeBulletPointsExamples,
  hotKeyProblemRedis,
  cursorPaginationVsOffset,
  llmChatbotMemory,
  websocketsVsSseVsLongPolling,
  aiAgentInterviewQuestions,
  chatSystemDesign,
  questionsToAskTheInterviewer,
  distributedLocksExplained,
  promptEngineeringInterviewQuestions,
  salaryExpectationsInterviewAnswer,
  capTheoremExplained,
  transformerInterviewQuestions,
  onlineInterviewTips,
  rideHailingSystemDesign,
  mlopsInterviewQuestions,
  howToExplainYourProjectInInterview,
  loadBalancingAlgorithms,
  aiEngineerVsMlEngineerVsDataScientist,
  followUpEmailAfterInterview,
  bloomFilterExplained,
  generativeAiProjectsForResume,
  stuckInCodingInterview,
  webCrawlerSystemDesign,
  pythonInterviewQuestionsForAiMl,
  hrInterviewQuestionsForFreshers,
  esComoUsarIaParaPrepararEntrevista,
  esEntrevistaEnInglesPreguntasYRespuestas,
  frEntretienEnAnglaisQuandOnEstNul,
  frEntretienEnAnglaisQuestionsReponses,
  ptEntrevistaEmInglesPerguntasERespostas,
  ptIaParaTreinarEntrevistaDeEmprego,
  ukSpivbesidaAnhliiskoiuPytanniaVidpovidi,
  ukTekhnichnaSpivbesidaQa,
  ruSobesedovanieNaAngliyskomVoprosyOtvety,
  ruSobesedovaniePythonJuniorVoprosy,
  azIngilisDilindeMusahibe,
  azIsMusahibesiSuallariVeCavablari,
];
