import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "情绪日志";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "mood_log",
    description: "情绪日志：按参数返回明确建议（心理健康内容仅供参考）。",
    parameters: {"mood":{"type":"string","description":"情绪：低落/焦虑/愤怒/平静，默认一般"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const mood = a.mood || "一般";
  const t = { "低落": ["写3件感恩小事", "出门晒10分钟太阳", "联系一个朋友"], "焦虑": ["呼吸练习", "写下担忧并划掉不可控项", "暂时离开屏幕"], "愤怒": ["离开现场冷静10分钟", "剧烈运动释放", "用'我'句式表达"], "平静": ["保持", "记录美好瞬间"] }[mood] || ["记录情绪", "做一件小事"];
  return { output: { mood, actions: t, note: "情绪日志：记录情境-情绪-想法-行动，识别触发模式。情绪是信号不是敌人。" } };
})(args),
  }));
}

export { apply, inject, name };
