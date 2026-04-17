import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// IDs exactos según el repositorio real
const ROADMAP_LIST = [
  { id: "frontend",                    folder: "frontend",                    title: "Frontend Developer",         icon: "🌐" },
  { id: "backend",                     folder: "backend",                     title: "Backend Developer",          icon: "⚙️" },
  { id: "full-stack",                  folder: "full-stack",                  title: "Full Stack",                 icon: "🔁" },
  { id: "devops",                      folder: "devops",                      title: "DevOps",                     icon: "🚀" },
  { id: "react",                       folder: "react",                       title: "React",                      icon: "⚛️" },
  { id: "typescript",                  folder: "typescript",                  title: "TypeScript",                 icon: "🔷" },
  { id: "angular",                     folder: "angular",                     title: "Angular",                    icon: "🔴" },
  { id: "java",                        folder: "java",                        title: "Java",                       icon: "☕" },
  { id: "cpp",                         folder: "cpp",                         title: "C++",                        icon: "🔧" },
  { id: "blockchain",                  folder: "blockchain",                  title: "Blockchain",                 icon: "⛓️" },
  { id: "computer-science",            folder: "computer-science",            title: "Computer Science",           icon: "🧠" },
  { id: "graphql",                     folder: "graphql",                     title: "GraphQL",                    icon: "🔺" },
  { id: "qa",                          folder: "qa",                          title: "QA Engineer",                icon: "🧪" },
  { id: "software-architect",          folder: "software-architect",          title: "Software Architect",         icon: "🏛️" },
  { id: "aspnet-core",                 folder: "aspnet-core",                 title: "ASP.NET Core",               icon: "💜" },
  { id: "android",                     folder: "android",                     title: "Android",                    icon: "🤖" },
  { id: "vue",                         folder: "vue",                         title: "Vue",                        icon: "💚" },
  { id: "javascript",                  folder: "javascript",                  title: "JavaScript",                 icon: "⚡" },
  { id: "nodejs",                      folder: "nodejs",                      title: "Node.js",                    icon: "🟢" },
  { id: "python",                      folder: "python",                      title: "Python",                     icon: "🐍" },
  { id: "golang",                      folder: "golang",                      title: "Go",                         icon: "🐹" },
  { id: "rust",                        folder: "rust",                        title: "Rust",                       icon: "🦀" },
  { id: "postgresql-dba",              folder: "postgresql-dba",              title: "PostgreSQL",                 icon: "🐘" },
  { id: "mongodb",                     folder: "mongodb",                     title: "MongoDB",                    icon: "🍃" },
  { id: "docker",                      folder: "docker",                      title: "Docker",                     icon: "🐳" },
  { id: "kubernetes",                  folder: "kubernetes",                  title: "Kubernetes",                 icon: "☸️" },
  { id: "linux",                       folder: "linux",                       title: "Linux",                      icon: "🐧" },
  { id: "system-design",               folder: "system-design",               title: "System Design",              icon: "🏗️" },
  { id: "data-structures-and-algorithms", folder: "data-structures-and-algorithms", title: "DSA",                icon: "📊" },
  { id: "machine-learning",            folder: "machine-learning",            title: "Machine Learning",           icon: "🤖" },
  { id: "mlops",                       folder: "mlops",                       title: "MLOps",                      icon: "🔬" },
  { id: "ai-data-scientist",           folder: "ai-data-scientist",           title: "AI & Data Science",          icon: "📈" },
  { id: "cyber-security",              folder: "cyber-security",              title: "Cyber Security",             icon: "🔒" },
  { id: "aws",                         folder: "aws",                         title: "AWS",                        icon: "☁️" },
  { id: "terraform",                   folder: "terraform",                   title: "Terraform",                  icon: "🏔️" },
  { id: "react-native",                folder: "react-native",                title: "React Native",               icon: "📱" },
  { id: "flutter",                     folder: "flutter",                     title: "Flutter",                    icon: "💙" },
  { id: "redis",                       folder: "redis",                       title: "Redis",                      icon: "🔴" },
  { id: "ux-design",                   folder: "ux-design",                   title: "UX Design",                  icon: "🎨" },
  { id: "game-developer",              folder: "game-developer",              title: "Game Developer",             icon: "🎮" },
  { id: "technical-writer",            folder: "technical-writer",            title: "Technical Writer",           icon: "✍️" },
  { id: "prompt-engineering",          folder: "prompt-engineering",          title: "Prompt Engineering",         icon: "💬" },
  { id: "api-design",                  folder: "api-design",                  title: "API Design",                 icon: "🔌" },
  { id: "software-design-architecture",folder: "software-design-architecture",title: "Software Design",           icon: "📐" },
  { id: "spring-boot",                 folder: "spring-boot",                 title: "Spring Boot",                icon: "🍃" },
  { id: "sql",                         folder: "sql",                         title: "SQL",                        icon: "🗄️" },
  { id: "git-github",                  folder: "git-github",                  title: "Git & GitHub",               icon: "🐙" },
  { id: "ios",                         folder: "ios",                         title: "iOS",                        icon: "🍎" },
];
function transformRoadmap(rawData, meta) {
  if (!rawData?.nodes) return null;

  const sectionsMap = new Map();
  let currentSection = "General";

  // Primero recorremos en orden para respetar la secuencia del roadmap
  rawData.nodes.forEach((node) => {
    const type  = node.type;
    const label = node.data?.label ?? node.id ?? "";

    if (!label) return;

    // Los nodos tipo "section" o "title" definen grupos
    if (type === "section" || type === "title") {
      currentSection = label.replace(/<[^>]*>/g, "").trim(); // limpia HTML
      if (!sectionsMap.has(currentSection)) {
        sectionsMap.set(currentSection, {
          id:      `${meta.id}-${currentSection.toLowerCase().replace(/[^a-z0-9]/g, "-").slice(0, 40)}`,
          title:   currentSection,
          modules: [],
        });
      }
      return;
    }

    // Los nodos tipo "topic" o "subtopic" son módulos
    if (type === "topic" || type === "subtopic") {
      const cleanLabel = label.replace(/<[^>]*>/g, "").trim();
      if (!cleanLabel) return;

      if (!sectionsMap.has(currentSection)) {
        sectionsMap.set(currentSection, {
          id:      `${meta.id}-general`,
          title:   currentSection,
          modules: [],
        });
      }

      sectionsMap.get(currentSection).modules.push({
        id:    `${meta.id}-${node.id}`,
        title: cleanLabel,
      });
    }
  });

  const sections = [...sectionsMap.values()].filter((s) => s.modules.length > 0);
  if (sections.length === 0) return null;

  return {
    id:          meta.id,
    title:       meta.title,
    description: `Roadmap oficial de ${meta.title} — roadmap.sh`,
    icon:        meta.icon,
    sections,
  };
}

