type EnumItem = { enumVal: string; enumName: string };

type OperatorItem = { operatorName: string };

type FlatProp = {
  tab: string;
  group: string;
  name: string;
  id: number;
  type: number;
  constraintID: number;
  operators: string[];
  rowLevelOperators: string[];
  enumValues: { value: string; label: string }[] | null;
};

function parseKeyWithMeta(key: string): { name: string; meta: any } | null {
  const m = key.match(/^(.*)\((\{.*\})\)$/);
  if (!m) return null;
  try {
    return { name: m[1].trim(), meta: JSON.parse(m[2]) };
  } catch {
    return null;
  }
}

function buildFlatList(schema: any, objectType: string | number): FlatProp[] {
  const out: FlatProp[] = [];
  const tabsObj = schema?.TabGroupPropDist || {};
  for (const tab of Object.keys(tabsObj)) {
    const tabNode = tabsObj[tab];
    if (!tabNode || typeof tabNode !== "object") continue;
    for (const group of Object.keys(tabNode)) {
      const groupObj = tabNode[group];
      if (!groupObj || typeof groupObj !== "object") continue;
      for (const propKey of Object.keys(groupObj)) {
        const parsed = parseKeyWithMeta(propKey);
        if (!parsed) continue;
        const a = parsed.meta || {};
        if (String(a.PObjectType) !== String(objectType)) continue;
        const typeKey = String(a.type);
        const operators = (schema?.OperatorDict?.[typeKey] || []).map((o: OperatorItem) => o.operatorName);
        const rowLevelOperators = (schema?.RLOperatorDict?.[typeKey] || []).map((o: OperatorItem) => o.operatorName);
        const enumArr: EnumItem[] | undefined = schema?.EnumDict?.[String(a.constraintID)];
        const enumValues = Array.isArray(enumArr)
          ? enumArr.map(e => ({ value: String(e.enumVal), label: e.enumName }))
          : null;
        out.push({
          tab,
          group,
          name: parsed.name,
          id: Number(a.ID),
          type: Number(a.type),
          constraintID: Number(a.constraintID),
          operators,
          rowLevelOperators,
          enumValues
        });
      }
    }
  }
  const seen = new Set<string>();
  const dedup: FlatProp[] = [];
  for (const p of out) {
    const k = `${p.tab}|${p.group}|${p.id}`;
    if (seen.has(k)) continue;
    seen.add(k);
    dedup.push(p);
  }
  return dedup;
}

function toTree(flat: FlatProp[]) {
  const tabs: Record<string, Record<string, FlatProp[]>> = {};
  for (const p of flat) {
    tabs[p.tab] ||= {};
    tabs[p.tab][p.group] ||= [];
    tabs[p.tab][p.group].push(p);
  }
  return Object.keys(tabs).map(tab => ({
    tab,
    groups: Object.keys(tabs[tab]).map(group => ({
      group,
      properties: tabs[tab][group]
        .sort((a, b) => a.name.localeCompare(b.name))
        .map(({ tab: _t, group: _g, ...rest }) => rest)
    }))
  }));
}

export function buildCatalogTree(schema: any, objectType: string | number) {
  const flat = buildFlatList(schema, objectType);
  const tree = toTree(flat);
  return {
    objectType: String(objectType),
    tabs: tree
  };
}

/* ------------------ tests ------------------ */

type TestResult = { name: string; passed: boolean; message?: string };

type TestRunner = {
  results: TestResult[];
  test: (name: string, fn: () => void) => void;
};

function createTestRunner(): TestRunner {
  const results: TestResult[] = [];
  return {
    results,
    test(name: string, fn: () => void) {
      try {
        fn();
        results.push({ name, passed: true });
      } catch (e: any) {
        results.push({ name, passed: false, message: e?.message || String(e) });
      }
    }
  };
}

function assert(cond: any, msg: string) {
  if (!cond) throw new Error(msg);
}

