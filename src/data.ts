import { LucideIcon } from 'lucide-react';

export interface BestPractice {
  id: string;
  task: string;
  impact: 'High' | 'Medium' | 'Low';
  effort: 'High' | 'Medium' | 'Low';
  category: string;
  description: string;
  howToCheck: string;
  fix: string;
  estimatedSavings: string;
  leverShortTitle?: string;
}

export interface FrameworkLever {
  id: string;
  title: string;
  shortTitle: string;
  iconName: string;
  color: string;
  points: string[];
  practices: BestPractice[];
}

export interface AwsService {
  id: string;
  name: string;
  size: string;
  isTop: boolean;
  iconName: string;
  practices: BestPractice[];
}

export const LEVERS: FrameworkLever[] = [
  {
    id: '1',
    title: 'Identify Consolidation & Optimization Opportunities',
    shortTitle: 'Consolidate & Optimize',
    iconName: 'Search',
    color: 'bg-blue-900',
    points: [
      'Unused or idle instances',
      'Non-Production environment waste',
      'Redundant or legacy resources',
      'Overprovisioned resource sizing'
    ],
    practices: [
    {
                id: 'p1',
                task: 'Terminate unattached EBS volumes',
                impact: 'High',
                effort: 'Low',
                category: 'Storage',
                description: 'EBS volumes continue to incur charges even when unattached from an EC2 instance.',
                howToCheck: 'Go to EC2 Console > Elastic Block Store > Volumes. Filter by state = "available".',
                fix: 'Create a snapshot if data is needed, then delete the volume.',
                estimatedSavings: 'Up to 10% of total EBS spend'
              },
    {
                id: 'p2',
                task: 'Stop idle EC2/RDS instances in non-prod',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Development and testing environments are often left running 24/7 when only needed during business hours.',
                howToCheck: 'Use AWS Cost Explorer or CloudWatch to identify instances with < 5% CPU utilization over 14 days.',
                fix: 'Implement AWS Instance Scheduler to automatically start/stop instances based on business hours.',
                estimatedSavings: 'Up to 70% of non-prod compute spend'
              },
    {
                id: 'p3',
                task: 'Release unassociated Elastic IPs',
                impact: 'Low',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'AWS charges for Elastic IPs that are allocated but not associated with a running instance.',
                howToCheck: 'Go to EC2 Console > Network & Security > Elastic IPs. Look for IPs with no associated instance ID.',
                fix: 'Select the unassociated Elastic IP and choose "Release Elastic IP addresses".',
                estimatedSavings: '$3.60 per IP per month'
              },
    {
                id: 'p93',
                task: 'Prevent waste with AWS Config Conformance Packs',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'Conformance Packs deploy consistent, auditable rules (and optional remediation) across accounts/regions to detect waste like unattached volumes.',
                howToCheck: 'Deploy cost-optimization-focused conformance pack rules org-wide; review non-compliant resources.',
                fix: 'Remediate with runbooks: delete/retag/attach volumes, clean up stale resources; consider auto-remediation only after a safe "notify-only" period.',
                estimatedSavings: '~1–10% of infra spend'
              },
    {
                id: 'p94',
                task: 'Enforce cost-safe guardrails with AWS Organizations Tag Policies',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'Tag Policies standardize required tag keys/values at org scale; enforcement increases automation reliability but must be used carefully.',
                howToCheck: 'Review tag compliance across accounts using Tag Policies; identify noncompliant resources and teams with missing tags.',
                fix: 'Define Tag Policies (required keys + allowed values) and optionally enforce; align Service Catalog TagOptions with those policies to prevent drift.',
                estimatedSavings: 'Indirect (enables other controls reliably)'
              },
    {
                id: 'p95',
                task: 'Use AWS Cost and Usage Report (CUR) + Athena query library',
                impact: 'High',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'CUR provides line-item cost/usage exports; Athena enables SQL analytics at scale, beyond what interactive tools surface.',
                howToCheck: 'Confirm CUR is enabled in Parquet and delivered to S3; validate it includes required dimensions.',
                fix: 'Stand up Athena tables and scheduled SQL checks (e.g., "top cost deltas," "orphaned resource costs") and route findings to ticketing/ops.',
                estimatedSavings: '~1–5% of total spend (via faster targeting)'
              },
    {
                id: 'p96',
                task: 'Establish a Cloud Center of Excellence (CCoE)',
                impact: 'High',
                effort: 'High',
                category: 'Management & Governance',
                description: 'A dedicated cloud team or CCoE drives cloud adoption, defines standards, and aligns product development with business units, moving away from ad-hoc projects.',
                howToCheck: 'Check if there is a formalized team responsible for cloud governance, portfolio management, and best practices.',
                fix: 'Form a cross-functional CCoE team including roles like cloud portfolio manager, architects, and business analysts.',
                estimatedSavings: 'Indirect (enables all other optimizations)'
              },
    {
                id: 'p97',
                task: 'Implement a centralized Cloud Service Catalogue',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'A service catalogue enables self-service provisioning of approved cloud services, integrating with procurement and reducing manual deployment SLAs.',
                howToCheck: 'Check if developers rely on manual tickets to DevOps/Infra teams to provision standard cloud resources.',
                fix: 'Implement AWS Service Catalog to offer curated, pre-approved infrastructure as code templates for self-service.',
                estimatedSavings: 'Reduces operational overhead and deployment time'
              },
    {
                id: 'p98',
                task: 'Automate IT cloud cost billing and chargeback',
                impact: 'High',
                effort: 'Medium',
                category: 'Cloud Financial Management',
                description: 'Manual reconciliation of cloud costs is error-prone and slow. Automated chargeback ensures internal consumers are billed accurately and promptly.',
                howToCheck: 'Review the monthly cloud billing process to see if it requires manual reconciliation in spreadsheets.',
                fix: 'Implement automated cost allocation tags and use AWS Cost Categories or third-party FinOps tools to automate chargeback reporting.',
                estimatedSavings: 'Improves cost recovery and accountability'
              },
    {
                id: 'p99',
                task: 'Embed a FinOps federated model and Central Team Governance',
                impact: 'High',
                effort: 'High',
                category: 'Cloud Financial Management',
                description: 'A federated FinOps model empowers distributed teams to manage their own costs while a central team provides guardrails, common baselines, and cost KPIs.',
                howToCheck: 'Check if cost optimization is solely the responsibility of a central IT team or distributed across product teams.',
                fix: 'Establish a FinOps practice, define common cost KPIs in dashboards, and train product teams on cost accountability.',
                estimatedSavings: '10-20% overall cost reduction through cultural shift'
              },
    {
                id: 'p110',
                task: 'Analyze AWS Organization and Account Setup',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'Conduct a rapid scan of the AWS Organizations and Accounts setup to ensure structural efficiency and proper cost allocation boundaries.',
                howToCheck: 'Review AWS Organizations structure, OUs, and account mapping via AWS Management Console or open data requests.',
                fix: 'Realign accounts into logical Organizational Units (OUs) that reflect business units or environments for better cost tracking.',
                estimatedSavings: 'Indirect savings through better visibility'
              },
    {
                id: 'p111',
                task: 'Analyze Organization Usage and Growth Trends',
                impact: 'High',
                effort: 'Medium',
                category: 'Cloud Financial Management',
                description: 'Analyze consumption patterns across organizations, main product platforms, and recent growth trends in compute and storage.',
                howToCheck: 'Use AWS Cost Explorer and AWS CloudWatch to identify usage spikes, anomalies, and consistent growth areas.',
                fix: 'Establish baseline usage, identify anomalous growth, and target specific high-growth services for deep-dive optimization.',
                estimatedSavings: 'Variable (identifies targets for 10-20% savings)'
              },
    {
                id: 'p112',
                task: 'Review Data Assets and Governance Policies',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Storage',
                description: 'Assess data asset volumes, ranking, data retention, and lineage policies to ensure data is stored cost-effectively.',
                howToCheck: 'Review S3 Storage Lens, open data requests, and data governance documentation.',
                fix: 'Implement automated lifecycle policies to transition older data to cheaper storage tiers (e.g., Glacier) or delete expired data.',
                estimatedSavings: '10-30% on storage costs'
              },
    {
                id: 'p113',
                task: 'Assess SageMaker Notebook Utilization and Automation',
                impact: 'Medium',
                effort: 'Low',
                category: 'Artificial Intelligence',
                description: 'Analyze the utilization of SageMaker notebook instances (CPU vs GPU, kernels) and check for lifecycle configuration scripts that close idle notebooks.',
                howToCheck: 'Use AWS CloudWatch to monitor SageMaker instance metrics and check for lifecycle configurations in the SageMaker console.',
                fix: 'Implement lifecycle configuration scripts to automatically stop idle notebook instances and right-size instances based on actual CPU/GPU needs.',
                estimatedSavings: 'Up to 50% on SageMaker notebook costs'
              },
    {
                id: 'p114',
                task: 'Analyze Resource Utilization for Idle Assets',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Scan for utilization of resources, specifically looking for idle resources and non-production environments running outside office hours.',
                howToCheck: 'Use AWS Cost Explorer and CloudWatch to find instances with low CPU/Network utilization over a 14-30 day period.',
                fix: 'Implement instance scheduling (e.g., AWS Instance Scheduler) to stop non-prod instances off-hours, and terminate completely idle resources.',
                estimatedSavings: '20-30% on non-production compute'
              },
    {
                id: 'p117',
                task: 'Analyze IAM Privileges vs. Actual Usage',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Security, Identity, & Compliance',
                description: 'Review persons and roles having privileges to open and run services compared to their respective actual usage.',
                howToCheck: 'Use IAM Access Analyzer and CloudTrail to compare granted permissions against recently used services.',
                fix: 'Enforce least privilege by removing unused permissions, preventing unauthorized or accidental provisioning of expensive resources.',
                estimatedSavings: 'Risk reduction and cost avoidance'
              },
    {
                id: 'p118',
                task: 'Evaluate Budget Settings and Alert Follow-ups',
                impact: 'High',
                effort: 'Low',
                category: 'Cloud Financial Management',
                description: 'Check budget settings and the follow-up process on budget alerts (none, manual, automated).',
                howToCheck: 'Review AWS Budgets configuration and alert notification targets (SNS, email, Chatbot).',
                fix: 'Set up granular AWS Budgets with automated alerts and integrate them into incident management tools (e.g., Jira, Slack) for immediate action.',
                estimatedSavings: 'Prevents massive cost overruns'
              },
    {
                id: 'p119',
                task: 'Assess Load Balancer Efficiency',
                impact: 'Medium',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'Analyze load balancer types (ALB, NLB, GLB), number of new/active connections, processed bytes, and rapid rules evaluation.',
                howToCheck: 'Review CloudWatch metrics for Elastic Load Balancing (e.g., ActiveConnectionCount, ProcessedBytes, HTTPCode_ELB_4XX_Count).',
                fix: 'Delete unused load balancers, consolidate where possible, and ensure the right type of LB is used for the specific traffic pattern.',
                estimatedSavings: '10-20% on ELB costs'
              },
    {
                id: 'p120',
                task: 'Analyze Cross-Region and Cross-Account Data Transfers',
                impact: 'High',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'Identify egress and ingress (incl. estimated GB size) among AWS regions, accounts not under the same OU, or other cloud providers.',
                howToCheck: 'Use AWS Cost Explorer (group by Usage Type: DataTransfer) and VPC Flow Logs to trace traffic origins and destinations.',
                fix: 'Keep traffic local to a region/AZ where possible, use VPC Endpoints (PrivateLink) to avoid NAT Gateway/Internet data transfer costs.',
                estimatedSavings: '20-50% on data transfer costs'
              },
    {
                id: 'p124',
                task: 'Establish Data Cleansing Routines',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'Reduce the amount of storage used by eliminating unused storage capacity and establishing regular data cleansing routines.',
                howToCheck: 'Audit S3 buckets and EBS volumes for obsolete backups, old logs, or unattached volumes.',
                fix: 'Implement automated scripts or S3 Lifecycle policies to delete expired data and remove unattached EBS volumes.',
                estimatedSavings: '10-20% on storage costs'
              },
    {
                id: 'p129',
                task: 'Limit Default Logging Level',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'Set general account-level logging retention policies and use error-only logging as default in production pipelines.',
                howToCheck: 'Review CloudWatch Log Groups for high ingestion volumes and long retention periods (e.g., "Never Expire").',
                fix: 'Update application logging configurations to "Error" only for prod, and set strict retention policies on Log Groups.',
                estimatedSavings: '10%-30% lower CloudWatch costs'
              },
    {
                id: 'p130',
                task: 'Enhance Compaction to Reduce "Small Files"',
                impact: 'High',
                effort: 'Medium',
                category: 'Storage',
                description: 'Limit the amount of small files in S3 via compaction to significantly lower S3 API access costs (PUT/GET requests).',
                howToCheck: 'Analyze S3 usage metrics for high request counts relative to total storage volume, especially in ETL pipelines.',
                fix: 'Provide blueprints to enable automated compaction of small files within the same partition (e.g., using AWS Glue or EMR).',
                estimatedSavings: '40%-60% lower S3 access costs for target pipelines'
              },
    {
                id: 'p131',
                task: 'Provide Support for Tagging of Resources',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'Ensure support of cost allocation tags across all resources to enable accurate chargeback and cost visibility.',
                howToCheck: 'Use AWS Tag Editor or AWS Config to find untagged resources or resources missing mandatory tags.',
                fix: 'Implement Service Control Policies (SCPs) or Tag Policies to enforce tagging upon resource creation.',
                estimatedSavings: 'Enables accurate cost allocation and chargeback'
              },
    {
                id: 'p134',
                task: 'Review and Eliminate Dedicated Hardware',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Dedicated Hosts and Dedicated Instances incur significant premiums. Review if strict compliance or licensing still requires them.',
                howToCheck: 'Check EC2 dashboard for Dedicated Hosts and Instances tenancy settings.',
                fix: 'Migrate workloads to default (shared) tenancy unless explicitly required by BYOL (Bring Your Own License) or regulatory compliance.',
                estimatedSavings: 'Up to 10% premium reduction on compute'
              },
    {
                id: 'p136',
                task: 'Optimize NoSQL Database Capacity Modes',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'DynamoDB tables often use On-Demand pricing when Provisioned with Auto-Scaling would be cheaper, or vice versa.',
                howToCheck: 'Analyze DynamoDB read/write capacity metrics and billing to identify steady-state vs. spiky workloads.',
                fix: 'Switch steady, predictable workloads to Provisioned Capacity with Auto-Scaling. Keep spiky, unpredictable workloads on On-Demand.',
                estimatedSavings: 'Up to 50% on DynamoDB costs'
              },
    {
                id: 'p138',
                task: 'Optimize GPU and ML Inference Costs',
                impact: 'High',
                effort: 'Medium',
                category: 'Artificial Intelligence',
                description: 'GPUs are expensive and often underutilized during ML inference. Specialized silicon can drastically reduce costs.',
                howToCheck: 'Review GPU utilization metrics for EC2/SageMaker instances running inference workloads.',
                fix: 'Migrate inference workloads to AWS Inferentia (Inf1/Inf2 instances) or use GPU time-slicing/multi-model endpoints.',
                estimatedSavings: 'Up to 70% lower cost per inference'
              },
    {
                id: 'p139',
                task: 'Rationalize 3rd-Party Observability and SaaS Spend',
                impact: 'High',
                effort: 'Medium',
                category: 'Management & Governance',
                description: '3rd-party SaaS tools (e.g., Datadog, Splunk, New Relic) can become a massive cost driver due to unchecked log ingestion and metrics.',
                howToCheck: 'Review billing dashboards for 3rd-party observability tools and analyze log ingestion volumes.',
                fix: 'Implement log filtering at the source (e.g., FluentBit, Vector) to drop debug/trace logs before sending them to expensive SaaS platforms.',
                estimatedSavings: '30-60% on 3rd-party observability SaaS'
              },
    {
                id: 'p140',
                task: 'Automate Routine Infrastructure Operations',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'Manual infrastructure operations (patching, backups, AMI creation) drive up personnel costs and increase error rates.',
                howToCheck: 'Audit operational workflows and identify manual runbooks for routine maintenance.',
                fix: 'Implement AWS Systems Manager (SSM) Patch Manager, AWS Backup, and EC2 Image Builder to fully automate these tasks.',
                estimatedSavings: 'Significant reduction in personnel operational overhead'
              },
    {
                id: 'p141',
                task: 'Establish Cloud FinOps Culture and Engineering Accountability',
                impact: 'High',
                effort: 'High',
                category: 'Cloud Financial Management',
                description: 'Cloud costs spiral when engineering teams lack visibility and accountability for the resources they provision.',
                howToCheck: 'Assess if engineering teams have access to cost dashboards and if cost is a metric in their sprint planning.',
                fix: 'Implement a FinOps program: provide cost visibility to engineers, set team-level budgets, and include cost optimization in KPIs.',
                estimatedSavings: '10-30% long-term structural savings'
              },
    {
                id: 'p142',
                task: 'Release Unused Elastic IPs (EIPs)',
                impact: 'Low',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'AWS charges for Elastic IP addresses that are allocated but not attached to a running instance.',
                howToCheck: 'Navigate to the VPC Dashboard > Elastic IPs and filter for unassociated addresses.',
                fix: 'Release unassociated Elastic IPs back to the AWS pool.',
                estimatedSavings: 'Small but immediate (approx. $3.60/month per EIP)'
              },
    {
                id: 'p143',
                task: 'Optimize NAT Gateway Costs',
                impact: 'High',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'NAT Gateways incur hourly charges and data processing fees. High traffic to AWS services via NAT can be costly.',
                howToCheck: 'Review NAT Gateway data processing metrics in CloudWatch and Cost Explorer.',
                fix: 'Use VPC Endpoints (Gateway endpoints for S3/DynamoDB, Interface endpoints for others) to route traffic internally and bypass NAT Gateways.',
                estimatedSavings: '20-50% on NAT data processing fees'
              },
    {
                id: 'p145',
                task: 'Manage EBS Snapshot Lifecycles',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'Orphaned or outdated EBS snapshots accumulate over time, leading to unnecessary storage costs.',
                howToCheck: 'Review EBS Snapshots in the EC2 console, sorting by age and identifying snapshots not associated with active AMIs.',
                fix: 'Implement Amazon Data Lifecycle Manager (DLM) to automate the creation, retention, and deletion of EBS snapshots.',
                estimatedSavings: '10-30% on EBS snapshot storage'
              },
    {
                id: 'p148',
                task: 'Audit and Remove Inactive IAM Users and Roles',
                impact: 'Low',
                effort: 'Low',
                category: 'Security, Identity, & Compliance',
                description: 'While IAM itself is free, inactive users and roles pose security risks and can lead to unauthorized resource provisioning.',
                howToCheck: 'Use IAM Credential Report to identify users and roles with no activity in the last 90 days.',
                fix: 'Disable or delete inactive IAM users, roles, and access keys.',
                estimatedSavings: 'Risk reduction and cost avoidance'
              },
    {
                id: 'p149',
                task: 'Tune Amazon Macie and GuardDuty Data Processing',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Security, Identity, & Compliance',
                description: 'Broadly scoped security scanning (e.g., Macie scanning all S3 buckets) can generate massive, unexpected data processing costs.',
                howToCheck: 'Review billing for Macie data discovery and GuardDuty CloudTrail/VPC Flow Log analysis.',
                fix: 'Target Macie scans only on buckets containing sensitive data. Exclude non-critical accounts/regions from GuardDuty if appropriate.',
                estimatedSavings: '20-60% on security service costs'
              },
    {
                id: 'p150',
                task: 'Audit and Clean Up AWS Marketplace Subscriptions',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'Unused or forgotten 3rd-party software subscriptions in AWS Marketplace continue to bill monthly or hourly.',
                howToCheck: 'Navigate to the AWS Marketplace console and review active subscriptions and contracts.',
                fix: 'Cancel subscriptions for software no longer in use and consolidate redundant tools.',
                estimatedSavings: 'Variable, eliminates wasted SaaS spend'
              },
    {
                id: 'p152',
                task: 'Optimize AWS Config Recording and Rules',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'AWS Config charges per configuration item recorded and per rule evaluation. Global recording of all resources can be expensive.',
                howToCheck: 'Review AWS Config billing and identify the resource types generating the most configuration items.',
                fix: 'Limit AWS Config recording to specific, critical resource types and set rules to evaluate only on resource changes, not periodically.',
                estimatedSavings: '20-50% on AWS Config costs'
              },
    {
                id: 'p153',
                task: 'Enable and Tune AWS Cost Anomaly Detection',
                impact: 'High',
                effort: 'Low',
                category: 'Cloud Financial Management',
                description: 'Unexpected cost spikes can go unnoticed for weeks without automated detection, leading to significant bill shock.',
                howToCheck: 'Check if AWS Cost Anomaly Detection is enabled in the AWS Cost Management console.',
                fix: 'Enable Cost Anomaly Detection, configure alert thresholds, and route notifications to SNS/Slack for immediate investigation.',
                estimatedSavings: 'Prevents massive cost overruns'
              },
    {
                id: 'p155',
                task: 'Enable Lifecycle Policies on ECR Storage',
                impact: 'Low',
                effort: 'Low',
                category: 'Containers',
                description: 'Enable lifecycle policy on ECR storage to enable rapid parking actions and delete untagged or old images.',
                howToCheck: 'Check ECR repositories for missing lifecycle policies.',
                fix: 'Implement rules to expire untagged images after a certain number of days or keep only the last N images.',
                estimatedSavings: '1-2% on ECR storage costs'
              },
    {
                id: 'p158',
                task: 'Review and Optimize Embedded Resources',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Optimize embedded resources supporting cloud storage/architecture, such as Databricks DBUs or AzureML compute.',
                howToCheck: 'Review billing for supplementary services outside regular compute and storage.',
                fix: 'Implement specialized monitoring and management for these services to ensure they are spun down when not in use.',
                estimatedSavings: 'Variable, depends on usage of supplementary services'
              },
    {
                id: 'p163',
                task: 'Investigate Unexpectedly High Container Prices',
                impact: 'High',
                effort: 'Medium',
                category: 'Containers',
                description: 'Containers may be running when not in use, or request failures might be resulting in expensive retry loops.',
                howToCheck: 'Consult logs to determine the cause of request failures and review auto-scaling policies.',
                fix: 'Revise auto-scaling, task scheduling, and idle timeouts. Adjust timeouts or scaling based on logs, and choose the smallest compute unit that meets needs.',
                estimatedSavings: 'Prevents runaway costs from retries or idle containers'
              },
    {
                id: 'p65',
                task: 'Delete old RDS manual snapshots',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'Manual RDS snapshots are kept indefinitely until explicitly deleted, unlike automated backups.',
                howToCheck: 'Go to RDS Console > Snapshots > Manual. Sort by creation date.',
                fix: 'Delete manual snapshots older than your retention policy (e.g., 90 days).',
                estimatedSavings: 'Up to 15% of RDS storage costs'
              },
    {
                id: 'p66',
                task: 'Clean up unused Route 53 hosted zones',
                impact: 'Low',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'AWS charges $0.50 per month for each hosted zone, even if it receives no queries.',
                howToCheck: 'Review Route 53 hosted zones for domains that are no longer active or registered.',
                fix: 'Delete the unused hosted zones.',
                estimatedSavings: '$0.50 per zone per month'
              },
    {
                id: 'p67',
                task: 'Clean up unused Secrets Manager secrets',
                impact: 'Low',
                effort: 'Low',
                category: 'Security, Identity, & Compliance',
                description: 'Secrets Manager charges $0.40 per secret per month. Unused secrets for deprecated apps waste money.',
                howToCheck: 'Check Secrets Manager for secrets with no recent access in CloudTrail.',
                fix: 'Schedule unused secrets for deletion.',
                estimatedSavings: '$0.40 per secret per month'
              },
    {
                id: 'p68',
                task: 'Delete unused ACM Private CAs',
                impact: 'High',
                effort: 'Low',
                category: 'Security, Identity, & Compliance',
                description: 'AWS Private Certificate Authority charges $400 per month per CA, regardless of how many certificates are issued.',
                howToCheck: 'Check ACM Private CA console for CAs that are active but not issuing certificates.',
                fix: 'Disable and delete unused Private CAs.',
                estimatedSavings: '$400 per CA per month'
              },
    {
                id: 'p69',
                task: 'Clean up unused AWS WAF WebACLs',
                impact: 'Low',
                effort: 'Low',
                category: 'Security, Identity, & Compliance',
                description: 'AWS WAF charges $5/month per WebACL and $1/month per rule, even if not associated with any resources.',
                howToCheck: 'Check WAF console for WebACLs with no associated resources (ALB, API Gateway, CloudFront).',
                fix: 'Delete unassociated WebACLs.',
                estimatedSavings: '$5+ per WebACL per month'
              },
    {
                id: 'p63',
                task: 'Pause unused Amazon Managed Blockchain nodes',
                impact: 'High',
                effort: 'Low',
                category: 'Blockchain',
                description: 'Managed Blockchain nodes run continuously and incur significant hourly charges. Development nodes should not run 24/7.',
                howToCheck: 'Identify Managed Blockchain networks and nodes used for testing or development.',
                fix: 'Delete unused nodes when not actively testing. (Note: Nodes cannot be paused, only deleted and recreated).',
                estimatedSavings: 'Up to 70% of blockchain compute spend'
              },
    {
                id: 'p64',
                task: 'Monitor Amazon Braket quantum task costs',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Quantum Technologies',
                description: 'Amazon Braket charges per quantum task and per shot. Unoptimized algorithms can quickly rack up high costs on actual quantum hardware.',
                howToCheck: 'Review Braket task history and billing details for high-cost quantum tasks.',
                fix: 'Test and optimize quantum algorithms extensively on local simulators before running on actual QPU hardware.',
                estimatedSavings: 'Prevents unexpected high QPU charges'
              },
    {
                id: 'p12',
                task: 'Delete obsolete EBS Snapshots',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'Old, unneeded snapshots accumulate over time, leading to unnecessary storage costs.',
                howToCheck: 'Use Amazon Data Lifecycle Manager (DLM) or custom scripts to find snapshots older than retention policy.',
                fix: 'Implement automated snapshot lifecycle policies to delete snapshots older than 30/60/90 days.',
                estimatedSavings: '15-20% of snapshot storage costs'
              },
    {
                id: 'p13',
                task: 'Identify and delete orphaned AMIs',
                impact: 'Low',
                effort: 'Medium',
                category: 'Compute',
                description: 'Amazon Machine Images (AMIs) that are no longer used still incur storage costs for their backing snapshots.',
                howToCheck: 'Review AMIs in the EC2 console. Check the "Last launched time" if available via CloudTrail.',
                fix: 'Deregister the AMI and delete the associated EBS snapshot.',
                estimatedSavings: 'Variable based on AMI size'
              },
    {
                id: 'p14',
                task: 'Clean up unused Load Balancers (ELBs)',
                impact: 'Medium',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'ELBs without attached backend instances or with zero traffic still incur hourly charges.',
                howToCheck: 'Check CloudWatch metrics (RequestCount = 0) or EC2 Console for ELBs with no registered targets.',
                fix: 'Delete unused Classic, Application, or Network Load Balancers.',
                estimatedSavings: '~$16-$20 per ELB per month'
              },
    {
                id: 'p27',
                task: 'Clean up incomplete S3 multipart uploads',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'Failed or incomplete multipart uploads to S3 leave parts in the bucket that incur storage costs but are invisible in the console.',
                howToCheck: 'Use S3 Storage Lens or AWS CLI to list multipart uploads.',
                fix: 'Create an S3 Lifecycle rule to "Delete expired object delete markers or incomplete multipart uploads" after 7 days.',
                estimatedSavings: 'Variable, up to 5% of S3 spend'
              },
    {
                id: 'p28',
                task: 'Identify and remove unused NAT Gateways',
                impact: 'Medium',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'NAT Gateways incur an hourly charge ($0.045/hr) plus data processing fees, even if no traffic flows through them.',
                howToCheck: 'Check CloudWatch metrics for NAT Gateways with zero ActiveConnectionCount or BytesOutToDestination.',
                fix: 'Delete unused NAT Gateways and update associated route tables.',
                estimatedSavings: '~$32 per month per unused NAT Gateway'
              },
    {
                id: 'p35',
                task: 'Delete unused KMS keys',
                impact: 'Low',
                effort: 'Low',
                category: 'Security, Identity, & Compliance',
                description: 'AWS charges $1/month for each customer managed KMS key, even if it is never used.',
                howToCheck: 'Check KMS console for keys with no usage metrics over the last 30 days.',
                fix: 'Schedule unused KMS keys for deletion (wait period of 7-30 days).',
                estimatedSavings: '$1 per key per month'
              },
    {
                id: 'p36',
                task: 'Terminate idle SageMaker notebook instances',
                impact: 'High',
                effort: 'Low',
                category: 'Artificial Intelligence',
                description: 'SageMaker notebooks incur hourly compute charges as long as they are in the "InService" state, even if no code is running.',
                howToCheck: 'Check SageMaker console for notebooks running continuously without active user sessions.',
                fix: 'Stop the notebook instances. Consider implementing lifecycle configurations to auto-stop idle notebooks.',
                estimatedSavings: 'Up to 70% of SageMaker notebook costs'
              },
    {
                id: 'p38',
                task: 'Delete unused WorkSpaces',
                impact: 'High',
                effort: 'Medium',
                category: 'End User Computing',
                description: 'Amazon WorkSpaces incur a monthly fee. WorkSpaces assigned to former employees or unused for months waste significant money.',
                howToCheck: 'Use the WorkSpaces Cost Optimizer solution or check CloudWatch for WorkSpaces with zero connection hours.',
                fix: 'Remove the WorkSpaces for inactive users.',
                estimatedSavings: '$25-$100+ per unused WorkSpace per month'
              },
    {
                id: 'p39',
                task: 'Delete unused ECR images',
                impact: 'Medium',
                effort: 'Low',
                category: 'Containers',
                description: 'Container registries grow over time with old, untagged, or obsolete images, incurring S3-like storage costs.',
                howToCheck: 'Check Amazon ECR repositories for thousands of untagged images.',
                fix: 'Implement ECR Lifecycle Policies to automatically expire untagged images or images older than X days.',
                estimatedSavings: 'Up to 50% of ECR storage costs'
              },
    {
                id: 'p41',
                task: 'Delete unused QuickSight SPICE capacity',
                impact: 'Medium',
                effort: 'Low',
                category: 'Business Analytics',
                description: 'QuickSight SPICE capacity is purchased in blocks. Unused capacity is still billed monthly.',
                howToCheck: 'Check QuickSight Manage SPICE capacity page to see purchased vs. used capacity.',
                fix: 'Release unused SPICE capacity blocks.',
                estimatedSavings: '$3.80 per GB per month released'
              },
    {
                id: 'p57',
                task: 'Clean up old CodeBuild projects and artifacts',
                impact: 'Low',
                effort: 'Low',
                category: 'Developer Tools',
                description: 'Old CodeBuild projects can leave behind large amounts of build artifacts in S3, incurring storage costs.',
                howToCheck: 'Review S3 buckets associated with CodeBuild and CodePipeline for old, unused artifacts.',
                fix: 'Implement S3 lifecycle policies to expire build artifacts after 30 days.',
                estimatedSavings: 'Variable, reduces S3 storage waste'
              },
    {
                id: 'p58',
                task: 'Stop idle MediaLive channels',
                impact: 'High',
                effort: 'Low',
                category: 'Media Services',
                description: 'AWS Elemental MediaLive channels incur hourly charges while running, even if no input is being processed.',
                howToCheck: 'Check the MediaLive console for channels in the "Running" state that are not actively broadcasting.',
                fix: 'Stop the idle channels.',
                estimatedSavings: 'Up to id: '
              },
    {
                id: 'p61',
                task: 'Delete unused AWS RoboMaker simulation jobs',
                impact: 'Low',
                effort: 'Low',
                category: 'Robotics',
                description: 'RoboMaker simulation jobs incur costs based on the duration and simulation units used. Old, completed jobs can sometimes retain associated resources.',
                howToCheck: 'Review the RoboMaker console for old simulation jobs and associated S3 data.',
                fix: 'Delete old simulation jobs and clean up their output data in S3.',
                estimatedSavings: 'Variable, reduces S3 storage waste'
              },
    {
                id: 'p80',
                task: 'Implement AWS Budgets and Alerts',
                impact: 'High',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'AWS Budgets can run actions when thresholds are exceeded, automatically or with manual approval. This prevents unexpected cost overruns.',
                howToCheck: 'Check AWS Budgets console to see if budgets are defined for major cost centers.',
                fix: 'Create cost and usage budgets. Configure alerts via SNS and set up automated actions (like applying an IAM policy or SCP) for critical thresholds.',
                estimatedSavings: 'Prevents massive cost spikes'
              },
    {
                id: 'p81',
                task: 'Enable AWS Cost Anomaly Detection',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'Cost Anomaly Detection uses machine learning to continuously monitor cost and usage, detecting unusual spend patterns.',
                howToCheck: 'Go to AWS Cost Management > Cost Anomaly Detection and verify if monitors are active.',
                fix: 'Create a monitor for AWS services or linked accounts and configure alert subscriptions (SNS or email).',
                estimatedSavings: 'Reduces time-to-detect for billing anomalies'
              },
    {
                id: 'p82',
                task: 'Activate Cost Allocation Tags and Categories',
                impact: 'High',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'Cost allocation tags must be activated in the Billing console to appear in reports. Cost Categories let you group costs into meaningful allocations aligned to your business structure.',
                howToCheck: 'Check Billing and Cost Management > Cost allocation tags to ensure key tags (e.g., Environment, Team) are active.',
                fix: 'Activate user-defined cost allocation tags and define AWS Cost Categories for organization-wide chargeback.',
                estimatedSavings: 'Enables precise chargeback and accountability'
              },
    {
                id: 'p87',
                task: 'Use SSM Quick Setup Resource Scheduler',
                impact: 'Medium',
                effort: 'Low',
                category: 'Compute',
                description: 'SSM Quick Setup Resource Scheduler is an AWS-native, tag-targeted tool to schedule EC2 starts and stops across accounts and regions.',
                howToCheck: 'Identify EC2 instances that only need to run during business hours.',
                fix: 'Deploy SSM Quick Setup Resource Scheduler and tag instances with the appropriate schedule tags.',
                estimatedSavings: 'Up to 70% of compute costs for scheduled instances'
              },
    {
                id: 'p20',
                task: 'Rightsize underutilized EC2 instances',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Many instances are provisioned larger than necessary. Downsizing to a smaller instance type saves money instantly.',
                howToCheck: 'Use AWS Compute Optimizer to find instances with max CPU < 20% and max Memory < 40% over 14 days.',
                fix: 'Stop the instance, change the instance type to a smaller size, and restart.',
                estimatedSavings: '50% per instance downsized by one tier'
              },
    {
                id: 'p21',
                task: 'Rightsize RDS instances',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Databases are often over-provisioned for peak loads that rarely occur.',
                howToCheck: 'Check RDS Performance Insights or CloudWatch for low CPU, Memory, and IOPS utilization.',
                fix: 'Modify the DB instance class to a smaller size during a maintenance window.',
                estimatedSavings: '50% per instance downsized by one tier'
              },
    {
                id: 'p23',
                task: 'Optimize CloudWatch Logs retention',
                impact: 'Medium',
                effort: 'Low',
                category: 'Management & Governance',
                description: 'By default, CloudWatch Logs are kept indefinitely, leading to ever-increasing storage costs.',
                howToCheck: 'Go to CloudWatch > Log groups. Sort by "Stored bytes" and check the "Retention" column.',
                fix: 'Set a retention period (e.g., 14, 30, or 90 days) for all log groups based on compliance needs.',
                estimatedSavings: 'Variable based on log volume'
              },
    {
                id: 'p85',
                task: 'Snapshot and Delete Long-Dormant RDS Instances',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Stopped RDS instances still incur storage and backup costs and auto-restart after 7 days. For long-dormant databases, snapshotting and deleting is more cost-effective.',
                howToCheck: 'Identify RDS instances that have been stopped for weeks or months, or are only needed rarely.',
                fix: 'Take a final snapshot, delete the DB instance, and restore from the snapshot only when needed.',
                estimatedSavings: 'Eliminates ongoing provisioned storage costs'
              },
    {
                id: 'p32',
                task: 'Rightsize AWS Lambda functions',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Compute',
                description: 'Lambda functions are often over-provisioned with memory, which also dictates CPU power and cost.',
                howToCheck: 'Use AWS Compute Optimizer to identify Lambda functions that are over-provisioned based on historical memory usage.',
                fix: 'Adjust the memory allocation for the Lambda function to the recommended size.',
                estimatedSavings: 'Variable, up to 50% per function'
              },
    {
                id: 'p154',
                task: 'Right-size and Park Inactive ElastiCache Instances',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Database',
                description: 'Optimize ElastiCache through a combination of parking inactive instances and right-sizing over-provisioned instances.',
                howToCheck: 'Review ElastiCache CPU, memory, and network metrics in CloudWatch.',
                fix: 'Downsize underutilized nodes, or delete clusters used for non-production environments when not in use.',
                estimatedSavings: '6-7% on ElastiCache costs'
              },
    {
                id: 'p37',
                task: 'Remove unused SQS queues and SNS topics',
                impact: 'Low',
                effort: 'Low',
                category: 'Application Integration',
                description: 'While SQS/SNS are pay-per-request, having thousands of unused queues/topics can lead to accidental polling costs or management overhead.',
                howToCheck: 'Review CloudWatch metrics (NumberOfMessagesSent = 0) for 30 days.',
                fix: 'Delete the unused queues and topics.',
                estimatedSavings: 'Variable, reduces polling waste'
              },
    {
                id: 'p146',
                task: 'Pause Idle Amazon Redshift Clusters',
                impact: 'Medium',
                effort: 'Low',
                category: 'Analytics',
                description: 'Redshift clusters running 24/7 for workloads that only require intermittent access (e.g., daily reporting) waste compute resources.',
                howToCheck: 'Analyze Redshift cluster CPU and database connection metrics in CloudWatch.',
                fix: 'Use the Redshift Pause and Resume feature to suspend clusters during non-working hours or switch to Redshift Serverless.',
                estimatedSavings: 'Up to 50% on Redshift compute costs'
              },
    {
                id: 'p15',
                task: 'Terminate idle Redshift clusters',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Redshift clusters running 24/7 for periodic analytics workloads are highly inefficient.',
                howToCheck: 'Review Redshift cluster CPU utilization and query execution metrics in CloudWatch.',
                fix: 'Pause and Resume clusters for intermittent workloads, or migrate to Redshift Serverless.',
                estimatedSavings: 'Up to 50% of Redshift spend'
              },
    {
                id: 'p156',
                task: 'Consolidate Overlapping CSP Functionality',
                impact: 'Medium',
                effort: 'High',
                category: 'Management & Governance',
                description: 'Select single providers where overlapping functionality exists across different Cloud Service Providers (CSPs).',
                howToCheck: 'Conduct a scheduled review of IT and Business tools to identify duplicate solutions across AWS, Azure, and GCP.',
                fix: 'Migrate workloads to a single provider for specific functionalities to leverage volume discounts and reduce management overhead.',
                estimatedSavings: 'Variable, reduces duplicate licensing and management costs'
              }
    ]
  },
  {
    id: '2',
    title: 'Deals, Plans & Agreements',
    shortTitle: 'Deals & Plans',
    iconName: 'FileText',
    color: 'bg-blue-700',
    points: [
      'Reserved Instances (RIs)',
      'Savings Plans (SPs)',
      'Enterprise Discount Programs (EDP)',
      'Spot Instances',
      'Bring Your Own License (BYOL)'
    ],
    practices: [
    {
                id: 'p101',
                task: 'Identify and close unnecessary vendor license fees',
                impact: 'High',
                effort: 'Low',
                category: 'Cloud Financial Management',
                description: 'Cloud migrations often leave behind unused on-premises or third-party software licenses that continue to incur costs.',
                howToCheck: 'Audit software inventory and compare it against actual usage in the cloud environment.',
                fix: 'Cancel unused licenses, right-size existing agreements, or switch to cloud-native pay-as-you-go alternatives.',
                estimatedSavings: 'Variable, eliminates wasted license spend'
              },
    {
                id: 'p123',
                task: 'Leverage Spot Instances for Non-Critical Tasks',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Use spot-pricing for expected elasticity and non-critical, fault-tolerant workloads to significantly reduce compute rates.',
                howToCheck: 'Identify batch processing, background jobs, or CI/CD pipelines running on On-Demand instances.',
                fix: 'Transition these workloads to Spot Instances or Spot Fleet for steep discounts.',
                estimatedSavings: 'Up to 90% discount over On-Demand'
              },
    {
                id: 'p4',
                task: 'Purchase Compute Savings Plans',
                impact: 'High',
                effort: 'Low',
                category: 'Compute',
                description: 'Savings Plans offer up to 72% savings compared to On-Demand pricing in exchange for a 1- or 3-year compute usage commitment.',
                howToCheck: 'Go to AWS Cost Management > Savings Plans > Recommendations. Review the 1-year or 3-year recommendations.',
                fix: 'Purchase the recommended Savings Plan based on your steady-state usage.',
                estimatedSavings: '20% - 72% of compute spend'
              },
    {
                id: 'p5',
                task: 'Utilize RDS Reserved Instances',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'Reserved DB instances provide a significant discount compared to On-Demand DB instance pricing.',
                howToCheck: 'Analyze RDS usage in Cost Explorer to find steady-state databases running 24/7.',
                fix: 'Purchase RDS Reserved Instances for predictable, long-running database workloads.',
                estimatedSavings: 'Up to 69% of RDS spend'
              },
    {
                id: 'p70',
                task: 'Purchase Redshift Reserved Nodes',
                impact: 'Medium',
                effort: 'Low',
                category: 'Analytics',
                description: 'If you run Redshift clusters 24/7, Reserved Nodes offer significant discounts over On-Demand.',
                howToCheck: 'Analyze Redshift cluster uptime in Cost Explorer.',
                fix: 'Purchase 1-year or 3-year Reserved Nodes for steady-state clusters.',
                estimatedSavings: 'Up to 75% of Redshift compute spend'
              },
    {
                id: 'p16',
                task: 'Purchase ElastiCache Reserved Nodes',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'ElastiCache nodes running continuously can benefit from 1- or 3-year commitments.',
                howToCheck: 'Review ElastiCache node uptime and utilization in Cost Explorer.',
                fix: 'Purchase Reserved Nodes for steady-state Redis or Memcached clusters.',
                estimatedSavings: 'Up to 55% of ElastiCache spend'
              },
    {
                id: 'p17',
                task: 'Commit to DynamoDB Reserved Capacity',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'If you have predictable read/write throughput on DynamoDB, reserved capacity offers significant discounts.',
                howToCheck: 'Analyze DynamoDB provisioned throughput metrics over the last 30 days.',
                fix: 'Purchase DynamoDB Reserved Capacity for the baseline throughput.',
                estimatedSavings: 'Up to 54% of DynamoDB provisioned throughput costs'
              },
    {
                id: 'p29',
                task: 'Purchase OpenSearch Reserved Instances',
                impact: 'Medium',
                effort: 'Low',
                category: 'Analytics',
                description: 'Amazon OpenSearch Service offers Reserved Instances that provide a significant discount compared to On-Demand pricing.',
                howToCheck: 'Analyze OpenSearch cluster usage in Cost Explorer to identify steady-state clusters.',
                fix: 'Purchase Reserved Instances for the specific instance types used in your steady-state clusters.',
                estimatedSavings: 'Up to 50% of OpenSearch compute spend'
              },
    {
                id: 'p42',
                task: 'Purchase SageMaker Savings Plans',
                impact: 'High',
                effort: 'Low',
                category: 'Artificial Intelligence',
                description: 'SageMaker Savings Plans offer up to 64% discount in exchange for a 1- or 3-year commitment to a consistent amount of usage.',
                howToCheck: 'Check AWS Cost Explorer > Savings Plans > Recommendations for SageMaker.',
                fix: 'Purchase the recommended SageMaker Savings Plan.',
                estimatedSavings: 'Up to 64% of SageMaker spend'
              },
    {
                id: 'p43',
                task: 'Optimize QuickSight author/reader pricing',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Business Analytics',
                description: 'QuickSight offers different pricing for Authors vs. Readers. Paying for Author licenses for users who only view dashboards is wasteful.',
                howToCheck: 'Audit QuickSight user roles and activity.',
                fix: 'Downgrade inactive Authors to Readers, or implement capacity pricing for large reader bases.',
                estimatedSavings: 'Up to id: '
              },
    {
                id: 'p22',
                task: 'Use Spot Instances for fault-tolerant workloads',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Spot instances use spare AWS capacity and are available at massive discounts, but can be interrupted.',
                howToCheck: 'Identify stateless, fault-tolerant, or flexible workloads (e.g., batch processing, CI/CD runners, big data).',
                fix: 'Configure Auto Scaling Groups to use a mix of Spot and On-Demand instances.',
                estimatedSavings: 'Up to 90% compared to On-Demand'
              },
    {
                id: 'p48',
                task: 'Use Spot instances for SageMaker training',
                impact: 'High',
                effort: 'Medium',
                category: 'Artificial Intelligence',
                description: 'Machine learning training jobs are often fault-tolerant and can be resumed from checkpoints.',
                howToCheck: 'Review SageMaker training jobs using On-Demand instances.',
                fix: 'Enable "Managed Spot Training" in SageMaker to use spare capacity.',
                estimatedSavings: 'Up to 90% of training compute costs'
              },
    {
                id: 'p18',
                task: 'Use CloudFront Security Savings Bundle',
                impact: 'Medium',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'A flexible pricing model that saves up to 30% on CloudFront bills in exchange for a monthly spend commitment.',
                howToCheck: 'Review CloudFront usage and recommendations in the AWS Billing console.',
                fix: 'Purchase a CloudFront Security Savings Bundle based on historical monthly spend.',
                estimatedSavings: 'Up to 30% of CloudFront spend'
              }
    ]
  },
  {
    id: '3',
    title: 'Architectural Re-design',
    shortTitle: 'Architecture',
    iconName: 'LayoutTemplate',
    color: 'bg-blue-500',
    points: [
      'Elastic capacity model optimization',
      'Rightsizing & scaling strategy',
      'Network & egress cost architecture',
      'Resilience vs. cost trade-off design',
      'Platform & service selection optimization'
    ],
    practices: [
    {
                id: 'p116',
                task: 'Assess Autoscaling Rules and Implementation',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Review horizontal and vertical scaling rules implemented and actually used by the workloads.',
                howToCheck: 'Check Auto Scaling Groups (ASG) configuration, scaling policies, and CloudWatch metrics for scaling activity.',
                fix: 'Configure dynamic or predictive scaling policies to closely match capacity with demand, rather than over-provisioning statically.',
                estimatedSavings: '15-40% on compute costs'
              },
    {
                id: 'p132',
                task: 'Selectively Use Glue or EMR for ETL Jobs',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Support users to select the most cost-effective tool (EMR vs. Glue) for specific ETL pipelines based on job duration and complexity.',
                howToCheck: 'Review existing AWS Glue and EMR costs, job execution times, and cluster utilization.',
                fix: 'Migrate long-running, complex jobs to EMR and short, serverless-friendly jobs to Glue.',
                estimatedSavings: 'Optimizes analytics spend based on workload profile'
              },
    {
                id: 'p147',
                task: 'Optimize Amazon Athena Queries with Partitioning',
                impact: 'High',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Athena charges per TB of data scanned. Unpartitioned data or inefficient formats lead to excessive scanning and high costs.',
                howToCheck: 'Review Athena query execution statistics and billing for high data scanned metrics.',
                fix: 'Partition data in S3 (e.g., by date) and convert data to columnar formats like Parquet or ORC to minimize data scanned.',
                estimatedSavings: '30-90% on Athena query costs'
              },
    {
                id: 'p151',
                task: 'Optimize API Gateway Caching and Throttling',
                impact: 'Medium',
                effort: 'Low',
                category: 'Networking & Content Delivery',
                description: 'High volumes of API requests to backend services increase both API Gateway and backend compute costs.',
                howToCheck: 'Review API Gateway request counts and backend integration latency in CloudWatch.',
                fix: 'Enable API Gateway caching for frequent, static responses and implement throttling to prevent abuse and cost spikes.',
                estimatedSavings: '10-30% on API Gateway and backend compute'
              },
    {
                id: 'p159',
                task: 'Optimize AWS Lambda Cold Starts',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Compute',
                description: 'New container initialization can result in 100 ms-3 sec delay. Optimize to improve response times and reduce compute duration.',
                howToCheck: 'Monitor Lambda InitDuration metrics in CloudWatch or X-Ray.',
                fix: 'Use provisioned concurrency for critical apps, optimize initialization via lazy loading, and reduce package size by removing unneeded dependencies.',
                estimatedSavings: 'Improves performance, potentially lowers compute duration'
              },
    {
                id: 'p160',
                task: 'Optimize AWS Lambda Warm Starts and Execution Time',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Compute',
                description: 'Reduce execution time by optimizing code at the external dependency level and algorithm level.',
                howToCheck: 'Analyze Lambda Duration metrics and X-Ray traces for bottlenecks in external API calls or database queries.',
                fix: 'Reuse connections to databases/APIs outside the handler, increase CPU/memory if compute-bound, cache slowly changing values, and offload async tasks.',
                estimatedSavings: 'Directly reduces Lambda billed duration'
              },
    {
                id: 'p161',
                task: 'Optimize ECS on Fargate Task Start Time',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Containers',
                description: 'Task start time varies widely due to factors like container image size. Optimize to ensure rapid scaling.',
                howToCheck: 'Monitor task provisioning times during scaling events.',
                fix: 'Use smaller, optimized container images (e.g., Alpine Linux) and cache images with Amazon ECR for faster startup.',
                estimatedSavings: 'Improves scaling responsiveness'
              },
    {
                id: 'p162',
                task: 'Mitigate ECS on Fargate Cold Start Latency',
                impact: 'Medium',
                effort: 'Low',
                category: 'Containers',
                description: 'Delays can occur when new tasks are launched after inactivity.',
                howToCheck: 'Monitor application latency metrics during initial traffic spikes.',
                fix: 'Pre-warm tasks using scheduled triggers or maintain a minimum number of running tasks in the Auto Scaling configuration.',
                estimatedSavings: 'Improves user experience during traffic spikes'
              },
    {
                id: 'p6',
                task: 'Implement Auto Scaling',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Ensure you only run the instances you need by automatically scaling in during low demand.',
                howToCheck: 'Review static EC2 clusters or ECS services with fixed desired counts.',
                fix: 'Configure Auto Scaling Groups with target tracking policies based on CPU or custom metrics.',
                estimatedSavings: '20% - 40% of cluster compute costs'
              },
    {
                id: 'p7',
                task: 'Optimize Data Transfer Costs (VPC Endpoints)',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'Traffic to AWS services like S3 or DynamoDB through a NAT Gateway incurs data processing charges.',
                howToCheck: 'Check NAT Gateway CloudWatch metrics for high BytesOutToDestination. Review VPC routing tables.',
                fix: 'Create VPC Gateway Endpoints for S3 and DynamoDB to route traffic internally for free.',
                estimatedSavings: 'Eliminates NAT Gateway processing fees for S3/DynamoDB'
              },
    {
                id: 'p8',
                task: 'S3 Intelligent-Tiering',
                impact: 'High',
                effort: 'Low',
                category: 'Storage',
                description: 'Automatically moves data to the most cost-effective access tier based on access frequency.',
                howToCheck: 'Identify S3 buckets with large amounts of data in the Standard storage class that are rarely accessed.',
                fix: 'Create an S3 Lifecycle rule to transition objects to Intelligent-Tiering after 30 days.',
                estimatedSavings: 'Up to 40% of S3 storage costs'
              },
    {
                id: 'p71',
                task: 'Use S3 One Zone-IA for reproducible data',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'S3 One Zone-IA costs 20% less than Standard-IA but stores data in a single AZ. Ideal for secondary backups or easily reproducible data.',
                howToCheck: 'Identify buckets containing non-critical, reproducible data (e.g., thumbnails, processed logs).',
                fix: 'Update S3 Lifecycle policies to transition this data to One Zone-IA instead of Standard-IA.',
                estimatedSavings: '20% less than S3 Standard-IA'
              },
    {
                id: 'p72',
                task: 'Use DynamoDB On-Demand for unpredictable workloads',
                impact: 'High',
                effort: 'Low',
                category: 'Database',
                description: 'Provisioned capacity can be expensive if workloads are highly spiky or unpredictable, leading to over-provisioning.',
                howToCheck: 'Review DynamoDB tables with low average utilization but high provisioned capacity to handle rare spikes.',
                fix: 'Switch the table to On-Demand capacity mode.',
                estimatedSavings: 'Up to 70% for spiky workloads'
              },
    {
                id: 'p73',
                task: 'Optimize inter-AZ data transfer',
                impact: 'High',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'Data transfer between Availability Zones costs $0.01/GB in each direction. Chatty microservices across AZs can generate massive bills.',
                howToCheck: 'Use VPC Flow Logs and Cost Explorer to identify high "DataTransfer-Regional-Bytes".',
                fix: 'Keep highly communicative services in the same AZ, or use topology-aware routing in Kubernetes.',
                estimatedSavings: 'Up to 50% of internal data transfer costs'
              },
    {
                id: 'p74',
                task: 'Partition S3 data for Athena',
                impact: 'High',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Athena charges per TB of data scanned. Querying unpartitioned data scans the entire bucket.',
                howToCheck: 'Review Athena query history for queries scanning large amounts of data.',
                fix: 'Partition S3 data by date, region, or other common query filters, and use columnar formats like Parquet.',
                estimatedSavings: 'Up to 90% of Athena query costs'
              },
    {
                id: 'p75',
                task: 'Enable EC2 hibernation',
                impact: 'Medium',
                effort: 'Low',
                category: 'Compute',
                description: 'Instead of keeping instances running to preserve memory state, hibernation saves the RAM to EBS and stops the instance, stopping compute charges.',
                howToCheck: 'Identify instances that run intermittently but need to maintain state (e.g., developer desktops, complex initialization).',
                fix: 'Enable hibernation on the EC2 instance and hibernate instead of stopping.',
                estimatedSavings: 'Saves compute costs during idle periods'
              },
    {
                id: 'p90',
                task: 'Optimize RDS storage: switch/tune gp3 + enable Storage Autoscaling',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'RDS supports gp2/gp3 and lets you tune gp3 IOPS/throughput; autoscaling grows storage when space runs low, enabling smaller initial allocations.',
                howToCheck: 'Review DB storage type and provisioned IOPS/throughput; identify gp2/PIOPS where gp3 is viable and IOPS is significantly above observed need.',
                fix: 'Modify DB storage to gp3 and rightsize IOPS/throughput; enable Storage Autoscaling with a max cap.',
                estimatedSavings: '~5–20% of RDS storage/IOPS spend'
              },
    {
                id: 'p122',
                task: 'Implement Dynamic Scaling and Resource Pooling',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Avoid static provisioning by pooling resources and using dynamic scaling to match capacity with demand.',
                howToCheck: 'Review Auto Scaling Group (ASG) configurations and target tracking policies for EC2 and ECS.',
                fix: 'Configure dynamic scaling based on CPU, memory, or custom metrics to scale in during off-peak hours.',
                estimatedSavings: '15-40% on compute costs'
              },
    {
                id: 'p125',
                task: 'Relocate Heavily Communicating Apps',
                impact: 'High',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'Reduce inter-region or cross-AZ traffic by ensuring that applications with heavy communication are co-located.',
                howToCheck: 'Analyze VPC Flow Logs and Cost Explorer data transfer costs to identify chatty cross-AZ/Region services.',
                fix: 'Move instances or services to the same Availability Zone to minimize data transfer charges.',
                estimatedSavings: 'Significant reduction in data transfer costs'
              },
    {
                id: 'p126',
                task: 'Perform Intra-Region Caching and Utilize CDNs',
                impact: 'High',
                effort: 'Medium',
                category: 'Networking & Content Delivery',
                description: 'Utilize content-delivery networks (CDNs) and intra-region caching to minimize expensive egress traffic.',
                howToCheck: 'Identify high outbound data transfer costs to the internet in Cost Explorer.',
                fix: 'Implement Amazon CloudFront or ElastiCache to serve frequently accessed content closer to the user.',
                estimatedSavings: 'Variable, lowers egress rates'
              },
    {
                id: 'p127',
                task: 'Use Dedicated Direct Connects for Heavy DC Traffic',
                impact: 'High',
                effort: 'High',
                category: 'Networking & Content Delivery',
                description: 'For high-volume on-premises to cloud traffic, dedicated connections are often more cost-effective than VPNs over the internet.',
                howToCheck: 'Review VPN data transfer costs and bandwidth utilization between AWS and on-premises data centers.',
                fix: 'Provision AWS Direct Connect for heavy, consistent backbone traffic to secure lower per-GB data transfer rates.',
                estimatedSavings: 'Lower per-GB transfer rates'
              },
    {
                id: 'p137',
                task: 'Optimize Container Cluster Scaling and Pod Sizing',
                impact: 'High',
                effort: 'High',
                category: 'Containers',
                description: 'Container clusters (EKS/ECS) often suffer from low node utilization due to poor pod right-sizing and inefficient cluster scaling.',
                howToCheck: 'Use tools like Kubecost or AWS Compute Optimizer to analyze CPU/Memory requests vs. actual usage.',
                fix: 'Right-size pod resource requests/limits and implement efficient node auto-scaling (e.g., Karpenter for EKS).',
                estimatedSavings: '30-50% on container infrastructure'
              },
    {
                id: 'p166',
                task: 'Implement a Standardized Compute Selection Framework',
                impact: 'Medium',
                effort: 'Low',
                category: 'Compute',
                description: 'Establish clear enterprise and application criteria (e.g., infrastructure cost, maintenance overhead, state handling, OS control) to govern compute service selection.',
                howToCheck: 'Review the architectural decision records (ADRs) for recent projects to see if compute choices align with standardized criteria.',
                fix: 'Create a decision matrix prioritizing managed services (Lambda, Fargate) over self-managed infrastructure (EC2, self-managed Kubernetes) based on scaling, state, and control requirements.',
                estimatedSavings: 'Prevents over-provisioning and reduces long-term technical debt'
              },
    {
                id: 'p30',
                task: 'Use DynamoDB Infrequent Access (IA) Table Class',
                impact: 'Medium',
                effort: 'Low',
                category: 'Database',
                description: 'DynamoDB Standard-IA table class reduces storage costs by 60% for tables that store data accessed infrequently.',
                howToCheck: 'Identify DynamoDB tables where storage costs exceed throughput costs (reads/writes).',
                fix: 'Update the table class to Standard-IA in the DynamoDB console or via AWS CLI.',
                estimatedSavings: 'Up to 60% of DynamoDB storage costs'
              },
    {
                id: 'p45',
                task: 'Use SQS for decoupling and batching',
                impact: 'Medium',
                effort: 'High',
                category: 'Application Integration',
                description: 'Synchronous API calls can lead to idle compute time waiting for responses. Decoupling with SQS allows workers to process messages in batches.',
                howToCheck: 'Identify synchronous microservice communication patterns with high wait times.',
                fix: 'Introduce SQS queues and process messages asynchronously in batches using Lambda or ECS.',
                estimatedSavings: 'Reduces compute wait time by up to 80%'
              },
    {
                id: 'p46',
                task: 'Implement API Gateway caching',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Front-End Web & Mobile',
                description: 'Repeated requests to backend services (Lambda, EC2) cost money per invocation. Caching at the API Gateway layer prevents backend execution.',
                howToCheck: 'Identify read-heavy API endpoints with relatively static data.',
                fix: 'Enable API Gateway caching for specific stages and configure appropriate TTLs.',
                estimatedSavings: 'Reduces backend compute costs significantly'
              },
    {
                id: 'p49',
                task: 'Optimize WorkSpaces running mode',
                impact: 'High',
                effort: 'Low',
                category: 'End User Computing',
                description: 'WorkSpaces can run in "AlwaysOn" (billed monthly) or "AutoStop" (billed hourly). Choosing the wrong mode wastes money.',
                howToCheck: 'Analyze WorkSpaces usage hours. The break-even point is typically around 80 hours/month.',
                fix: 'Switch users with < 80 hours/month to AutoStop mode. Switch users with > 80 hours/month to AlwaysOn.',
                estimatedSavings: 'Up to 40% per WorkSpace'
              },
    {
                id: 'p50',
                task: 'Use EFS Lifecycle Management',
                impact: 'High',
                effort: 'Low',
                category: 'Storage',
                description: 'EFS Standard storage is expensive. Files that are rarely accessed should be moved to EFS Infrequent Access (IA).',
                howToCheck: 'Check EFS file systems without lifecycle policies enabled.',
                fix: 'Enable EFS Lifecycle Management to transition files to IA after 7, 14, 30, or 90 days.',
                estimatedSavings: 'Up to 92% of EFS storage costs'
              },
    {
                id: 'p51',
                task: 'Use Step Functions Express Workflows',
                impact: 'High',
                effort: 'Medium',
                category: 'Application Integration',
                description: 'Standard Workflows are billed per state transition. Express Workflows are billed by execution time and memory, which is much cheaper for high-volume, short-duration workflows.',
                howToCheck: 'Identify Standard Step Functions with high execution volumes and durations under 5 minutes.',
                fix: 'Migrate the state machine to an Express Workflow.',
                estimatedSavings: 'Up to 90% for high-volume workflows'
              },
    {
                id: 'p59',
                task: 'Use AWS DataSync for large transfers',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Migration & Transfer',
                description: 'Using custom EC2 instances and scripts for data transfer can be inefficient and costly. DataSync is optimized for fast, cost-effective transfers.',
                howToCheck: 'Identify EC2 instances dedicated to moving data between on-premises and AWS, or between AWS services.',
                fix: 'Replace custom transfer scripts with AWS DataSync tasks.',
                estimatedSavings: 'Reduces EC2 compute and operational overhead'
              },
    {
                id: 'p60',
                task: 'Optimize IoT Core message payloads',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Internet of Things',
                description: 'AWS IoT Core bills in 5KB message increments. Sending a 6KB message costs the same as sending two 5KB messages.',
                howToCheck: 'Review the average payload size of messages published to IoT Core.',
                fix: 'Compress payloads or batch telemetry data to stay just under the 5KB increment boundaries.',
                estimatedSavings: 'Up to 50% of IoT Core messaging costs'
              },
    {
                id: 'p83',
                task: 'Use Scheduled Scaling for Auto Scaling Groups',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Do not stop instances in an ASG directly, as Auto Scaling will mark them unhealthy and replace them. Instead, use scheduled scaling to adjust desired capacity.',
                howToCheck: 'Identify ASGs with predictable load patterns (e.g., non-prod environments or business-hours apps).',
                fix: 'Create scheduled actions on the ASG to scale down desired capacity to 0 during off-hours and scale up before business hours.',
                estimatedSavings: 'Up to 70% for business-hours-only workloads'
              },
    {
                id: 'p84',
                task: 'Use EventBridge Scheduler for Complex Automation',
                impact: 'Medium',
                effort: 'High',
                category: 'Compute',
                description: 'For environments needing dependency checks, approval workflows, or pre-stop snapshots, use EventBridge Scheduler triggering Lambda functions.',
                howToCheck: 'Identify workloads where simple tag-based scheduling fails due to complex start/stop order dependencies.',
                fix: 'Deploy a custom Lambda function triggered by EventBridge Scheduler to orchestrate safe stop/start loops with dependency and activity checks.',
                estimatedSavings: 'Enables safe automation for complex environments'
              },
    {
                id: 'p89',
                task: 'Use Amazon RDS Proxy to reduce connection overhead',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Database',
                description: 'RDS Proxy is a managed, HA proxy that uses connection pooling to share connections efficiently; it can reduce failover impact and connection pressure.',
                howToCheck: 'Check if DB memory/CPU is dominated by high DatabaseConnections and connection churn.',
                fix: 'Deploy RDS Proxy, route application traffic through proxy endpoints, tune pooling controls (IdleClientTimeout, MaxConnectionsPercent, etc.).',
                estimatedSavings: '~5–25% of RDS instance cost'
              },
    {
                id: 'p105',
                task: 'Embed HA/DR capabilities into application design',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Applications must be designed with cloud resiliency in mind, rather than relying solely on infrastructure backups or single-site deployments.',
                howToCheck: 'Review critical applications for cross-AZ or cross-region redundancy and automated failover mechanisms.',
                fix: 'Refactor applications to use multi-AZ deployments, auto-scaling, and managed services with built-in HA.',
                estimatedSavings: 'Prevents costly downtime and data loss'
              },
    {
                id: 'p115',
                task: 'Evaluate Deployment Methods and Serverless Adoption',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Compare automatic (infra-as-a-service) vs manual deployments and assess the number of serverless functions to gauge modernization.',
                howToCheck: 'Review deployment pipelines, CloudFormation/Terraform usage, and Lambda function counts via Cost Explorer/CloudWatch.',
                fix: 'Transition manual deployments to IaC and refactor appropriate workloads to serverless (Lambda/Fargate) to reduce idle compute costs.',
                estimatedSavings: 'Variable (long-term operational and compute savings)'
              },
    {
                id: 'p121',
                task: 'Move Dedicated VMs to Serverless (FaaS)',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Shift ephemeral or event-driven workloads from dedicated virtual machines to Compute-as-a-Service (CaaS) or Functions-as-a-Service (FaaS).',
                howToCheck: 'Identify standalone VMs running microservices, batch jobs, or cron jobs with highly variable usage.',
                fix: 'Refactor applications to use AWS Lambda or AWS Fargate to eliminate idle compute time.',
                estimatedSavings: 'High (eliminates idle costs)'
              },
    {
                id: 'p164',
                task: 'Adopt Serverless (AWS Lambda) as the Default Compute Option',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Make AWS Lambda the default choice for new workloads due to its pay-per-use model, very low maintenance overhead, and very high horizontal scaling capabilities.',
                howToCheck: 'Review new application architectures and existing microservices for serverless compatibility.',
                fix: 'Default to AWS Lambda for event-driven and stateless workloads. Only move to containers (Fargate) if Lambda limits (e.g., execution time, vertical scaling) are hit.',
                estimatedSavings: 'Eliminates idle compute costs and reduces maintenance overhead'
              },
    {
                id: 'p77',
                task: 'Enable Aurora Serverless v2',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Aurora Serverless v2 scales compute capacity instantly based on load, eliminating the need to over-provision for peak traffic.',
                howToCheck: 'Identify Aurora provisioned clusters with highly variable or spiky workloads.',
                fix: 'Migrate the cluster to Aurora Serverless v2.',
                estimatedSavings: 'Up to 90% for highly variable workloads'
              },
    {
                id: 'p79',
                task: 'Optimize EMR clusters with Graviton',
                impact: 'High',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Amazon EMR supports Graviton2/3 instances, which provide significantly better price-performance for Spark and Hadoop workloads.',
                howToCheck: 'Identify EMR clusters running on x86 instances.',
                fix: 'Update the EMR cluster configuration to use Graviton instances for core and task nodes.',
                estimatedSavings: 'Up to 30% lower cost and 15% better performance'
              },
    {
                id: 'p9',
                task: 'Migrate to AWS Graviton Processors',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Graviton-based instances deliver up to 40% better price performance over comparable x86-based instances.',
                howToCheck: 'Identify EC2, RDS, or ElastiCache instances running on older generation x86 instances (e.g., m5, c5).',
                fix: 'Test workloads on Graviton instances (e.g., m6g, c6g) and update launch templates/configurations.',
                estimatedSavings: 'Up to 20% lower cost + 20% better performance'
              },
    {
                id: 'p11',
                task: 'Adopt Serverless Architectures',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Move from provisioned EC2 instances to AWS Lambda or Fargate to pay only for exact compute time used.',
                howToCheck: 'Identify low-utilization EC2 instances running simple APIs, cron jobs, or event-driven tasks.',
                fix: 'Refactor code to run as AWS Lambda functions or containerize and run on AWS Fargate.',
                estimatedSavings: 'Highly variable, often 50-90% for bursty workloads'
              },
    {
                id: 'p26',
                task: 'Modernize to containerized microservices',
                impact: 'High',
                effort: 'High',
                category: 'Containers',
                description: 'Monolithic applications on large EC2 instances often waste resources. Containers allow dense packing of workloads.',
                howToCheck: 'Identify large, monolithic applications running on EC2 with uneven resource utilization.',
                fix: 'Refactor into microservices, containerize with Docker, and deploy to Amazon EKS or ECS.',
                estimatedSavings: '30% - 50% through improved bin-packing'
              },
    {
                id: 'p33',
                task: 'Migrate Lambda to Graviton2 (arm64)',
                impact: 'Medium',
                effort: 'Low',
                category: 'Compute',
                description: 'AWS Lambda functions powered by Graviton2 processors offer up to 34% better price performance over x86.',
                howToCheck: 'Identify Lambda functions running on x86_64 architecture (especially interpreted languages like Node.js or Python).',
                fix: 'Change the function architecture to arm64 and redeploy. Test thoroughly.',
                estimatedSavings: 'Up to 20% lower cost per invocation'
              },
    {
                id: 'p54',
                task: 'Migrate to AWS Graviton for RDS/Aurora',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Graviton2/3 instances for RDS and Aurora provide better price-performance than x86 instances.',
                howToCheck: 'Identify RDS/Aurora instances running on x86 (e.g., db.r5, db.m5).',
                fix: 'Modify the database instance class to a Graviton equivalent (e.g., db.r6g). This requires a brief failover.',
                estimatedSavings: 'Up to 20% lower cost + performance boost'
              },
    {
                id: 'p92',
                task: 'Use EC2 Auto Scaling Instance Refresh for controlled rolling fleet changes',
                impact: 'High',
                effort: 'Medium',
                category: 'Compute',
                description: 'Instance Refresh enables rolling replacement using a new launch template/AMI and supports safer production rollouts (including migrations to newer instance types).',
                howToCheck: 'For ASGs, inventory groups still running older instance types/AMIs or inconsistent templates.',
                fix: 'Create a new launch template version and start an instance refresh.',
                estimatedSavings: 'Enables safe fleet optimization'
              },
    {
                id: 'p108',
                task: 'Adopt Microservices orientation',
                impact: 'High',
                effort: 'High',
                category: 'Compute',
                description: 'Encapsulation and delivery of solutions as composable, loosely coupled services enables continuous development of large scale applications.',
                howToCheck: 'Review application architecture for monolithic designs with tightly coupled dependencies.',
                fix: 'Refactor monolithic applications into microservices, explicitly describing dependencies via service endpoints.',
                estimatedSavings: 'Improves scalability and reduces maintenance overhead'
              }
    ]
  },
  {
    id: '4',
    title: 'Modernize & Switch',
    shortTitle: 'Modernize & Switch',
    iconName: 'RefreshCw',
    color: 'bg-teal-600',
    points: [
      'Replatforming & service migration',
      'Cloud-native architecture adoption',
      'Legacy-to-Modern transition',
      'Standardization & platform alignment',
      'Technology simplification & optimization'
    ],
    practices: [
    {
                id: 'p133',
                task: 'Update All Pipelines to Latest Version',
                impact: 'Low',
                effort: 'Medium',
                category: 'Developer Tools',
                description: 'Ensure all CI/CD and deployment pipelines are updated to their latest versions to benefit from performance improvements and native integrations.',
                howToCheck: 'Audit pipeline configurations, build tool versions, and deployment scripts.',
                fix: 'Upgrade pipeline tools and refactor to use native cloud integrations where applicable once all measures are implemented.',
                estimatedSavings: 'Indirect savings through improved efficiency'
              },
    {
                id: 'p144',
                task: 'Upgrade EBS Volumes to Latest Generation (gp2 to gp3)',
                impact: 'High',
                effort: 'Low',
                category: 'Storage',
                description: 'Amazon EBS gp3 volumes offer up to 20% lower price per GB than gp2 volumes and allow independent scaling of IOPS and throughput.',
                howToCheck: 'Use AWS Compute Optimizer or Cost Explorer to identify gp2 volumes.',
                fix: 'Modify volume types from gp2 to gp3 without downtime via the EC2 console or CLI.',
                estimatedSavings: 'Up to 20% on EBS storage costs'
              },
    {
                id: 'p100',
                task: 'Update data formats and schemas for analytics',
                impact: 'High',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Using optimized data formats (like Parquet or ORC) and suggested schemas significantly reduces storage costs and improves query performance in analytics services.',
                howToCheck: 'Review S3 buckets used for data lakes to see if data is stored in raw, uncompressed formats (like CSV or JSON).',
                fix: 'Implement ETL jobs (e.g., using AWS Glue) to convert raw data into columnar formats and partition it appropriately.',
                estimatedSavings: 'Up to 80% reduction in storage and query costs'
              },
    {
                id: 'p135',
                task: 'Right-size and Modernize Relational Databases',
                impact: 'High',
                effort: 'Medium',
                category: 'Database',
                description: 'Databases are often over-provisioned for peak load. Modernize to serverless or right-size existing instances.',
                howToCheck: 'Review RDS/Aurora CPU, memory, and connection metrics in CloudWatch over a 4-week period.',
                fix: 'Downsize underutilized RDS instances, or migrate highly variable workloads to Amazon Aurora Serverless v2.',
                estimatedSavings: '20-50% on database costs'
              },
    {
                id: 'p157',
                task: 'Shift from IT-Owned to Cloud-Managed Services',
                impact: 'High',
                effort: 'High',
                category: 'Database',
                description: 'Shift from self-managed databases (e.g., PostgreSQL on EC2) to cloud-managed services (e.g., Cloud SQL, RDS, Azure Synapse).',
                howToCheck: 'Identify EC2 instances running database engines or other services that have managed equivalents.',
                fix: 'Migrate to managed services to reduce operational overhead, patching, and backup management costs.',
                estimatedSavings: 'Significant reduction in operational overhead'
              },
    {
                id: 'p165',
                task: 'Standardize on ECS with Fargate for Container Orchestration',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Containers',
                description: 'When serverless (Lambda) is not viable, use ECS on Fargate as the primary container platform to avoid the high maintenance overhead and security hardening required by EC2-backed clusters or Kubernetes (EKS).',
                howToCheck: 'Audit current container deployments (ECS on EC2, EKS) to assess if the complexity and management overhead are justified by the workload requirements.',
                fix: 'Migrate containerized workloads to ECS on Fargate. Delay support for Kubernetes (EKS) and EC2-backed ECS until a concrete, unavoidable need arises.',
                estimatedSavings: 'Reduces infrastructure management costs and improves security posture'
              },
    {
                id: 'p167',
                task: 'Delay Kubernetes (EKS) Adoption Until Strictly Necessary',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Containers',
                description: 'EKS (Kubernetes) carries a substantial increase in difficulty to use and maintain. Delay support for Kubernetes until a concrete need arises that ECS cannot fulfill.',
                howToCheck: 'Review the rationale for any proposed or existing EKS clusters. Check if the workload requires extensive cluster control or specific Kubernetes features.',
                fix: 'Default to ECS on Fargate for containerized workloads. Only approve EKS if the application strictly requires Kubernetes-native orchestration or multi-cloud portability.',
                estimatedSavings: 'Avoids unnecessary operational overhead and control plane costs'
              },
    {
                id: 'p102',
                task: 'Define a comprehensive Cloud Strategy and adoption guidelines',
                impact: 'High',
                effort: 'High',
                category: 'Management & Governance',
                description: 'A clear cloud strategy provides guidelines on architecture cornerstones, principles, roadmaps, and aligns IT with business goals, avoiding ad-hoc migrations.',
                howToCheck: 'Review existing IT documentation for a formalized cloud strategy, adoption guidelines, and business alignment metrics.',
                fix: 'Develop and publish a cloud strategy document detailing principles, target operating model, and strategic trade-offs.',
                estimatedSavings: 'Prevents costly architectural rework'
              },
    {
                id: 'p103',
                task: 'Design an integrated Cloud Security and Risk Management Framework',
                impact: 'High',
                effort: 'High',
                category: 'Security, Identity, & Compliance',
                description: 'Moving beyond physical separation, a cloud-native security framework addresses material risks, data security, and compliance in a multi-cloud environment.',
                howToCheck: 'Evaluate if security policies are applied case-by-case or through a unified, automated framework.',
                fix: 'Develop a comprehensive cloud risk management framework and implement automated security posture management tools.',
                estimatedSavings: 'Reduces risk of costly security breaches'
              },
    {
                id: 'p104',
                task: 'Define and implement standardized Cloud Landing Zones',
                impact: 'High',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'Standardized landing zones provide a secure, multi-account environment with pre-configured networking, security, and governance baselines.',
                howToCheck: 'Check if new cloud workloads are deployed into ad-hoc environments or standardized, automated landing zones.',
                fix: 'Use AWS Control Tower or custom automation to define and deploy standardized landing zones for all new workloads.',
                estimatedSavings: 'Reduces setup time and ensures compliance'
              },
    {
                id: 'p76',
                task: 'Use AMD EPYC instances (e.g., m5a)',
                impact: 'Medium',
                effort: 'Low',
                category: 'Compute',
                description: 'AMD-powered EC2 instances (ending in "a") are 10% cheaper than their Intel counterparts and require no architecture changes (both are x86).',
                howToCheck: 'Identify instances running on Intel x86 (e.g., m5, c5, r5).',
                fix: 'Change the instance type to the AMD equivalent (e.g., m5a, c5a, r5a).',
                estimatedSavings: '10% of compute costs'
              },
    {
                id: 'p78',
                task: 'Use Athena instead of Redshift for ad-hoc queries',
                impact: 'High',
                effort: 'Medium',
                category: 'Analytics',
                description: 'Running a 24/7 Redshift cluster for occasional ad-hoc queries is highly inefficient.',
                howToCheck: 'Identify Redshift clusters used primarily for infrequent, ad-hoc reporting.',
                fix: 'Export data to S3 and use Amazon Athena to query it on-demand (pay per query).',
                estimatedSavings: 'Up to 80% of analytics compute spend'
              },
    {
                id: 'p10',
                task: 'Upgrade EBS volumes from gp2 to gp3',
                impact: 'Medium',
                effort: 'Low',
                category: 'Storage',
                description: 'gp3 volumes offer up to 20% lower price per GB than gp2 volumes and allow scaling IOPS independently of capacity.',
                howToCheck: 'Use AWS Compute Optimizer or EC2 console to find volumes using the gp2 type.',
                fix: 'Modify the volume type from gp2 to gp3. This can be done with zero downtime.',
                estimatedSavings: 'Up to 20% per volume'
              },
    {
                id: 'p24',
                task: 'Migrate from commercial DBs to Aurora',
                impact: 'High',
                effort: 'High',
                category: 'Database',
                description: 'Commercial databases (Oracle, SQL Server) carry heavy licensing costs. Amazon Aurora offers commercial-grade performance at open-source costs.',
                howToCheck: 'Identify RDS instances running Oracle or SQL Server.',
                fix: 'Use AWS Schema Conversion Tool (SCT) and Database Migration Service (DMS) to migrate to Aurora PostgreSQL/MySQL.',
                estimatedSavings: 'Up to 90% reduction in database costs'
              },
    {
                id: 'p25',
                task: 'Use S3 Glacier for long-term archiving',
                impact: 'High',
                effort: 'Medium',
                category: 'Storage',
                description: 'Data retained for compliance or long-term archiving should not sit in S3 Standard.',
                howToCheck: 'Identify S3 buckets containing historical backups, logs, or media archives rarely accessed.',
                fix: 'Create lifecycle rules to move data to S3 Glacier Flexible Retrieval or Deep Archive.',
                estimatedSavings: 'Up to 95% compared to S3 Standard'
              },
    {
                id: 'p52',
                task: 'Migrate from self-managed Kafka to MSK',
                impact: 'Medium',
                effort: 'High',
                category: 'Analytics',
                description: 'Managing Kafka on EC2 requires significant operational overhead, over-provisioning, and dedicated ZooKeeper nodes.',
                howToCheck: 'Identify EC2 instances running Apache Kafka.',
                fix: 'Migrate to Amazon Managed Streaming for Apache Kafka (MSK) Serverless to pay only for throughput.',
                estimatedSavings: 'Reduces operational overhead and infrastructure costs'
              },
    {
                id: 'p53',
                task: 'Switch from REST APIs to HTTP APIs in API Gateway',
                impact: 'Medium',
                effort: 'Medium',
                category: 'Front-End Web & Mobile',
                description: 'HTTP APIs are up to 71% cheaper than REST APIs in Amazon API Gateway, while offering core serverless API functionality.',
                howToCheck: 'Review existing REST APIs in API Gateway that do not require advanced features (like request validation or WAF).',
                fix: 'Recreate the API as an HTTP API and update client endpoints.',
                estimatedSavings: 'Up to 71% of API Gateway costs'
              },
    {
                id: 'p55',
                task: 'Modernize to AWS Fargate for ECS/EKS',
                impact: 'Medium',
                effort: 'High',
                category: 'Containers',
                description: 'Managing EC2 worker nodes for ECS/EKS often leads to unused capacity (poor bin-packing). Fargate provisions exact compute per container.',
                howToCheck: 'Analyze EC2 cluster utilization for ECS/EKS. If CPU/Memory reservation is < 60%, you are wasting capacity.',
                fix: 'Migrate container workloads to AWS Fargate serverless compute.',
                estimatedSavings: 'Eliminates EC2 waste, though per-vCPU cost is slightly higher'
              },
    {
                id: 'p56',
                task: 'Migrate to Amazon Linux 2023',
                impact: 'Low',
                effort: 'Medium',
                category: 'Compute',
                description: 'Amazon Linux 2023 is optimized for AWS, boots faster, and has a smaller footprint than older OSes or commercial Linux distributions.',
                howToCheck: 'Identify EC2 instances running Amazon Linux 1/2, CentOS, or RHEL (which carries a license fee).',
                fix: 'Update AMIs and launch templates to use Amazon Linux 2023.',
                estimatedSavings: 'Eliminates RHEL/SLES license fees, improves performance'
              },
    {
                id: 'p106',
                task: 'Adopt API-led connectivity and product-centric approach',
                impact: 'High',
                effort: 'High',
                category: 'Application Integration',
                description: 'Exposing services via lightweight, technology-agnostic APIs reduces complexity, overhead, and enables new business capabilities.',
                howToCheck: 'Evaluate if applications use point-to-point integrations or a centralized API management strategy.',
                fix: 'Implement Amazon API Gateway and adopt an API-first design approach for all new services.',
                estimatedSavings: 'Reduces integration costs and accelerates development'
              },
    {
                id: 'p107',
                task: 'Develop a cloud skills and certification program',
                impact: 'High',
                effort: 'Medium',
                category: 'Management & Governance',
                description: 'A lack of cloud skills hinders adoption and optimization. Investing in training boosts cloud maturity and enables teams to leverage advanced cloud capabilities.',
                howToCheck: 'Assess the percentage of employees with appropriate cloud soft skills and certifications.',
                fix: 'Implement a structured training program, incentivize certifications, and align enterprise compensation schemes with cloud adoption goals.',
                estimatedSavings: 'Increases team efficiency and innovation'
              },
    {
                id: 'p109',
                task: 'Utilize Container-based computing',
                impact: 'High',
                effort: 'Medium',
                category: 'Containers',
                description: 'Containers provide true application portability, low overhead, high density, and a common operational model across environments.',
                howToCheck: 'Check if applications are deployed directly on EC2 instances rather than using container orchestration.',
                fix: 'Containerize applications using Docker and deploy them using Amazon ECS or EKS.',
                estimatedSavings: 'Increases compute density and reduces infrastructure costs'
              }
    ]
  }
];

