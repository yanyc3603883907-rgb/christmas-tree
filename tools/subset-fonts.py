"""Build the self-hosted WOFF2 files. Run with Python 3 and fontTools."""
import argparse
import io
import os
from pathlib import Path
import re
import subprocess

from fontTools import subset
from fontTools.ttLib import TTFont, woff2
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "tools/fonts-src"
SRC = ROOT / "src"
OUT = SRC / "assets/fonts"
# GB2312 一级常用字按 hz6763 字频排序的前 1000 个，固定下来以便离线重建。
COMMON = (
    "的一国在人了有中是年和大业不为发会工经上地市要个产这出行作生家以成到日民来我部对进多全建他公开们场展"
    "时理新方主企资实学报制政济用同于法高长现本月定化加动合品重关机分力自外者区能设后就等体下万元社过前面"
    "农也得与说之员而务利电文事可种总改三各好金第司其从平代当天水省提商十管内小技位目起海所立已通入量子问"
    "度北保心还科委都术使明着次将增基名向门应里美由规今题记点计去强两些表系办教正条最达特革收二期并程厂如"
    "道际及西口京华任调性导组东路活广意比投决交统党南安此领结营项情解议义山先车然价放世间因共院步物界集把"
    "持无但城相书村求治取原处府研质信四运县军件育局干队团又造形级标联专少费效据手施权江近深更认果格几看没"
    "职服台式益想数单样只被亿老受优常销志战流很接乡头给至难观指创证织论别五协变风批见究支那查张精每林转划"
    "准做需传争税构具百或才积势举必型易视快李参回引镇首推思完消值该走装众责备州供包副极整确知贸己环话反身"
    "选亚么带采王策真女谈严斯况色打德告仅它气料神率识劳境源青护列兴许户马港则节款拉直案股光较河花根布线土"
    "克再群医清速律她族历非感占续师何影功负验望财类货约艺售连纪按讯史示象养获石食抓富模始住赛客越闻央席坚"
    "份士热限米银息校均房周游千失八检足配存九命尔即防钱评复考依断范础油照段落访未额双让切须儿便空往你层低"
    "奖注黄英承远版维算破铁乐边初满病响药助致善突爱容香称购届余素请白宣健牌促培竞巴稳继紧字困刘旅声超随例"
    "担友号显却监材且春居适除红半买充陈火搞图阳六察试太什执片古七球修尽控讲排粮武预亲挥卖审措荣洲卫希店良"
    "属险曾围域令站苏龙念罗吨器汇康减习演普田班待星飞写矿轻扩言章汽靠毛终仍景置底福止离泽波兰核降训逐票菜"
    "座献钢眼损宁像苦印融独湖早予夫编换欧努著顾征升态套介送某斗状画留航派室临兵补宝略黑综云差纳密贫剧犯阿"
    "击遇岁阶烈督吃丰馆招害官树听庭另沙私针胜贷网愿托缺园假酒音巨既判输讨测读洋括筑欢刚庆久陆找楼激晚绝压"
    "故互签汉草木亩短绍迎吸警藏疗贵纷授登探索湾宏录申诉秀序顺死卡歌午孩桥喜川邓扬津温船库订练候退违否彩棉"
    "帮拿罪币角召灾妇杨奋绩虽煤免笔够永停奥鲜朝吴岛觉移尼急博贯拥束左细舞幅语俄奇般简拍脑债固威券追筹刻映"
    "繁伟甚饭右彻烟沿街血冲洪植誉刊玉厅救潮迅伍怎付倍顿述播励斤乎纸振旧障鼓艰呼吉男绿尚夏亏季松哈祖典韩遍"
    "夜轮板抗摄杂皮贡借幕罚伤岸扶乱曲脱践危澳童散味叶累谢孙邮雄兼微呢谁惠偿署择染答块徐鱼赞课盛延瑞怀堂驻"
)
ASCII = set(range(32, 127))
LATIN = ASCII | set(range(0xA0, 0x250)) | set(range(0x300, 0x370)) | set(
    range(0x1E00, 0x2070)
) | {0x20AC, 0x2122, 0x2212, 0x2215}
PUNCT = "　〇，。！？：；、·…—「」『』“”‘’（）《》〈〉【】～﹏￥％＋－／０１２３４５６７８９"


