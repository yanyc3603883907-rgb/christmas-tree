#!/bin/bash
# 用法：tools/run-codex.sh <任务名>   （读 docs/tasks/<任务名>.md，日志 docs/logs/<任务名>.txt）
# brand-* 任务不拼接 _COMMON（不写代码）
cd /f/圣诞树
CX="$(powershell -NoProfile -Command "(Get-AppxPackage -Name OpenAI.Codex).InstallLocation" | tr -d '\r')/app/resources/codex.exe"
CX="$(cygpath -u "$CX")"
name="$1"
if [[ "$name" == brand-* ]]; then P="$(cat docs/tasks/$name.md)"; else P="$(cat docs/tasks/_COMMON.md)

$(cat docs/tasks/$name.md)"; fi
if [ -n "$CONT" ]; then P="【续做】上一个 agent 做这个任务时因额度用完被中途打断。你负责的目录里已经有它的部分成果（代码、资源、截图、可能还有 NOTES.md）。请先花几分钟检查现状：读已有代码、看 shots/ 里的截图、跑一次 npx vite build 和截图，判断完成到哪一步，然后在其基础上把任务完成——不要推倒重来，除非已有部分明显错误。

$P"; fi
NETOPT=(); [ -n "$NET" ] && NETOPT=(-c sandbox_workspace_write.network_access=true)
"$CX" exec -C "F:/圣诞树" -m gpt-6.3-astra -c model_reasoning_effort="medium" "${NETOPT[@]}" -s workspace-write --skip-git-repo-check "$P" < /dev/null > "docs/logs/$name.txt" 2>&1
echo "exit $? : $name"
