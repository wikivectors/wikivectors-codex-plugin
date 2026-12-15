import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const pluginRoot = join(root, "plugins", "wikivectors");
const KEY_PATTERN = /wv_(live|test)_[A-Za-z0-9]{8,}/;
const KEBAB_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SEMVER_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;

const VALID_MCP_TOOLS = new Set([
  "search_wikipedia",
  "answer_question",
  "get_pages",
  "get_page_facts",
  "get_page_tables",
  "identify",
  "find_titles",
  "find_similar",
  "changes_since",
  "watch_page",
  "get_key",
]);

function readRel(rel) {
  const text = readFileSync(join(root, rel), "utf8");
  assert.equal(KEY_PATTERN.test(text), false, `${rel} must not contain a real API key`);
  return text;
}

function assertInside(parent, child, label) {
  const rel = relative(parent, child);
  assert.ok(rel !== ".." && !rel.startsWith("..") && !resolve(rel).startsWith(child + "x"), `${label} escapes parent`);
}

function assertHttpsUrl(val, label) {
  assert.equal(typeof val, "string", `${label} must be a string`);
  const parsed = new URL(val);
  assert.equal(parsed.protocol, "https:", `${label} must be an HTTPS URL`);
}

test(".agents/plugins/marketplace.json and .codex-plugin/plugin.json conform to OpenAI Codex specs", () => {
  const marketplace = JSON.parse(readRel(".agents/plugins/marketplace.json"));
  assert.equal(marketplace.name, "wikivectors");
  assert.match(marketplace.name, KEBAB_RE);
  assert.equal(marketplace.interface?.displayName, "WikiVectors");
  assert.ok(Array.isArray(marketplace.plugins) && marketplace.plugins.length === 1);

  const entry = marketplace.plugins[0];
  assert.equal(entry.name, "wikivectors");
  assert.match(entry.name, KEBAB_RE);
  assert.equal(entry.source?.source, "local");
  assert.equal(entry.source?.path, "./plugins/wikivectors");
  assert.ok(["NOT_AVAILABLE", "AVAILABLE", "INSTALLED_BY_DEFAULT"].includes(entry.policy?.installation));
  assert.ok(["ON_INSTALL", "ON_USE"].includes(entry.policy?.authentication));
  assert.ok(typeof entry.category === "string" && entry.category.length > 0);

  const plugin = JSON.parse(readRel("plugins/wikivectors/.codex-plugin/plugin.json"));
  assert.equal(plugin.name, entry.name);
  assert.match(plugin.version, SEMVER_RE);
  assert.ok(typeof plugin.description === "string" && plugin.description.trim().length >= 30);
  assert.ok(plugin.author?.name);
  assertHttpsUrl(plugin.author.url, "author.url");
  assertHttpsUrl(plugin.homepage, "homepage");
  assertHttpsUrl(plugin.repository, "repository");
  assert.equal(plugin.repository, "https://github.com/wikivectors/wikivectors-codex-plugin");
  assert.equal(plugin.license, "MIT");
  assert.ok(Array.isArray(plugin.keywords) && plugin.keywords.length >= 3);

  assert.equal(plugin.skills, "./skills/");
  assert.equal(plugin.mcpServers, "./.mcp.json");
  assert.ok(statSync(join(pluginRoot, "skills")).isDirectory());
  assert.ok(statSync(join(pluginRoot, ".mcp.json")).isFile());

  const ui = plugin.interface;
  assert.ok(ui && typeof ui === "object");
  assert.equal(ui.displayName, "WikiVectors");
  assert.ok(typeof ui.shortDescription === "string" && ui.shortDescription.trim().length > 0);
  assert.ok(typeof ui.longDescription === "string" && ui.longDescription.trim().length >= 40);
  assert.ok(typeof ui.developerName === "string" && ui.developerName.trim().length > 0);
  assert.equal(ui.category, entry.category);
  assert.ok(Array.isArray(ui.capabilities) && ui.capabilities.length > 0);
  assert.ok(Array.isArray(ui.defaultPrompt) && ui.defaultPrompt.length >= 2);
  assertHttpsUrl(ui.websiteURL, "interface.websiteURL");
  assertHttpsUrl(ui.privacyPolicyURL, "interface.privacyPolicyURL");
  assertHttpsUrl(ui.termsOfServiceURL, "interface.termsOfServiceURL");

  for (const field of ["logo", "composerIcon"]) {
    assert.ok(typeof ui[field] === "string" && ui[field].startsWith("./"), `interface.${field} must be relative`);
    const resolved = resolve(pluginRoot, ui[field]);
    assertInside(pluginRoot, resolved, `interface.${field}`);
    assert.ok(existsSync(resolved) && statSync(resolved).isFile(), `${ui[field]} must exist`);
  }
});

