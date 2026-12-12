#!/bin/bash
# B 站视频抽帧批处理（直连，不走代理）
cd /f/圣诞树
export NO_PROXY='*' HTTP_PROXY= HTTPS_PROXY= http_proxy= https_proxy=
run(){ python tools/vidframes.py "$@" > /dev/null 2>> docs/logs/frames-err.txt && echo "ok $2" || echo "FAIL $2"; }
run spacex https://www.bilibili.com/video/BV1VL3u65EBh/ --every 2 --max 300
run spacex https://www.bilibili.com/video/BV1dY2BYoEZe/ --every 3 --max 900
run spacex https://www.bilibili.com/video/BV15tWr6BEZg/ --every 8 --max 4800
run spacex https://www.bilibili.com/video/BV11Z26YEExk/ --every 12 --max 7200
run kanye https://www.bilibili.com/video/BV1Nh411p77C/ --every 15 --max 5400
run kanye https://www.bilibili.com/video/BV1kU4y1n7ew/ --every 15 --max 6000
run kanye https://www.bilibili.com/video/BV1324y1g768/ --every 4 --max 600
run anthropic https://www.bilibili.com/video/BV1Gqhn64EqS/ --every 2 --max 300
