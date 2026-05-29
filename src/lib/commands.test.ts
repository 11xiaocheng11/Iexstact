import { describe, expect, it } from "vitest";
import { commandEntries, filterCommands, getCrossPlatformComparisons, scoreCommandMatch } from "@/lib/commands";

describe("commands filters", () => {
  it("优先把命令名精确匹配排在最前面", () => {
    const results = filterCommands(commandEntries, {
      query: "curl",
      system: "all",
      category: "全部",
      risk: "all",
    });

    expect(results[0]?.name).toBe("curl");
    expect(scoreCommandMatch(results[0], "curl")).toBe(120);
  });

  it("支持按系统和分类组合过滤", () => {
    const results = filterCommands(commandEntries, {
      query: "",
      system: "windows",
      category: "网络诊断",
      risk: "all",
    });

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((item) => item.operatingSystems.includes("windows") && item.category === "网络诊断")).toBe(true);
  });

  it("支持通过别名和描述命中搜索", () => {
    const results = filterCommands(commandEntries, {
      query: "dns",
      system: "all",
      category: "全部",
      risk: "all",
    });

    expect(results.some((item) => item.name === "nslookup")).toBe(true);
    expect(results.some((item) => item.name === "ipconfig")).toBe(true);
  });

  it("支持同功能跨平台对照", () => {
    const command = commandEntries.find((item) => item.slug === "ls");
    expect(command).toBeTruthy();

    const comparisons = getCrossPlatformComparisons(command!);
    expect(comparisons.find((item) => item.system === "windows")?.name).toBe("dir");
    expect(comparisons.find((item) => item.system === "macos")?.available).toBe(true);
  });
});