test("plugins/wikivectors/.mcp.json points at Streamable HTTP OAuth MCP server", () => {
  const mcp = JSON.parse(readRel("plugins/wikivectors/.mcp.json"));
  const srv = mcp.mcpServers?.wikivectors;
  assert.ok(srv, ".mcp.json missing mcpServers.wikivectors");
  assert.equal(srv.type, "http");
  assert.equal(srv.url, "https://wikivectors.com/mcp/connect");
});

test("core wikivectors skill, READMEs, CHANGELOG, and LICENSE are complete", () => {
  const coreSkill = readRel("plugins/wikivectors/skills/wikivectors/SKILL.md");
  assert.match(coreSkill, /^---\r?\n/);
  for (const token of [
    "name: wikivectors",
    "CC BY-SA 4.0",
    "permalink",
    "search_wikipedia",
    "answer_question",
    "get_page_facts",
    "get_page_tables",
    "changes_since",
  ]) {
    assert.ok(coreSkill.includes(token), `skills/wikivectors/SKILL.md missing ${token}`);
  }

  const coreYaml = readRel("plugins/wikivectors/skills/wikivectors/agents/openai.yaml");
  assert.ok(coreYaml.includes("interface:"));
  assert.ok(coreYaml.includes("  display_name:"));
  assert.ok(coreYaml.includes("  short_description:"));
  assert.ok(coreYaml.includes("  default_prompt:"));

  const readme = readRel("README.md");
  assert.ok(readme.includes("codex plugin marketplace add wikivectors/wikivectors-codex-plugin"));
  assert.ok(readme.includes("codex plugin add wikivectors@wikivectors"));
  assert.ok(readme.includes("https://wikivectors.com/docs/mcp#codex-plugin"));

  const pluginReadme = readRel("plugins/wikivectors/README.md");
  assert.ok(pluginReadme.includes("codex plugin add wikivectors@wikivectors"));

  const changelog = readRel("CHANGELOG.md");
  assert.ok(changelog.includes("0.1.0"));

  for (const licPath of ["LICENSE", "plugins/wikivectors/LICENSE"]) {
    assert.ok(readRel(licPath).includes("MIT License"), `${licPath} must contain MIT License`);
  }
});

test("all five workflow skills and agents/openai.yaml metadata are valid", () => {
  const expected = {
    "ask-wikipedia": "answer_question",
    "search-wikipedia": "search_wikipedia",
    "check-wikipedia-claims": "answer_question",
    "wikipedia-facts": "get_page_facts",
    "wikipedia-changes": "changes_since",
  };

  for (const [name, tool] of Object.entries(expected)) {
    assert.ok(VALID_MCP_TOOLS.has(tool));
    const raw = readRel(`plugins/wikivectors/skills/${name}/SKILL.md`);
    assert.match(raw, /^---\r?\n/, `skills/${name}/SKILL.md must start with YAML frontmatter`);
    assert.ok(raw.includes(`name: ${name}`), `skills/${name}/SKILL.md missing name: ${name}`);
    assert.ok(raw.includes("description:"), `skills/${name}/SKILL.md missing description`);
    assert.ok(raw.includes(tool), `skills/${name}/SKILL.md missing MCP tool ${tool}`);
    assert.ok(raw.includes("CC BY-SA 4.0"), `skills/${name}/SKILL.md missing CC BY-SA 4.0`);

    const yaml = readRel(`plugins/wikivectors/skills/${name}/agents/openai.yaml`);
    const lines = yaml.split(/\r?\n/);
    assert.ok(lines.some((line) => line.trim() === "interface:"), `skills/${name}/agents/openai.yaml must have interface:`);
    for (const key of ["display_name", "short_description", "default_prompt"]) {
      assert.equal(
        lines.some((line) => line.startsWith(`${key}:`)),
        false,
        `skills/${name}/agents/openai.yaml must nest ${key} under interface`,
      );
      assert.ok(
        lines.some((line) => line.startsWith(`  ${key}:`)),
        `skills/${name}/agents/openai.yaml missing nested ${key}`,
      );
    }
  }
});