export function runTests() {
  const mock = {
    TabGroupPropDist: {
      forFilter: {
        Properties: {
          "Email({\"ID\":\"57\",\"PObjectType\":\"3\",\"type\":\"5\",\"constraintID\":-1})": null,
          "Priority({\"ID\":\"30\",\"PObjectType\":\"3\",\"type\":\"10\",\"constraintID\":5})": null
        },
        Team: {
          "Owner({\"ID\":\"17\",\"PObjectType\":\"3\",\"type\":\"3\",\"constraintID\":107})": null
        }
      },
      forDisplay: {
        Properties: {
          "First name({\"ID\":\"59\",\"PObjectType\":\"3\",\"type\":\"6\",\"constraintID\":-1})": null
        }
      }
    },
    OperatorDict: {
      "5": [{ operatorName: "contains" }, { operatorName: "=" }],
      "10": [{ operatorName: "=" }, { operatorName: "<>" }],
      "3": [{ operatorName: "=" }, { operatorName: "<>" }],
      "6": [{ operatorName: "contains" }, { operatorName: "=" }]
    },
    RLOperatorDict: {
      "5": [{ operatorName: "contains (in any row)" }],
      "10": [{ operatorName: "= (in any row)" }],
      "3": [{ operatorName: "= (in any row)" }],
      "6": [{ operatorName: "contains (in any row)" }]
    },
    EnumDict: {
      "5": [
        { enumVal: "1", enumName: "High" },
        { enumVal: "2", enumName: "Medium" }
      ]
    }
  };

  const runner = createTestRunner();

  runner.test("parseKeyWithMeta valid", () => {
    const ok = parseKeyWithMeta('Email({"ID":"57","PObjectType":"3","type":"5","constraintID":-1})');
    assert(ok?.name === "Email", "parseKeyWithMeta: name failed");
    assert(ok?.meta?.ID === "57", "parseKeyWithMeta: meta failed");
  });

  runner.test("parseKeyWithMeta invalid", () => {
    const bad = parseKeyWithMeta("NoMetaHere");
    assert(bad === null, "parseKeyWithMeta: should return null for invalid");
  });

  runner.test("buildFlatList filters by PObjectType", () => {
    const flat = buildFlatList(mock, "3");
    assert(flat.length === 4, "flat count wrong");
  });

  runner.test("operators wired", () => {
    const flat = buildFlatList(mock, "3");
    const email = flat.find(p => p.name === "Email");
    assert(email?.operators.includes("contains"), "operator mapping failed");
  });

  runner.test("enum expansion", () => {
    const flat = buildFlatList(mock, "3");
    const priority = flat.find(p => p.name === "Priority");
    assert(priority?.enumValues?.length === 2, "enum expansion failed");
  });

  runner.test("missing operator dictionaries handled", () => {
    const schema = { TabGroupPropDist: mock.TabGroupPropDist };
    const flat = buildFlatList(schema, "3");
    const first = flat[0];
    assert(Array.isArray(first.operators) && first.operators.length === 0, "operators should be empty when dict missing");
    assert(Array.isArray(first.rowLevelOperators) && first.rowLevelOperators.length === 0, "row operators should be empty when dict missing");
  });

  return runner.results;
}

/* ------------------ CLI ------------------ */

function summarize(result: ReturnType<typeof buildCatalogTree>) {
  const totalTabs = result.tabs.length;
  let totalGroups = 0;
  let totalProperties = 0;
  for (const tab of result.tabs) {
    totalGroups += tab.groups.length;
    for (const group of tab.groups) {
      totalProperties += group.properties.length;
    }
  }
  return { totalTabs, totalGroups, totalProperties };
}

if (require.main === module) {
  const fs = require("fs");
  const path = require("path");

  const schemaPath = process.env.SCHEMA_PATH || path.resolve(process.cwd(), "ContactMockdata.md");
  const objectType = process.argv[2] || "3";

  const raw = fs.readFileSync(schemaPath, "utf-8");
  const schema = JSON.parse(raw);
  const result = buildCatalogTree(schema, objectType);
  console.log(JSON.stringify(result, null, 2));

  const summary = summarize(result);
  console.log(`Summary: tabs=${summary.totalTabs}, groups=${summary.totalGroups}, properties=${summary.totalProperties}`);

  const testResults = runTests();
  const pass = testResults.filter(t => t.passed).length;
  const fail = testResults.length - pass;
  for (const t of testResults) {
    if (!t.passed && t.message) {
      console.error(`FAIL ${t.name}: ${t.message}`);
    }
  }
  console.log(`Tests: PASS=${pass} FAIL=${fail}`);

  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath) {
    fs.writeFileSync(outputPath, JSON.stringify(result, null, 2));
  }
}
