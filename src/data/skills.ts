import { IconType } from 'react-icons';
import { 
  SiSpringboot, 
  SiKotlin, 
  SiReact, 
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiAmazonaws,
  SiDocker,
  SiJenkins,
  SiApachekafka,
  SiRedis,
  SiMysql,
  SiMariadb,
  SiPostgresql,
  SiGit,
  SiJira
} from 'react-icons/si';
import { FaDatabase, FaJava } from 'react-icons/fa';

export interface Skill {
  name: string;
  icon: IconType;
  category: 'backend' | 'frontend' | 'cloud' | 'database' | 'devops';
}

export const skills: Skill[] = [
  // Backend
  { name: 'Spring Boot', icon: SiSpringboot, category: 'backend' },
  { name: 'Java', icon: FaJava, category: 'backend' },
  { name: 'Kotlin', icon: SiKotlin, category: 'backend' },
  { name: 'JPA', icon: FaDatabase, category: 'backend' },
  { name: 'Spring Security', icon: SiSpringboot, category: 'backend' },
  { name: 'WebFlux', icon: SiSpringboot, category: 'backend' },
  
  // Frontend
  { name: 'JavaScript', icon: SiJavascript, category: 'frontend' },
  { name: 'React', icon: SiReact, category: 'frontend' },
  { name: 'TypeScript', icon: SiTypescript, category: 'frontend' },
  { name: 'Next.js', icon: SiNextdotjs, category: 'frontend' },
  { name: 'JSP', icon: FaJava, category: 'frontend' },
  
  // Cloud
  { name: 'AWS EC2', icon: SiAmazonaws, category: 'cloud' },
  { name: 'AWS RDS', icon: SiAmazonaws, category: 'cloud' },
  { name: 'AWS S3', icon: SiAmazonaws, category: 'cloud' },
  { name: 'ElastiCache', icon: SiAmazonaws, category: 'cloud' },
  { name: 'Beanstalk', icon: SiAmazonaws, category: 'cloud' },
  { name: 'CloudFront', icon: SiAmazonaws, category: 'cloud' },
  
  // Database
  { name: 'MySQL', icon: SiMysql, category: 'database' },
  { name: 'MariaDB', icon: SiMariadb, category: 'database' },
  { name: 'PostgreSQL', icon: SiPostgresql, category: 'database' },
  { name: 'Redis', icon: SiRedis, category: 'database' },
  { name: 'Kafka', icon: SiApachekafka, category: 'database' },
  
  // DevOps/Tools
  { name: 'Docker', icon: SiDocker, category: 'devops' },
  { name: 'Jenkins', icon: SiJenkins, category: 'devops' },
  { name: 'Git', icon: SiGit, category: 'devops' },
  { name: 'Jira', icon: SiJira, category: 'devops' },
];
