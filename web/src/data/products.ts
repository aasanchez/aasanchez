// Products shown in the Skills diagram: official site and logo for each.
// Logos come from Simple Icons (CC0). Products without an icon there show
// their initial instead.
import * as icons from "simple-icons";

export interface Product {
  name: string;
  url: string;
  /** SVG path data on a 24 × 24 grid. */
  path?: string;
}

type IconKey = keyof typeof icons;

const catalogue: Record<string, { url: string; icon?: IconKey }> = {
  "Next.js": { url: "https://nextjs.org", icon: "siNextdotjs" },
  Keycloak: { url: "https://www.keycloak.org", icon: "siKeycloak" },
  Laravel: { url: "https://laravel.com", icon: "siLaravel" },
  Symfony: { url: "https://symfony.com", icon: "siSymfony" },
  FastAPI: { url: "https://fastapi.tiangolo.com", icon: "siFastapi" },
  LangChain: { url: "https://www.langchain.com", icon: "siLangchain" },
  LangGraph: { url: "https://www.langchain.com/langgraph", icon: "siLanggraph" },
  OpenRouter: { url: "https://openrouter.ai", icon: "siOpenrouter" },
  pgVector: { url: "https://github.com/pgvector/pgvector" },
  PostgreSQL: { url: "https://www.postgresql.org", icon: "siPostgresql" },
  MySQL: { url: "https://www.mysql.com", icon: "siMysql" },
  Redis: { url: "https://redis.io", icon: "siRedis" },
  RabbitMQ: { url: "https://www.rabbitmq.com", icon: "siRabbitmq" },
  Kafka: { url: "https://kafka.apache.org", icon: "siApachekafka" },
  Elasticsearch: { url: "https://www.elastic.co/elasticsearch", icon: "siElasticsearch" },
  Docker: { url: "https://www.docker.com", icon: "siDocker" },
  Helm: { url: "https://helm.sh", icon: "siHelm" },
  "Amazon EKS": { url: "https://aws.amazon.com/eks/" },
  "GitHub Actions": { url: "https://github.com/features/actions", icon: "siGithubactions" },
  "GitLab CI": { url: "https://docs.gitlab.com/ci/", icon: "siGitlab" },
  "Argo CD": { url: "https://argo-cd.readthedocs.io", icon: "siArgo" },
  Flux: { url: "https://fluxcd.io", icon: "siFlux" },
  Terraform: { url: "https://developer.hashicorp.com/terraform", icon: "siTerraform" },
  Pulumi: { url: "https://www.pulumi.com", icon: "siPulumi" },
  CloudFormation: { url: "https://aws.amazon.com/cloudformation/" },
  Ansible: { url: "https://www.ansible.com", icon: "siAnsible" },
  Prometheus: { url: "https://prometheus.io", icon: "siPrometheus" },
  Grafana: { url: "https://grafana.com", icon: "siGrafana" },
  Datadog: { url: "https://www.datadoghq.com", icon: "siDatadog" },
  "New Relic": { url: "https://newrelic.com", icon: "siNewrelic" },
  ELK: { url: "https://www.elastic.co/elastic-stack", icon: "siElasticstack" },
  Loki: { url: "https://grafana.com/oss/loki/" },
  "Fluent Bit": { url: "https://fluentbit.io", icon: "siFluentbit" },
  Tempo: { url: "https://grafana.com/oss/tempo/" },
  PagerDuty: { url: "https://www.pagerduty.com", icon: "siPagerduty" },
  "HashiCorp Vault": { url: "https://developer.hashicorp.com/vault", icon: "siVault" },
  Trivy: { url: "https://trivy.dev", icon: "siTrivy" },
  Checkov: { url: "https://www.checkov.io" },
  Splunk: { url: "https://www.splunk.com", icon: "siSplunk" },
  "Microsoft Sentinel": { url: "https://learn.microsoft.com/azure/sentinel/" },
};

/** Look up products by name. Fails the build on a name with no entry. */
export function productsFor(names: string[] = []): Product[] {
  return names.map((name) => {
    const entry = catalogue[name];
    if (!entry) throw new Error(`No product entry for "${name}" in products.ts`);
    const icon = entry.icon ? (icons[entry.icon] as { path: string }) : undefined;
    return { name, url: entry.url, path: icon?.path };
  });
}