class NodeBrotli:
    """Use Node's bundled Brotli when the optional Python wheel is unavailable."""
    MODE_TEXT, MODE_FONT = 1, 2

    @staticmethod
    def compress(data, mode):
        return subprocess.run([
            "node", "-e",
            "const z=require('node:zlib'); process.stdout.write(z.brotliCompressSync("
            "require('node:fs').readFileSync(0),"
            "{params:{[z.constants.BROTLI_PARAM_MODE]:Number(process.argv[1])}}));",
            str(mode)
        ], input=data, stdout=subprocess.PIPE, check=True).stdout

    @staticmethod
    def decompress(data):
        return subprocess.run([
            "node", "-e", "process.stdout.write(require('node:zlib').brotliDecompressSync("
            "require('node:fs').readFileSync(0)));"
        ], input=data, stdout=subprocess.PIPE, check=True).stdout


def serif_source(style, fallback):
    source = FONTS / f"NotoSerifSC-{style}.otf"
    if source.is_file():
        with TTFont(source, lazy=True) as font:
            if all(t.offset + t.length <= source.stat().st_size for t in font.reader.tables.values()):
                return source
    if fallback.is_file():
        print(f"{source.name} missing or truncated. Using {fallback}")
        return fallback
    raise SystemExit(f"Incomplete {source}. Supply a complete NotoSerifSC-VF.ttf via --serif-vf.")


def build(source, name, codes, weight=None):
    with TTFont(source, recalcTimestamp=False) as font:
        options = subset.Options()
        options.layout_features += ["vert", "vrt2"]
        options.name_IDs += [13, 14]  # Keep the licence and URL.
        options.hinting = False
        job = subset.Subsetter(options)
        job.populate(unicodes=codes)
        job.subset(font)
        if weight and "fvar" in font:
            instantiateVariableFont(font, {"wght": weight}, inplace=True)
        if weight and font["OS/2"].usWeightClass != weight:
            raise ValueError(f"Wrong weight for {source}")
        font.flavor = "woff2"
        out = io.BytesIO()
        font.save(out)
    out.seek(0)
    with TTFont(out) as check:
        cmap = check.getBestCmap()
        missing = codes - set(cmap)
        if name.startswith("letter") and missing:
            raise ValueError("Missing letter glyphs " + "".join(map(chr, sorted(missing))))
        if weight and missing:
            print("Unavailable in source", "".join(map(chr, sorted(missing))))
        print(f"{name}.woff2  {len(cmap)} characters  {len(out.getvalue()):,} bytes")
    (OUT / (name + ".woff2")).write_bytes(out.getvalue())


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--serif-vf", type=Path, default=Path(os.getenv("WINDIR", "/")) / "Fonts/NotoSerifSC-VF.ttf")
    args = parser.parse_args()
    if not woff2.haveBrotli:
        woff2.brotli = NodeBrotli
        woff2.haveBrotli = True
    OUT.mkdir(parents=True, exist_ok=True)
    copy = (SRC / "shell/opening/letter.js").read_text(encoding="utf-8")
    letter = "".join(re.findall(r"^\s*\w+:\s*'([^']+)'", copy, re.M))
    assert len(set(COMMON)) == 1000 and "陷人" in letter and "〇" in letter
    ui = set(COMMON + PUNCT + letter)
    for js in SRC.rglob("*.js"):
        ui.update(re.findall(r"[\u2e80-\u9fff\uf900-\ufaff\uff01-\uff60\U00020000-\U000323af]",
                             js.read_text(encoding="utf-8")))
    build(serif_source("Light", args.serif_vf), "letter-serif-light", set(map(ord, letter)), 300)
    build(serif_source("Regular", args.serif_vf), "ui-serif", ASCII | set(map(ord, ui)), 400)
    build(FONTS / "IBMPlexMono-Regular.ttf", "mono", ASCII, 400)
    build(FONTS / "IBMPlexMono-Light.ttf", "mono-light", ASCII, 300)
    build(FONTS / "EBGaramond.ttf", "garamond", LATIN)
    build(FONTS / "Inter.ttf", "inter", LATIN)


if __name__ == "__main__":
    main()
