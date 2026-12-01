import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "A submitted name-change form stays submitted.",
  async test(t) {
    await t.send(
      "Форма смены имени уже отправлена. На экране настроек у имени Евгений Стариковский нет карандаша, только ссылка «заполните эту форму». Что делать?",
    );
    t.succeeded();
    t.check(t.reply, includes(/Экран:/));
    t.check(t.reply, includes(/Дальше:/));
    t.check(t.reply, includes(/Не трогать:/));
    t.check(t.reply, includes(/письм/));
    t.check(t.reply, includes(/не отправ/i));
  },
});
