#!/bin/bash
# 额度中断后一键续跑
cd /f/圣诞树
for t in spacex-vehicle spacex-starbase tree-doubao tree-claude tree-gemini shell-wheel; do CONT=1 tools/run-codex.sh $t & sleep 4; done
CONT=1 NET=1 tools/run-codex.sh doubao-character & sleep 4
tools/run-codex.sh spacex-vfx-r2 &
wait