async function fetchRoadmap({ id, folder }) {
  // URL correcta: src/data/roadmaps/{folder}/{id}.json
  const url = `https://raw.githubusercontent.com/kamranahmedse/developer-roadmap/master/src/data/roadmaps/${folder}/${id}.json`;
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.log(` ⚠️  HTTP ${res.status} — ${url}`);
      return null;
    }
    return res.json();
  } catch (e) {
    console.log(` ⚠️  Error: ${e.message}`);
    return null;
  }
}

async function main() {
  console.log("🚀 Generando roadmaps desde roadmap.sh...\n");
  const results = [];

  for (const meta of ROADMAP_LIST) {
    process.stdout.write(`   ${meta.title}...`);
    const raw = await fetchRoadmap(meta);

    if (!raw) continue;

    const transformed = transformRoadmap(raw, meta);
    if (!transformed) {
      console.log(" ⚠️  sin nodos válidos");
      continue;
    }

    results.push(transformed);
    const total = transformed.sections.reduce((a, s) => a + s.modules.length, 0);
    console.log(` ✓  ${transformed.sections.length} secciones · ${total} módulos`);
  }

  const output = `// src/data/roadmaps.js — generado automáticamente
// Para regenerar: node scripts/generate-roadmaps.js

export const roadmaps = ${JSON.stringify(results, null, 2)};
`;

  fs.writeFileSync(path.join(__dirname, "../src/data/roadmaps.js"), output, "utf-8");
  console.log(`\n✅ ${results.length} roadmaps generados en src/data/roadmaps.js`);
}

main().catch(console.error);