export const SERVICES: AwsService[] = [
  { id: 's1', name: 'Analytics', size: '>30 products', isTop: true, iconName: 'BarChart3', practices: [] },
  { id: 's2', name: 'Application Integration', size: '<10 products', isTop: false, iconName: 'Combine', practices: [] },
  { id: 's3', name: 'Artificial Intelligence', size: '>30 products', isTop: true, iconName: 'BrainCircuit', practices: [] },
  { id: 's4', name: 'Blockchain', size: '<10 products', isTop: false, iconName: 'Link', practices: [] },
  { id: 's5', name: 'Business Analytics', size: '10-30 products', isTop: false, iconName: 'LineChart', practices: [] },
  { id: 's6', name: 'Cloud Financial Management', size: '<10 products', isTop: false, iconName: 'CloudCog', practices: [] },
  { id: 's7', name: 'Compute', size: '>30 products', isTop: true, iconName: 'Server', practices: [] },
  { id: 's8', name: 'Containers', size: '<10 products', isTop: false, iconName: 'Box', practices: [] },
  { id: 's9', name: 'Database', size: '10-30 products', isTop: true, iconName: 'Database', practices: [] },
  { id: 's10', name: 'Developer Tools', size: '10-30 products', isTop: false, iconName: 'Wrench', practices: [] },
  { id: 's11', name: 'End User Computing', size: '<10 products', isTop: false, iconName: 'MonitorSmartphone', practices: [] },
  { id: 's12', name: 'Front-End Web & Mobile', size: '<10 products', isTop: false, iconName: 'Smartphone', practices: [] },
  { id: 's13', name: 'Internet of Things', size: '10-30 products', isTop: false, iconName: 'Wifi', practices: [] },
  { id: 's14', name: 'Management & Governance', size: '>30 products', isTop: false, iconName: 'Settings', practices: [] },
  { id: 's15', name: 'Media Services', size: '10-30 products', isTop: false, iconName: 'PlaySquare', practices: [] },
  { id: 's16', name: 'Migration & Transfer', size: '<10 products', isTop: false, iconName: 'ArrowRightLeft', practices: [] },
  { id: 's17', name: 'Networking & Content Delivery', size: '10-30 products', isTop: true, iconName: 'Network', practices: [] },
  { id: 's18', name: 'Quantum Technologies', size: '<10 products', isTop: false, iconName: 'Atom', practices: [] },
  { id: 's19', name: 'Robotics', size: '<10 products', isTop: false, iconName: 'Bot', practices: [] },
  { id: 's20', name: 'Satellite', size: '<10 products', isTop: false, iconName: 'Satellite', practices: [] },
  { id: 's21', name: 'Security, Identity, & Compliance', size: '>30 products', isTop: true, iconName: 'ShieldCheck', practices: [] },
  { id: 's22', name: 'Storage', size: '10-30 products', isTop: true, iconName: 'HardDrive', practices: [] }
];

// Helper to populate service practices from levers
SERVICES.forEach(service => {
  LEVERS.forEach(lever => {
    lever.practices.forEach(practice => {
      // Direct match or specific category mapping
      if (practice.category === service.name || 
         (service.name === 'Compute' && practice.category === 'Compute') ||
         (service.name === 'Storage' && practice.category === 'Storage') ||
         (service.name === 'Database' && practice.category === 'Database') ||
         (service.name === 'Networking & Content Delivery' && practice.category === 'Networking & Content Delivery')) {
        
        // Avoid duplicates if already added
        if (!service.practices.find(p => p.id === practice.id)) {
           service.practices.push({ ...practice, leverShortTitle: lever.shortTitle });
        }
      }
    });
  });
});
